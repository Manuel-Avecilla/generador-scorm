#!/usr/bin/env node
/**
 * PLANTILLA MAESTRA · Validador estático del curso
 * -----------------------------------------------------------------------------
 * Comprueba, sin abrir el navegador, las reglas de la especificación que
 * pueden verificarse sobre los datos (lista del apartado 14):
 *
 *  - Datos generales del curso y porcentaje de aprobado válido.
 *  - Lecciones con identificador correcto y todas sus pantallas presentes.
 *  - Bancos de 20 preguntas por lección, con 4 opciones distintas, una única
 *    respuesta correcta, explicación y referencia a un apartado existente.
 *  - Sin preguntas ni identificadores duplicados.
 *  - Avisos de calidad: la opción correcta es sistemáticamente la más larga,
 *    rayas largas (—), texto de relleno o marcadores pendientes.
 *  - Capacidad del examen final y del suspend_data de SCORM 1.2.
 *
 * Uso: npm run validar
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dirCurso = path.join(raiz, 'course');
const { curso } = await import(pathToFileURL(path.join(dirCurso, 'datos', 'curso.js')).href);
const { construirCurso, PARAMETROS_FIJOS } = await import(pathToFileURL(path.join(dirCurso, 'motor', 'estructura.js')).href);

const errores = [];
const avisos = [];
const error = (m) => errores.push(m);
const aviso = (m) => avisos.push(m);

const MARCADORES = /\b(TODO|XXX|PENDIENTE DE REDACTAR)\b|lorem ipsum/;
const RAYA = /—/;

// ---------------------------------------------------------------------------
// Datos generales
// ---------------------------------------------------------------------------

if (!curso?.titulo?.trim()) error('Falta el título del curso (curso.titulo).');
if (!curso?.descripcion?.trim()) error('Falta la descripción del curso (curso.descripcion).');
if (!Array.isArray(curso?.lecciones) || curso.lecciones.length === 0) error('El curso no tiene lecciones.');
const aprobado = curso.aprobado ?? 60;
if (!Number.isFinite(aprobado) || aprobado < 1 || aprobado > 100) error(`Porcentaje de aprobado no válido: ${aprobado}. Debe estar entre 1 y 100.`);
if (!curso.objetivos?.length) aviso('No hay objetivos de aprendizaje (curso.objetivos).');
if (!curso.imagenPortadaAlt) aviso('Falta el texto alternativo de la imagen de portada (curso.imagenPortadaAlt).');
if (!fs.existsSync(path.join(dirCurso, 'assets', 'images', 'portada.svg'))) error('Falta la imagen de portada course/assets/images/portada.svg.');

if (MARCADORES.test(JSON.stringify({ ...curso, lecciones: undefined }))) error('course/datos/curso.js contiene marcadores pendientes en los datos generales del curso (descripción, objetivos…).');
if (!curso.autor || /por rellenar/i.test(curso.autor)) aviso('Falta el autor del curso (curso.autor). Rellénalo aquí o en CONFIGURACION.md para los cursos nuevos.');
if (/por rellenar/i.test(curso.organizacion || '')) aviso('La organización sigue «por rellenar» (curso.organizacion). Déjala vacía si no se usa.');

const generado = construirCurso(curso);

// ---------------------------------------------------------------------------
// Pantallas
// ---------------------------------------------------------------------------

const pantallas = [];
const recorrer = (nodos) => nodos.forEach(n => (n.type === 'section' ? recorrer(n.children) : pantallas.push(n.id)));
recorrer(generado.structure);
const duplicadas = pantallas.filter((id, i) => pantallas.indexOf(id) !== i);
if (duplicadas.length) error(`Pantallas duplicadas: ${[...new Set(duplicadas)].join(', ')}`);
for (const id of pantallas) {
    const archivo = path.join(dirCurso, 'slides', `${id}.js`);
    if (!fs.existsSync(archivo)) { error(`Falta el archivo de la pantalla «${id}»: course/slides/${id}.js`); continue; }
    const fuente = fs.readFileSync(archivo, 'utf8');
    if (RAYA.test(fuente)) aviso(`La pantalla «${id}» contiene rayas largas (—). Las normas de estilo de CourseCode piden evitarlas.`);
    if (MARCADORES.test(fuente)) error(`La pantalla «${id}» contiene texto de relleno o marcadores pendientes.`);
}

// ---------------------------------------------------------------------------
// Lecciones y bancos de preguntas
// ---------------------------------------------------------------------------

const idsPregunta = new Map();
const enunciados = new Map();
const normalizar = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]/g, ' ').replace(/\s+/g, ' ').trim();

curso.lecciones.forEach((lec, n) => {
    const nombre = `Lección ${n + 1} (${lec.id})`;
    if (!/^\d{2}$/.test(lec.id)) error(`${nombre}: el id debe tener dos cifras ('01', '02'…).`);
    if (lec.id !== String(n + 1).padStart(2, '0')) aviso(`${nombre}: el id no coincide con su posición (${String(n + 1).padStart(2, '0')}). Revisa el orden de las lecciones.`);
    if (!lec.titulo?.trim()) error(`${nombre}: falta el título.`);
    if (!lec.descripcion?.trim()) aviso(`${nombre}: falta la descripción breve (se muestra en «Información general»).`);
    if (!lec.contenidos?.length) error(`${nombre}: no tiene pantallas de contenido.`);
    if (MARCADORES.test(JSON.stringify({ ...lec, banco: undefined }))) error(`${nombre}: course/datos/curso.js contiene marcadores pendientes en los datos de la lección.`);
    lec.contenidos?.forEach(c => {
        if (!c.id?.startsWith(`l${lec.id}-contenido-`)) error(`${nombre}: la pantalla «${c.id}» debe llamarse l${lec.id}-contenido-XX.`);
        if (!c.titulo?.trim()) error(`${nombre}: la pantalla «${c.id}» no tiene título.`);
    });

    const banco = lec.banco;
    if (!Array.isArray(banco)) { error(`${nombre}: falta el banco de preguntas.`); return; }
    if (banco.length !== PARAMETROS_FIJOS.bancoLeccion) error(`${nombre}: el banco tiene ${banco.length} preguntas y deben ser ${PARAMETROS_FIJOS.bancoLeccion}.`);
    if (banco.length > 31) error(`${nombre}: el motor admite como máximo 31 preguntas por banco.`);

    const pantallasLeccion = new Set([`l${lec.id}-presentacion`, ...lec.contenidos.map(c => c.id), `l${lec.id}-resumen`]);
    const referencias = new Map();
    let correctaMasLarga = 0;

    banco.forEach((p, i) => {
        const etiqueta = `${nombre}, pregunta ${i + 1}${p?.id ? ` (${p.id})` : ''}`;
        if (!p || typeof p !== 'object') { error(`${etiqueta}: formato no válido.`); return; }
        if (!p.id) error(`${etiqueta}: falta el id.`);
        else if (idsPregunta.has(p.id)) error(`${etiqueta}: id repetido (también en ${idsPregunta.get(p.id)}).`);
        else idsPregunta.set(p.id, etiqueta);

        if (!p.enunciado?.trim()) error(`${etiqueta}: falta el enunciado.`);
        else {
            const clave = normalizar(p.enunciado);
            if (enunciados.has(clave)) error(`${etiqueta}: enunciado repetido (igual que ${enunciados.get(clave)}).`);
            else enunciados.set(clave, etiqueta);
        }

        if (!Array.isArray(p.opciones) || p.opciones.length !== PARAMETROS_FIJOS.opciones) {
            error(`${etiqueta}: debe tener exactamente ${PARAMETROS_FIJOS.opciones} opciones.`);
        } else {
            if (p.opciones.some(o => !String(o ?? '').trim())) error(`${etiqueta}: hay opciones vacías.`);
            if (new Set(p.opciones.map(normalizar)).size !== p.opciones.length) error(`${etiqueta}: hay opciones repetidas, por lo que no habría una única respuesta correcta.`);
            const largos = p.opciones.map(o => String(o).length);
            if (Number.isInteger(p.correcta) && largos[p.correcta] === Math.max(...largos) && largos.filter(l => l === Math.max(...largos)).length === 1) correctaMasLarga++;
            if (/^(todas|ninguna) las anteriores/i.test(p.opciones.join('|'))) aviso(`${etiqueta}: evita «todas/ninguna de las anteriores»: el orden de las opciones es aleatorio.`);
        }

        if (!Number.isInteger(p.correcta) || p.correcta < 0 || p.correcta >= (p.opciones?.length ?? 0)) error(`${etiqueta}: «correcta» debe ser el índice (0-${PARAMETROS_FIJOS.opciones - 1}) de la única opción correcta.`);
        if (!p.explicacion?.trim()) error(`${etiqueta}: falta la explicación de la respuesta correcta.`);
        if (!p.referencia?.apartado?.trim()) error(`${etiqueta}: falta la referencia al apartado (referencia.apartado).`);
        if (!p.referencia?.slideId) error(`${etiqueta}: falta la pantalla de referencia (referencia.slideId).`);
        else if (!pantallasLeccion.has(p.referencia.slideId)) error(`${etiqueta}: la pantalla de referencia «${p.referencia.slideId}» no pertenece a la lección.`);
        else referencias.set(p.referencia.slideId, (referencias.get(p.referencia.slideId) || 0) + 1);

        if (MARCADORES.test(JSON.stringify(p))) error(`${etiqueta}: contiene marcadores pendientes.`);
        for (const texto of [p.enunciado, p.explicacion, ...(p.opciones || [])]) {
            if (RAYA.test(texto || '')) { aviso(`${etiqueta}: contiene rayas largas (—).`); break; }
        }
        if (/\bno\b.*\bno\b/i.test(p.enunciado || '')) aviso(`${etiqueta}: el enunciado parece tener una doble negación.`);
    });

    // Cobertura de los apartados (especificación 6.1)
    const sinPreguntas = lec.contenidos.filter(c => !referencias.has(c.id)).map(c => c.id);
    if (sinPreguntas.length) aviso(`${nombre}: ningún enunciado del banco se refiere a ${sinPreguntas.join(', ')}. El banco debe cubrir todos los apartados.`);
    const maxRef = Math.max(0, ...referencias.values());
    if (banco.length && maxRef > banco.length * 0.5) aviso(`${nombre}: más de la mitad de las preguntas se refieren al mismo apartado; reparte mejor la cobertura.`);
    if (banco.length && correctaMasLarga > banco.length * 0.4) aviso(`${nombre}: en ${correctaMasLarga} de ${banco.length} preguntas la opción correcta es la más larga; puede delatar la respuesta.`);
});

// ---------------------------------------------------------------------------
// Examen final y capacidad
// ---------------------------------------------------------------------------

const nLecciones = curso.lecciones.length;
const totalBanco = curso.lecciones.reduce((a, l) => a + (l.banco?.length || 0), 0);
if (totalBanco < PARAMETROS_FIJOS.preguntasFinal) error(`El banco global tiene ${totalBanco} preguntas: no alcanza para un examen final de ${PARAMETROS_FIJOS.preguntasFinal}.`);
if (nLecciones > PARAMETROS_FIJOS.preguntasFinal) aviso(`Hay ${nLecciones} lecciones y el examen final tiene ${PARAMETROS_FIJOS.preguntasFinal} preguntas: no todas las lecciones podrán estar representadas en cada intento.`);
if (nLecciones > 9) aviso(`Con ${nLecciones} lecciones el progreso guardado puede acercarse al límite de 4 KB de SCORM 1.2. Comprueba el tamaño con «npm run probar» o usa SCORM 2004.`);

const base = Math.floor(PARAMETROS_FIJOS.preguntasFinal / Math.max(1, nLecciones));
const resto = PARAMETROS_FIJOS.preguntasFinal - base * nLecciones;
const minimo = (n) => Math.ceil(n * aprobado / 100 - 1e-9);

// ---------------------------------------------------------------------------
// Informe
// ---------------------------------------------------------------------------

console.log(`\nValidación del curso «${curso.titulo}»\n`);
console.log(`  Lecciones: ${nLecciones} · Pantallas: ${pantallas.length} · Preguntas en el banco global: ${totalBanco}`);
console.log(`  Aprobado: ${aprobado} % → ${minimo(PARAMETROS_FIJOS.preguntasLeccion)} de ${PARAMETROS_FIJOS.preguntasLeccion} en cada lección y ${minimo(PARAMETROS_FIJOS.preguntasFinal)} de ${PARAMETROS_FIJOS.preguntasFinal} en el examen final`);
console.log(`  Reparto del examen final: ${base} preguntas por lección${resto ? ` (+1 en ${resto} lecciones elegidas al azar en cada intento)` : ''}\n`);

if (avisos.length) {
    console.log(`Avisos (${avisos.length}):`);
    avisos.forEach(a => console.log(`  ⚠ ${a}`));
    console.log('');
}
if (errores.length) {
    console.log(`Errores (${errores.length}):`);
    errores.forEach(e => console.log(`  ✘ ${e}`));
    console.log('\nEl curso NO cumple la plantilla. Corrige los errores antes de empaquetarlo.\n');
    process.exit(1);
}
console.log('✔ El curso cumple las reglas estáticas de la plantilla.\n');
