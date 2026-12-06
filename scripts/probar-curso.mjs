#!/usr/bin/env node
/**
 * PLANTILLA MAESTRA · Prueba funcional completa de un curso
 * -----------------------------------------------------------------------------
 * Recorre el curso dentro de la vista previa de CourseCode (que debe estar en
 * marcha: `npx coursecode preview`) y comprueba de principio a fin las reglas
 * de la especificación:
 *
 *  - Interfaz del reproductor en español.
 *  - Examen final y cierre bloqueados mientras no se cumplen las condiciones.
 *  - Cada evaluación de lección presenta 10 preguntas distintas del banco, con
 *    opciones barajadas; un intento con un acierto menos del mínimo da
 *    «No superado» y uno con el mínimo exacto da «Superado».
 *  - Cada reintento presenta una selección nueva.
 *  - El progreso se conserva al recargar en mitad de un intento.
 *  - El examen final tiene 20 preguntas, de todas las lecciones y repartidas de
 *    forma equilibrada; un acierto menos del mínimo no supera el curso y el
 *    mínimo exacto lo supera.
 *  - Estado comunicado al LMS (objetivos, lesson_status, score) y tamaño del
 *    suspend_data.
 *
 * Uso:  npm run probar            (puerto 4173)
 *       node scripts/probar-curso.mjs --puerto 4174
 */
import { createRequire } from 'module';
import fs from 'fs';
import os from 'os';
import path from 'path';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer-core');

const args = process.argv.slice(2);
const puerto = Number(args[args.indexOf('--puerto') + 1]) || 4173;
const verNavegador = args.includes('--ver');

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

let fallos = 0;
let comprobaciones = 0;
function comprobar(condicion, mensaje, detalle = '') {
    comprobaciones++;
    if (condicion) console.log(`  ✔ ${mensaje}`);
    else { fallos++; console.log(`  ✘ ${mensaje}${detalle ? `\n      → ${detalle}` : ''}`); }
}
const esperar = (ms) => new Promise(r => setTimeout(r, ms));

function buscarChrome() {
    const candidatos = [
        process.env.CHROME_PATH,
        '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    ].filter(Boolean);
    const encontrado = candidatos.find(p => fs.existsSync(p));
    if (encontrado) return encontrado;
    const cache = path.join(os.homedir(), '.cache', 'puppeteer');
    const buscar = (dir) => {
        if (!fs.existsSync(dir)) return null;
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
            const p = path.join(dir, e.name);
            if (e.isDirectory()) { const r = buscar(p); if (r) return r; }
            else if (/^(chrome|chrome-headless-shell)(\.exe)?$/.test(e.name)) return p;
        }
        return null;
    };
    return buscar(cache);
}

// ---------------------------------------------------------------------------
// Navegador y acceso al curso
// ---------------------------------------------------------------------------

const chrome = buscarChrome();
if (!chrome) {
    console.error('No se encuentra Chrome. Define CHROME_PATH o ejecuta antes la vista previa con las herramientas MCP (descargan Chrome).');
    process.exit(2);
}

const navegador = await puppeteer.launch({ executablePath: chrome, headless: !verNavegador, args: ['--no-sandbox', '--disable-gpu'] });
const pagina = await navegador.newPage();
await pagina.setViewport({ width: 1280, height: 900 });
const erroresPagina = [];
pagina.on('pageerror', e => erroresPagina.push(e.message));
pagina.on('dialog', d => d.dismiss());

async function marco() {
    for (let i = 0; i < 100; i++) {
        const f = pagina.frames().find(fr => fr.url().includes('/course/'));
        if (f) {
            const listo = await f.evaluate(() => window.CourseCodeAutomation?.ready === true && !!window.CourseCode?.NavigationActions).catch(() => false);
            if (listo) return f;
        }
        await esperar(200);
    }
    throw new Error('El curso no ha terminado de cargar en la vista previa.');
}

async function cargar({ limpio }) {
    if (limpio) {
        await pagina.goto(`http://localhost:${puerto}/?headless`, { waitUntil: 'domcontentloaded' });
        await pagina.evaluate(() => { localStorage.clear(); localStorage.setItem('coursecode-skipGating', 'false'); });
    }
    await pagina.goto(`http://localhost:${puerto}/?headless`, { waitUntil: 'domcontentloaded' });
    const f = await marco();
    await f.evaluate(() => { window.__FORCE_GATING = true; });
    return f;
}

const enCurso = async (fn, ...a) => (await marco()).evaluate(fn, ...a);

async function irA(slideId) {
    await enCurso(async (id) => { await CourseCode.NavigationActions.goToSlide(id); }, slideId);
    await esperar(400);
}

async function pulsar(selector) {
    const ok = await enCurso((sel) => { const b = document.querySelector(sel); if (!b) return false; b.click(); return true; }, selector);
    await esperar(120);
    return ok;
}

const estadoPlantilla = () => enCurso(() => CourseCode.stateManager.getDomainState('plantilla'));
const config = () => enCurso(() => {
    const c = CourseCode.courseConfig.plantilla;
    return { ...c, lecciones: c.lecciones.map(l => ({ ...l, correctas: l.banco.map(p => p.correcta), nOpciones: l.banco.map(p => p.opciones.length) })) };
});
const lms = () => pagina.evaluate(() => {
    const api = window.API || [...document.querySelectorAll('iframe')].map(i => i.contentWindow?.API).find(Boolean);
    const g = (k) => api?.LMSGetValue(k);
    return { status: g('cmi.core.lesson_status'), score: g('cmi.core.score.raw'), suspend: g('cmi.suspend_data') || '' };
});
const acceso = (slideId) => enCurso((id) => CourseCode.NavigationActions.checkAllSlidesAccessibility().get(id)?.allowed ?? null, slideId);
const textoEvaluacion = () => enCurso(() => document.querySelector('[data-component="evaluacion"]')?.innerText || '');

/** Responde el intento en curso con exactamente `aciertos` respuestas correctas. */
async function responderIntento(idEval, cfg, aciertos) {
    const st = await estadoPlantilla();
    const ev = st.e[idEval];
    const refs = ev.q.map(ref => {
        if (idEval === 'final') { const [l, i] = String(ref).split('.'); return { lec: cfg.lecciones.find(x => x.id === l), i: Number(i) }; }
        return { lec: cfg.lecciones.find(x => x.id === idEval), i: Number(ref) };
    });
    for (let pos = 0; pos < refs.length; pos++) {
        const { lec, i } = refs[pos];
        const correcta = lec.correctas[i];
        const elegida = pos < aciertos ? correcta : (correcta + 1) % lec.nOpciones[i];
        await pulsar(`.ev-mapa [data-ev-pregunta="${pos}"]`);
        const ok = await pulsar(`input[data-ev-respuesta="${pos}"][value="${elegida}"]`);
        if (!ok) throw new Error(`No se encuentra la opción de la pregunta ${pos + 1}`);
    }
    await pulsar('[data-ev="revisar"]');
    await pulsar('[data-ev="entregar"]');
    await esperar(300);
    return ev.q;
}

// ---------------------------------------------------------------------------
// Pruebas
// ---------------------------------------------------------------------------

console.log(`\nPrueba funcional del curso en http://localhost:${puerto}\n`);

try {
    await cargar({ limpio: true });
    const cfg = await config();
    const minimoL = Math.ceil(cfg.preguntasLeccion * cfg.aprobado / 100 - 1e-9);
    const minimoF = Math.ceil(cfg.preguntasFinal * cfg.aprobado / 100 - 1e-9);
    console.log(`Curso: «${cfg.titulo}» · ${cfg.lecciones.length} lecciones · aprobado ${cfg.aprobado} % (${minimoL}/${cfg.preguntasLeccion} y ${minimoF}/${cfg.preguntasFinal})\n`);

    console.log('Interfaz y navegación');
    const interfaz = await enCurso(() => ({
        siguiente: document.querySelector('#nextBtn .btn-text')?.textContent?.trim(),
        anterior: document.querySelector('#prevBtn .btn-text')?.textContent?.trim(),
        lang: document.documentElement.lang,
        contador: document.querySelector('.header-progress-text, [class*="progress-text"]')?.textContent?.trim() || ''
    }));
    comprobar(interfaz.siguiente === 'Siguiente' && interfaz.anterior === 'Anterior', 'Botones de navegación en español', JSON.stringify(interfaz));
    comprobar(interfaz.lang === 'es', 'Documento marcado con idioma español');
    comprobar(!interfaz.contador || /^Pantalla \d+ de \d+$/.test(interfaz.contador), 'Contador de pantallas en español', interfaz.contador);
    comprobar(await acceso('examen-final') === false, 'Examen final bloqueado al empezar');
    comprobar(await acceso('cierre') === false, 'Cierre bloqueado al empezar');
    const inicio = await lms();
    comprobar(inicio.status !== 'passed' && inicio.status !== 'completed', `Estado inicial del LMS sin completar (${inicio.status})`);
    await irA('informacion-general');
    await enCurso(() => CourseCode.stateManager.flush?.());
    await esperar(400);
    comprobar((await lms()).status === 'incomplete', 'Al avanzar, el LMS recibe lesson_status = incomplete');

    for (const [n, lec] of cfg.lecciones.entries()) {
        console.log(`\nLección ${lec.numero}: ${lec.titulo}`);
        await irA(lec.evaluacion);
        await pulsar('[data-ev="comenzar"]');
        let st = await estadoPlantilla();
        let ev = st.e[lec.id];
        comprobar(ev.q.length === cfg.preguntasLeccion, `El intento tiene ${cfg.preguntasLeccion} preguntas`, `tiene ${ev.q.length}`);
        comprobar(new Set(ev.q).size === ev.q.length, 'Las preguntas del intento son distintas');
        comprobar(ev.q.every(i => i >= 0 && i < lec.banco.length), 'Todas las preguntas proceden del banco de la lección');
        const barajadas = ev.o.filter(o => o !== '0123').length;
        comprobar(barajadas > 0, `Opciones barajadas (${barajadas} de ${ev.o.length} preguntas con otro orden)`);
        const pantalla = await textoEvaluacion();
        comprobar(pantalla.includes(`Pregunta 1 de ${cfg.preguntasLeccion}`), 'Indicador de progreso «Pregunta 1 de N»');

        if (n === 0) {
            // Conservación del progreso a mitad de intento
            const correcta0 = lec.correctas[ev.q[0]];
            await pulsar(`input[data-ev-respuesta="0"][value="${correcta0}"]`);
            await pulsar('[data-ev="siguiente-pregunta"]');
            await pulsar('[data-ev="siguiente-pregunta"]');
            await enCurso(() => CourseCode.stateManager.flush?.());
            await esperar(600);
            await cargar({ limpio: false });
            await irA(lec.evaluacion);
            const tras = (await estadoPlantilla()).e[lec.id];
            const texto = await textoEvaluacion();
            comprobar(tras.r[0] === String(correcta0) && tras.p === 2 && texto.includes('Pregunta 3 de'), 'Tras recargar se recupera el intento, la respuesta dada y la posición', `r=${tras.r} p=${tras.p}`);
        }

        const primeraSeleccion = await responderIntento(lec.id, cfg, minimoL - 1);
        st = await estadoPlantilla();
        ev = st.e[lec.id];
        let texto = await textoEvaluacion();
        comprobar(ev.s === 2 && texto.includes('No superado'), `${minimoL - 1}/${cfg.preguntasLeccion} → «No superado»`, `s=${ev.s}`);
        comprobar(texto.includes(`${minimoL - 1} de ${cfg.preguntasLeccion}`) && texto.includes(`${Math.round((minimoL - 1) / cfg.preguntasLeccion * 100)} %`), 'Se muestran aciertos y porcentaje correctos');
        comprobar(texto.includes('Explicación:') && texto.includes('Respuesta correcta:'), 'La corrección muestra la respuesta correcta y la explicación');
        comprobar(texto.includes('Para repasar:'), 'La corrección indica el apartado que hay que repasar');
        const objFallo = await enCurso((id) => CourseCode.objectiveManager.getObjective(`obj-leccion-${id}`), lec.id);
        comprobar(objFallo?.success_status === 'failed', 'Objetivo SCORM de la lección en «failed»');
        comprobar(await acceso('examen-final') === false, 'El examen final sigue bloqueado');

        await pulsar('[data-ev="comenzar"]');
        st = await estadoPlantilla();
        const segunda = st.e[lec.id].q;
        const iguales = [...segunda].sort().join() === [...primeraSeleccion].sort().join();
        comprobar(!iguales, 'El reintento presenta una selección de preguntas diferente');
        await responderIntento(lec.id, cfg, minimoL);
        st = await estadoPlantilla();
        ev = st.e[lec.id];
        texto = await textoEvaluacion();
        comprobar(ev.s === 3 && texto.includes('Superado') && !texto.includes('No superado'), `${minimoL}/${cfg.preguntasLeccion} → «Superado»`, `s=${ev.s}`);
        comprobar(ev.n === 2 && ev.m === Math.round(minimoL / cfg.preguntasLeccion * 100), `Se registran 2 intentos y la mejor nota (${ev.m} %)`);
        const objOk = await enCurso((id) => CourseCode.objectiveManager.getObjective(`obj-leccion-${id}`), lec.id);
        comprobar(objOk?.success_status === 'passed' && objOk?.completion_status === 'completed', 'Objetivo SCORM de la lección en «passed/completed»');
    }

    console.log('\nExamen final');
    comprobar(await acceso('examen-final') === true, 'Examen final desbloqueado tras aprobar todas las lecciones');
    comprobar(await acceso('cierre') === false, 'El cierre sigue bloqueado');
    let st = await estadoPlantilla();
    const vistasAntes = Object.fromEntries(cfg.lecciones.map(l => [l.id, st.e[l.id].w]));
    await irA('examen-final');
    await pulsar('[data-ev="comenzar"]');
    st = await estadoPlantilla();
    const q = st.e.final.q;
    comprobar(q.length === cfg.preguntasFinal, `El examen final tiene ${cfg.preguntasFinal} preguntas`, `tiene ${q.length}`);
    comprobar(new Set(q).size === q.length, 'Las preguntas del examen final son distintas');
    const reparto = Object.fromEntries(cfg.lecciones.map(l => [l.id, 0]));
    q.forEach(ref => { reparto[String(ref).split('.')[0]]++; });
    const valores = Object.values(reparto);
    comprobar(cfg.lecciones.length > cfg.preguntasFinal || valores.every(v => v > 0), 'Todas las lecciones están representadas', JSON.stringify(reparto));
    comprobar(Math.max(...valores) - Math.min(...valores) <= 1, `Reparto equilibrado entre lecciones ${JSON.stringify(reparto)}`);
    const noVistas = q.filter(ref => { const [l, i] = String(ref).split('.'); return !(vistasAntes[l] & (1 << Number(i))); }).length;
    const disponiblesNoVistas = cfg.lecciones.reduce((acc, l) => acc + Math.min(reparto[l.id], l.banco.length - l.banco.filter((_, i) => vistasAntes[l.id] & (1 << i)).length), 0);
    comprobar(noVistas >= disponiblesNoVistas, `Se priorizan preguntas no vistas en las lecciones (${noVistas} de ${q.length})`);

    await responderIntento('final', cfg, minimoF - 1);
    st = await estadoPlantilla();
    let texto = await textoEvaluacion();
    comprobar(st.e.final.s === 2 && texto.includes('No superado'), `${minimoF - 1}/${cfg.preguntasFinal} → «No superado»`);
    let estadoLms = await lms();
    comprobar(estadoLms.status === 'incomplete', `Con el examen final suspendido el curso sigue incompleto (lesson_status=${estadoLms.status})`);
    comprobar(await acceso('cierre') === false, 'El cierre sigue bloqueado');

    await pulsar('[data-ev="comenzar"]');
    await responderIntento('final', cfg, minimoF);
    st = await estadoPlantilla();
    texto = await textoEvaluacion();
    comprobar(st.e.final.s === 3 && texto.includes('Has completado el curso'), `${minimoF}/${cfg.preguntasFinal} → «Superado» y curso completado`);
    await enCurso(() => CourseCode.stateManager.flush?.());
    await esperar(600);
    estadoLms = await lms();
    const notaEsperada = Math.round(minimoF / cfg.preguntasFinal * 100);
    comprobar(estadoLms.status === 'passed', `lesson_status del LMS = passed (${estadoLms.status})`);
    comprobar(Number(estadoLms.score) === notaEsperada, `Puntuación comunicada = ${notaEsperada} (${estadoLms.score})`);
    comprobar(await acceso('cierre') === true, 'El cierre queda accesible');

    console.log('\nResultado y persistencia');
    await irA('resultado-final');
    const resultado = await enCurso(() => document.querySelector('[data-component="estado-curso"]')?.innerText || '');
    comprobar(resultado.includes('Curso completado'), 'La pantalla de resultado indica «Curso completado»');
    await cargar({ limpio: false });
    st = await estadoPlantilla();
    comprobar(cfg.lecciones.every(l => st.e[l.id].s === 3) && st.e.final.s === 3, 'Tras recargar se conservan los estados de todas las evaluaciones');
    estadoLms = await lms();
    const tam = estadoLms.suspend.length;
    comprobar(tam < 4096, `suspend_data por debajo del límite de SCORM 1.2 (${tam} de 4096 caracteres)`);
    const porLeccion = Math.ceil(tam / (cfg.lecciones.length + 1));
    console.log(`      Estimación: ~${porLeccion} caracteres por evaluación → unas ${Math.floor(4096 / porLeccion) - 1} lecciones caben en SCORM 1.2`);

    comprobar(erroresPagina.length === 0, 'Sin errores de JavaScript en la página', erroresPagina.slice(0, 3).join(' | '));
} catch (e) {
    fallos++;
    console.error(`\n✘ La prueba se ha interrumpido: ${e.message}`);
} finally {
    await navegador.close();
}

console.log(`\n${comprobaciones - fallos} de ${comprobaciones} comprobaciones correctas.`);
process.exit(fallos ? 1 : 0);
