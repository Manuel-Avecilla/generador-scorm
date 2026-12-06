/**
 * PLANTILLA MAESTRA · Componente `evaluacion`
 * -----------------------------------------------------------------------------
 * Motor de evaluación en español, común a todos los cursos de la plantilla.
 *
 *   Evaluación de lección:  <div data-component="evaluacion" data-leccion="01"></div>
 *   Examen final:           <div data-component="evaluacion" data-modo="final"></div>
 *
 * Reglas (especificación, apartados 6 y 7):
 *  - Lección: 10 preguntas al azar de un banco de 20; examen final: 20 preguntas
 *    repartidas de forma equilibrada entre todas las lecciones, priorizando las
 *    que el alumno no ha visto en las evaluaciones de lección.
 *  - Orden aleatorio de preguntas y de opciones; nueva selección en cada intento.
 *  - Navegación entre preguntas, revisión antes de entregar e indicador de progreso.
 *  - Porcentaje = aciertos / total × 100; aprobado con ceil(total × aprobado / 100) aciertos.
 *  - Resultados con aciertos, fallos, porcentaje, estado, corrección, explicación
 *    y enlace al apartado de la lección que permite responder.
 *  - Intentos ilimitados. Una vez superada, la evaluación se mantiene superada.
 */
import {
    ESTADO, ID_FINAL, config, leccion, aciertosNecesarios, porcentaje,
    leer, guardar, evaluacion, todasLasLeccionesSuperadas, cursoSuperado,
    sincronizarGlobal, informarObjetivo, barajar, escapar, icono, irA
} from '../motor/estado.js';

export const schema = {
    type: 'evaluacion',
    description: 'Evaluación de lección (data-leccion="NN") o examen final (data-modo="final") de la plantilla maestra',
    example: '<div data-component="evaluacion" data-leccion="01"></div>'
};

export const metadata = { category: 'plantilla' };

const LETRAS = ['A', 'B', 'C', 'D', 'E', 'F'];

export const styles = `
[data-component="evaluacion"] { --ev-gap: var(--space-4); display: block; }
[data-component="evaluacion"] .ev-card { background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-lg); padding: var(--space-6); box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: var(--ev-gap); }
[data-component="evaluacion"] .ev-titulo { font-size: var(--font-size-2xl); margin: 0; line-height: 1.25; }
[data-component="evaluacion"] .ev-titulo:focus { outline: none; }
[data-component="evaluacion"] .ev-datos { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: var(--space-3); margin: 0; }
[data-component="evaluacion"] .ev-dato { background: var(--bg-subtle); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: var(--space-3) var(--space-4); }
[data-component="evaluacion"] .ev-dato dt { font-size: var(--font-size-sm); color: var(--text-muted); margin: 0; }
[data-component="evaluacion"] .ev-dato dd { font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); margin: 0; }
[data-component="evaluacion"] .ev-acciones { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
[data-component="evaluacion"] .ev-acciones .ev-empuje { margin-left: auto; }
[data-component="evaluacion"] .ev-progreso-texto { display: flex; justify-content: space-between; flex-wrap: wrap; gap: var(--space-2); font-size: var(--font-size-sm); color: var(--text-muted); }
[data-component="evaluacion"] .ev-barra { height: 8px; background: var(--bg-muted); border-radius: var(--radius-full); overflow: hidden; }
[data-component="evaluacion"] .ev-barra > span { display: block; height: 100%; background: var(--color-primary); border-radius: inherit; transition: width .2s ease; }
[data-component="evaluacion"] fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
[data-component="evaluacion"] legend.ev-enunciado { font-size: var(--font-size-xl); font-weight: var(--font-weight-semibold); line-height: 1.4; margin-bottom: var(--space-4); padding: 0; }
[data-component="evaluacion"] .ev-opciones { display: flex; flex-direction: column; gap: var(--space-3); }
[data-component="evaluacion"] .ev-opcion { display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--space-3) var(--space-4); border: 2px solid var(--border-default); border-radius: var(--radius-md); cursor: pointer; background: var(--bg-surface); line-height: 1.45; }
[data-component="evaluacion"] .ev-opcion:hover { border-color: var(--color-primary); background: var(--bg-surface-hover); }
[data-component="evaluacion"] .ev-opcion:has(input:checked) { border-color: var(--color-primary); background: var(--color-primary-light); }
[data-component="evaluacion"] .ev-opcion:has(input:focus-visible) { outline: var(--focus-ring-width, 3px) solid var(--focus-ring-color, var(--color-primary)); outline-offset: 2px; }
[data-component="evaluacion"] .ev-opcion input { margin-top: .3em; width: 1.15em; height: 1.15em; flex: none; accent-color: var(--color-primary); }
[data-component="evaluacion"] .ev-letra { font-weight: var(--font-weight-bold); color: var(--color-primary); flex: none; min-width: 1.4em; }
[data-component="evaluacion"] .ev-mapa { display: flex; flex-wrap: wrap; gap: var(--space-2); }
[data-component="evaluacion"] .ev-mapa button { min-width: 2.4rem; height: 2.4rem; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--bg-surface); color: var(--text-body); font-weight: var(--font-weight-semibold); cursor: pointer; }
[data-component="evaluacion"] .ev-mapa button.ev-respondida { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }
[data-component="evaluacion"] .ev-mapa button[aria-current="step"] { outline: 3px solid var(--color-warning); outline-offset: 1px; }
[data-component="evaluacion"] .ev-lista { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-3); }
[data-component="evaluacion"] .ev-item { border: 1px solid var(--border-default); border-left-width: 6px; border-radius: var(--radius-md); padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-2); background: var(--bg-surface); }
[data-component="evaluacion"] .ev-item.ev-ok { border-left-color: var(--color-success); }
[data-component="evaluacion"] .ev-item.ev-ko { border-left-color: var(--color-danger); }
[data-component="evaluacion"] .ev-item.ev-pend { border-left-color: var(--color-warning); }
[data-component="evaluacion"] .ev-item-cabecera { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-2); }
[data-component="evaluacion"] .ev-item p { margin: 0; }
[data-component="evaluacion"] .ev-etiqueta { display: inline-flex; align-items: center; gap: .35em; font-weight: var(--font-weight-bold); font-size: var(--font-size-sm); padding: .2em .65em; border-radius: var(--radius-full); }
[data-component="evaluacion"] .ev-etiqueta svg { width: 1.1em; height: 1.1em; }
[data-component="evaluacion"] .ev-etiqueta.ev-ok { background: var(--color-success-alpha-10); color: var(--color-success-text, var(--color-success)); }
[data-component="evaluacion"] .ev-etiqueta.ev-ko { background: var(--color-danger-alpha-10); color: var(--color-danger-text, var(--color-danger)); }
[data-component="evaluacion"] .ev-etiqueta.ev-pend { background: var(--color-warning-light); color: var(--color-warning-text, var(--text-body)); }
[data-component="evaluacion"] .ev-resultado { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-5); border-radius: var(--radius-lg); border: 2px solid; }
[data-component="evaluacion"] .ev-resultado svg { width: 3rem; height: 3rem; flex: none; }
[data-component="evaluacion"] .ev-resultado.ev-ok { border-color: var(--color-success); background: var(--color-success-alpha-10); }
[data-component="evaluacion"] .ev-resultado.ev-ko { border-color: var(--color-danger); background: var(--color-danger-alpha-10); }
[data-component="evaluacion"] .ev-resultado.ev-ok svg { color: var(--color-success); }
[data-component="evaluacion"] .ev-resultado.ev-ko svg { color: var(--color-danger); }
[data-component="evaluacion"] .ev-resultado-texto { display: flex; flex-direction: column; gap: var(--space-1); }
[data-component="evaluacion"] .ev-resultado-texto strong { font-size: var(--font-size-2xl); line-height: 1.2; }
[data-component="evaluacion"] .ev-respuesta { padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); background: var(--bg-subtle); }
[data-component="evaluacion"] .ev-explicacion { padding: var(--space-3); border-radius: var(--radius-sm); background: var(--color-info-alpha-10); }
[data-component="evaluacion"] .ev-enlace { background: none; border: 0; padding: 0; color: var(--color-primary); text-decoration: underline; cursor: pointer; font: inherit; text-align: left; }
[data-component="evaluacion"] .ev-aviso { padding: var(--space-4); border-radius: var(--radius-md); background: var(--color-warning-light); border: 1px solid var(--color-warning); }
[data-component="evaluacion"] .ev-aviso p { margin: 0 0 var(--space-3); }
@media (max-width: 600px) {
  [data-component="evaluacion"] .ev-card { padding: var(--space-4); }
  [data-component="evaluacion"] .ev-acciones .btn { flex: 1 1 100%; }
  [data-component="evaluacion"] .ev-acciones .ev-empuje { margin-left: 0; }
  [data-component="evaluacion"] .ev-resultado { flex-direction: column; align-items: flex-start; }
}
`;

// ---------------------------------------------------------------------------
// Selección de preguntas
// ---------------------------------------------------------------------------

function rango(n) {
    return Array.from({ length: n }, (_, i) => i);
}

function mismaSeleccion(a, b) {
    if (!a?.length || a.length !== b.length) return false;
    const sa = a.map(String).sort().join('|');
    const sb = b.map(String).sort().join('|');
    return sa === sb;
}

function ordenOpciones(numOpciones) {
    return barajar(rango(numOpciones)).join('');
}

function prepararIntentoLeccion(ev, lec, cfg) {
    const total = Math.min(cfg.preguntasLeccion, lec.banco.length);
    let q = barajar(rango(lec.banco.length)).slice(0, total);
    for (let i = 0; i < 8 && mismaSeleccion(ev.q, q) && lec.banco.length > total; i++) {
        q = barajar(rango(lec.banco.length)).slice(0, total);
    }
    ev.q = q;
    ev.o = q.map(i => ordenOpciones(lec.banco[i].opciones.length));
    ev.r = '-'.repeat(total);
    ev.p = 0;
    ev.f = 'p';
    q.forEach(i => { ev.w |= (1 << i); });
    if (ev.s === ESTADO.PENDIENTE) ev.s = ESTADO.EN_CURSO;
}

/** Reparto equilibrado de preguntas del examen final entre lecciones. */
function cupos(lecciones, total) {
    const n = lecciones.length;
    const cupo = new Map(lecciones.map(l => [l.id, 0]));
    if (n === 0) return cupo;
    if (n >= total) {
        barajar(lecciones).slice(0, total).forEach(l => cupo.set(l.id, 1));
        return cupo;
    }
    const base = Math.floor(total / n);
    lecciones.forEach(l => cupo.set(l.id, Math.min(base, l.banco.length)));
    let resto = total - [...cupo.values()].reduce((a, b) => a + b, 0);
    // El resto se reparte de una en una entre lecciones distintas, al azar.
    while (resto > 0) {
        const candidatas = barajar(lecciones.filter(l => cupo.get(l.id) < l.banco.length));
        if (!candidatas.length) break;
        for (const l of candidatas) {
            if (resto === 0) break;
            cupo.set(l.id, cupo.get(l.id) + 1);
            resto--;
        }
    }
    return cupo;
}

function prepararIntentoFinal(ev, st, cfg) {
    const generar = (priorizarNoVistas) => {
        const reparto = cupos(cfg.lecciones, cfg.preguntasFinal);
        const seleccion = [];
        for (const lec of cfg.lecciones) {
            const cuantas = reparto.get(lec.id);
            if (!cuantas) continue;
            const vistas = st.e[lec.id]?.w || 0;
            const todas = barajar(rango(lec.banco.length));
            const orden = priorizarNoVistas
                ? [...todas.filter(i => !(vistas & (1 << i))), ...todas.filter(i => vistas & (1 << i))]
                : todas;
            orden.slice(0, cuantas).forEach(i => seleccion.push(`${lec.id}.${i}`));
        }
        return barajar(seleccion);
    };
    let q = generar(true);
    for (let i = 0; i < 8 && mismaSeleccion(ev.q, q); i++) q = generar(i < 2);
    ev.q = q;
    ev.o = q.map(ref => ordenOpciones(resolver(ref, cfg).pregunta.opciones.length));
    ev.r = '-'.repeat(q.length);
    ev.p = 0;
    ev.f = 'p';
    if (ev.s === ESTADO.PENDIENTE) ev.s = ESTADO.EN_CURSO;
}

/** Devuelve la pregunta del banco a partir de su referencia en el intento. */
function resolver(ref, cfg, lecFija = null) {
    if (lecFija) return { lec: lecFija, indice: Number(ref), pregunta: lecFija.banco[Number(ref)] };
    const [idLec, i] = String(ref).split('.');
    const lec = cfg.lecciones.find(l => l.id === idLec);
    return { lec, indice: Number(i), pregunta: lec?.banco[Number(i)] };
}

// ---------------------------------------------------------------------------
// Componente
// ---------------------------------------------------------------------------

export function init(element) {
    const cfg = config();
    const esFinal = element.dataset.modo === 'final';
    const id = esFinal ? ID_FINAL : element.dataset.leccion;
    const lec = esFinal ? null : leccion(id);

    if (!esFinal && !lec) {
        element.innerHTML = `<div class="ev-aviso"><p>No se encuentra la lección «${escapar(id)}» en course/datos/curso.js.</p></div>`;
        return undefined;
    }

    let confirmandoEntrega = false;

    const estado = () => {
        const st = leer();
        const ev = evaluacion(st, id);
        // Un intento guardado que ya no encaja con el banco se descarta.
        if (ev.f !== 'i' && (!ev.q.length || ev.q.some(ref => !resolver(ref, cfg, lec).pregunta))) {
            ev.f = 'i'; ev.q = []; ev.o = []; ev.r = ''; ev.p = 0;
        }
        return { st, ev };
    };

    const preguntas = (ev) => ev.q.map((ref, i) => {
        const { lec: l, indice, pregunta } = resolver(ref, cfg, lec);
        const orden = String(ev.o[i] || '').split('').map(Number);
        const r = ev.r[i];
        return { pregunta, lec: l, indice, orden, respuesta: r === '-' || r === undefined ? null : Number(r) };
    });

    const total = () => (esFinal ? cfg.preguntasFinal : Math.min(cfg.preguntasLeccion, lec.banco.length));
    const nombre = esFinal ? 'el examen final' : 'la evaluación';
    const Nombre = esFinal ? 'Examen final' : `Evaluación de la lección ${lec.numero}`;

    // -- Vistas ---------------------------------------------------------------

    function vistaBloqueada(st) {
        const pendientes = cfg.lecciones.filter(l => st.e[l.id]?.s !== ESTADO.SUPERADO);
        return `
        <div class="ev-card" data-plantilla>
          <h2 class="ev-titulo" tabindex="-1">${icono('lock', { size: 'md' })} Examen final bloqueado</h2>
          <p>Para realizar el examen final debes superar antes la evaluación de todas las lecciones. Te quedan pendientes:</p>
          <ul class="ev-lista">
            ${pendientes.map(l => `
              <li class="ev-item ev-pend">
                <div class="ev-item-cabecera">
                  <strong>Lección ${l.numero}. ${escapar(l.titulo)}</strong>
                  <button type="button" class="btn btn-sm btn-outline-primary" data-ev-ir="${l.evaluacion}">Ir a la evaluación</button>
                </div>
              </li>`).join('')}
          </ul>
        </div>`;
    }

    function vistaIntro(ev) {
        const n = total();
        const minimo = aciertosNecesarios(n);
        const enCurso = ev.q.length > 0 && (ev.f === 'p' || ev.f === 'v');
        const superada = ev.s === ESTADO.SUPERADO;
        const estadoTxt = { 0: 'Pendiente', 1: 'En curso', 2: 'No superado', 3: 'Superado' }[ev.s];
        const procedencia = esFinal
            ? `Las preguntas proceden de los bancos de las ${cfg.lecciones.length} lecciones del curso, repartidas de forma equilibrada.`
            : `Las preguntas se eligen al azar de un banco de ${lec.banco.length} preguntas sobre esta lección.`;
        let accion;
        if (enCurso) accion = '<button type="button" class="btn btn-primary btn-lg" data-ev="continuar">Continuar el intento</button>';
        else if (superada) accion = '<button type="button" class="btn btn-primary btn-lg" data-ev="siguiente">Continuar con el curso</button><button type="button" class="btn btn-outline-secondary" data-ev="resultados" ' + (ev.q.length ? '' : 'hidden') + '>Ver la última corrección</button>';
        else accion = `<button type="button" class="btn btn-primary btn-lg" data-ev="comenzar">${ev.n > 0 ? 'Realizar un nuevo intento' : `Comenzar ${nombre}`}</button>`;
        return `
        <div class="ev-card" data-plantilla>
          <h2 class="ev-titulo" tabindex="-1">${Nombre}</h2>
          <p>${procedencia} Responde a cada pregunta eligiendo una de las cuatro opciones. Antes de entregar podrás revisar y cambiar tus respuestas.</p>
          <dl class="ev-datos">
            <div class="ev-dato"><dt>Preguntas</dt><dd>${n}</dd></div>
            <div class="ev-dato"><dt>Para aprobar</dt><dd>${minimo} aciertos (${cfg.aprobado} %)</dd></div>
            <div class="ev-dato"><dt>Estado</dt><dd>${estadoTxt}</dd></div>
            <div class="ev-dato"><dt>Intentos realizados</dt><dd>${ev.n}</dd></div>
            ${ev.n > 0 ? `<div class="ev-dato"><dt>Mejor resultado</dt><dd>${ev.m} %</dd></div>` : ''}
          </dl>
          ${superada ? `<p><strong>Ya has superado ${nombre}.</strong> Tu resultado queda registrado y puedes continuar.</p>` : ''}
          ${ev.s === ESTADO.NO_SUPERADO && !enCurso ? `<p>En el último intento no alcanzaste el mínimo. En cada nuevo intento se seleccionan otras preguntas ${esFinal ? 'de los bancos' : 'del banco'}. No hay límite de intentos.</p>` : ''}
          <div class="ev-acciones">${accion}</div>
        </div>`;
    }

    function vistaPregunta(ev) {
        const lista = preguntas(ev);
        const n = lista.length;
        const pos = Math.min(Math.max(ev.p, 0), n - 1);
        const { pregunta, orden, respuesta, lec: l } = lista[pos];
        const respondidas = lista.filter(p => p.respuesta !== null).length;
        const nombreGrupo = `ev-${id}-p${pos}`;
        return `
        <div class="ev-card" data-plantilla>
          <div class="ev-progreso-texto">
            <span><strong>${Nombre}</strong>${esFinal && l ? ` · Lección ${l.numero}` : ''}</span>
            <span>Respondidas: ${respondidas} de ${n}</span>
          </div>
          <div class="ev-barra" role="progressbar" aria-label="Progreso de ${nombre}" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${pos + 1}" aria-valuetext="Pregunta ${pos + 1} de ${n}"><span style="width:${((pos + 1) / n) * 100}%"></span></div>
          <h2 class="ev-titulo" tabindex="-1">Pregunta ${pos + 1} de ${n}</h2>
          <fieldset>
            <legend class="ev-enunciado">${escapar(pregunta.enunciado)}</legend>
            <div class="ev-opciones">
              ${orden.map((orig, k) => `
                <label class="ev-opcion">
                  <input type="radio" name="${nombreGrupo}" value="${orig}" ${respuesta === orig ? 'checked' : ''} data-ev-respuesta="${pos}">
                  <span class="ev-letra" aria-hidden="true">${LETRAS[k]}.</span>
                  <span>${escapar(pregunta.opciones[orig])}</span>
                </label>`).join('')}
            </div>
          </fieldset>
          <nav class="ev-mapa" aria-label="Ir a una pregunta">
            ${lista.map((p, i) => `<button type="button" data-ev-pregunta="${i}" class="${p.respuesta !== null ? 'ev-respondida' : ''}" ${i === pos ? 'aria-current="step"' : ''} aria-label="Pregunta ${i + 1}${p.respuesta !== null ? ', respondida' : ', sin responder'}">${i + 1}</button>`).join('')}
          </nav>
          <div class="ev-acciones">
            <button type="button" class="btn btn-secondary" data-ev="anterior" ${pos === 0 ? 'disabled' : ''}>Anterior</button>
            ${pos < n - 1 ? '<button type="button" class="btn btn-primary" data-ev="siguiente-pregunta">Siguiente pregunta</button>' : ''}
            <button type="button" class="btn ${pos === n - 1 ? 'btn-primary' : 'btn-outline-primary'} ev-empuje" data-ev="revisar">Revisar y entregar</button>
          </div>
        </div>`;
    }

    function vistaRevision(ev) {
        const lista = preguntas(ev);
        const sinResponder = lista.filter(p => p.respuesta === null).length;
        return `
        <div class="ev-card" data-plantilla>
          <h2 class="ev-titulo" tabindex="-1">Revisión antes de entregar</h2>
          <p>Has respondido <strong>${lista.length - sinResponder} de ${lista.length}</strong> preguntas. Puedes volver a cualquier pregunta para cambiar tu respuesta. Las preguntas sin responder se corrigen como incorrectas.</p>
          <ol class="ev-lista">
            ${lista.map((p, i) => {
                const ok = p.respuesta !== null;
                return `
                <li class="ev-item ${ok ? '' : 'ev-pend'}">
                  <div class="ev-item-cabecera">
                    <strong>Pregunta ${i + 1}</strong>
                    <span class="ev-etiqueta ${ok ? 'ev-ok' : 'ev-pend'}">${icono(ok ? 'check-circle' : 'alert-triangle')} ${ok ? 'Respondida' : 'Sin responder'}</span>
                  </div>
                  <p>${escapar(p.pregunta.enunciado)}</p>
                  ${ok ? `<p class="ev-respuesta">Tu respuesta: ${escapar(p.pregunta.opciones[p.respuesta])}</p>` : ''}
                  <div><button type="button" class="ev-enlace" data-ev-pregunta="${i}">${ok ? 'Cambiar la respuesta' : 'Responder ahora'}</button></div>
                </li>`;
            }).join('')}
          </ol>
          ${confirmandoEntrega ? `
          <div class="ev-aviso" role="alert">
            <p><strong>Tienes ${sinResponder} ${sinResponder === 1 ? 'pregunta' : 'preguntas'} sin responder.</strong> Si entregas ahora, se corregirán como incorrectas.</p>
            <div class="ev-acciones">
              <button type="button" class="btn btn-primary" data-ev="entregar-confirmado">Entregar de todos modos</button>
              <button type="button" class="btn btn-secondary" data-ev="cancelar-entrega">Seguir respondiendo</button>
            </div>
          </div>` : ''}
          <div class="ev-acciones">
            <button type="button" class="btn btn-secondary" data-ev="volver">Volver a las preguntas</button>
            <button type="button" class="btn btn-primary btn-lg ev-empuje" data-ev="entregar">Entregar ${nombre}</button>
          </div>
        </div>`;
    }

    function vistaResultados(ev, st) {
        const lista = preguntas(ev);
        const n = lista.length;
        const aciertos = lista.filter(p => p.respuesta === p.pregunta.correcta).length;
        const sinResponder = lista.filter(p => p.respuesta === null).length;
        const fallos = n - aciertos;
        const pct = porcentaje(aciertos, n);
        const minimo = aciertosNecesarios(n);
        const aprobado = aciertos >= minimo;
        const curso = cursoSuperado(st);

        let mensaje;
        if (aprobado && esFinal && curso) mensaje = 'Has superado el examen final y todas las evaluaciones de las lecciones. <strong>Has completado el curso.</strong>';
        else if (aprobado && esFinal) mensaje = 'Has superado el examen final.';
        else if (aprobado) mensaje = todasLasLeccionesSuperadas(st)
            ? 'Has superado esta evaluación. Ya has aprobado todas las lecciones y puedes realizar el examen final.'
            : 'Has superado esta evaluación. Puedes continuar con el curso.';
        else mensaje = `No has alcanzado el mínimo necesario (${minimo} aciertos, ${cfg.aprobado} %). Repasa las explicaciones y los apartados indicados y vuelve a intentarlo: en el nuevo intento se seleccionarán otras preguntas.`;

        const yaSuperadaAntes = !aprobado && ev.s === ESTADO.SUPERADO;

        return `
        <div class="ev-card" data-plantilla>
          <h2 class="ev-titulo" tabindex="-1">Resultado de ${nombre}</h2>
          <div class="ev-resultado ${aprobado ? 'ev-ok' : 'ev-ko'}" role="status">
            ${icono(aprobado ? 'check-circle' : 'x-circle')}
            <div class="ev-resultado-texto">
              <strong>${aprobado ? 'Superado' : 'No superado'}</strong>
              <span>${mensaje}</span>
            </div>
          </div>
          ${yaSuperadaAntes ? '<p>Este intento no alcanza el mínimo, pero ya habías superado esta evaluación en un intento anterior, así que se mantiene como superada.</p>' : ''}
          <dl class="ev-datos">
            <div class="ev-dato"><dt>Respuestas correctas</dt><dd>${aciertos} de ${n}</dd></div>
            <div class="ev-dato"><dt>Respuestas incorrectas</dt><dd>${fallos}${sinResponder ? ` (${sinResponder} sin responder)` : ''}</dd></div>
            <div class="ev-dato"><dt>Porcentaje obtenido</dt><dd>${pct} %</dd></div>
            <div class="ev-dato"><dt>Mínimo para aprobar</dt><dd>${cfg.aprobado} % (${minimo})</dd></div>
          </dl>
          <div class="ev-acciones">
            ${aprobado || ev.s === ESTADO.SUPERADO
                ? '<button type="button" class="btn btn-primary btn-lg" data-ev="siguiente">Continuar con el curso</button>'
                : '<button type="button" class="btn btn-primary btn-lg" data-ev="comenzar">Repetir la evaluación</button>'}
          </div>
          <h3 class="ev-titulo">Corrección de las preguntas</h3>
          <ol class="ev-lista">
            ${lista.map((p, i) => {
                const ok = p.respuesta === p.pregunta.correcta;
                const vacia = p.respuesta === null;
                const clase = ok ? 'ev-ok' : 'ev-ko';
                const ref = p.pregunta.referencia || {};
                return `
                <li class="ev-item ${clase}">
                  <div class="ev-item-cabecera">
                    <strong>Pregunta ${i + 1}${esFinal && p.lec ? ` · Lección ${p.lec.numero}` : ''}</strong>
                    <span class="ev-etiqueta ${clase}">${icono(ok ? 'check-circle' : 'x-circle')} ${ok ? 'Correcta' : vacia ? 'Sin responder' : 'Incorrecta'}</span>
                  </div>
                  <p><strong>${escapar(p.pregunta.enunciado)}</strong></p>
                  ${!vacia ? `<p class="ev-respuesta">Tu respuesta: ${escapar(p.pregunta.opciones[p.respuesta])}</p>` : ''}
                  ${!ok ? `<p class="ev-respuesta">Respuesta correcta: <strong>${escapar(p.pregunta.opciones[p.pregunta.correcta])}</strong></p>` : ''}
                  <p class="ev-explicacion"><strong>Explicación:</strong> ${escapar(p.pregunta.explicacion)}</p>
                  ${ref.apartado ? `<p>Para repasar: ${ref.slideId ? `<button type="button" class="ev-enlace" data-ev-ir="${escapar(ref.slideId)}">${escapar(ref.apartado)}</button>` : escapar(ref.apartado)}${esFinal && p.lec ? ` (Lección ${p.lec.numero})` : ''}</p>` : ''}
                </li>`;
            }).join('')}
          </ol>
          <div class="ev-acciones">
            ${aprobado || ev.s === ESTADO.SUPERADO
                ? '<button type="button" class="btn btn-primary" data-ev="siguiente">Continuar con el curso</button>'
                : '<button type="button" class="btn btn-primary" data-ev="comenzar">Repetir la evaluación</button>'}
          </div>
        </div>`;
    }

    // -- Render ---------------------------------------------------------------

    function render(enfocar = true) {
        const { st, ev } = estado();
        let html;
        if (esFinal && !todasLasLeccionesSuperadas(st) && ev.f !== 'r') html = vistaBloqueada(st);
        else if (ev.f === 'p') html = vistaPregunta(ev);
        else if (ev.f === 'v') html = vistaRevision(ev);
        else if (ev.f === 'r' && ev.q.length) html = vistaResultados(ev, st);
        else html = vistaIntro(ev);
        element.innerHTML = html;
        if (enfocar) element.querySelector('.ev-titulo')?.focus({ preventScroll: false });
    }

    function actualizar(mutar, enfocar = true) {
        const { st, ev } = estado();
        mutar(ev, st);
        guardar(st);
        render(enfocar);
    }

    function entregar() {
        const { st, ev } = estado();
        const lista = preguntas(ev);
        const n = lista.length;
        const aciertos = lista.filter(p => p.respuesta === p.pregunta.correcta).length;
        const pct = porcentaje(aciertos, n);
        const aprobado = aciertos >= aciertosNecesarios(n);
        ev.n += 1;
        ev.u = pct;
        ev.m = Math.max(ev.m || 0, pct);
        ev.s = aprobado || ev.s === ESTADO.SUPERADO ? ESTADO.SUPERADO : ESTADO.NO_SUPERADO;
        ev.f = 'r';
        confirmandoEntrega = false;
        guardar(st);
        informarObjetivo(id, ev);
        sincronizarGlobal(st);
        CourseCode.announceToScreenReader?.(`${aprobado ? 'Superado' : 'No superado'}. ${aciertos} de ${n} respuestas correctas, ${pct} por ciento.`);
        render();
        element.scrollIntoView?.({ block: 'start' });
    }

    // -- Eventos --------------------------------------------------------------

    function alPulsar(e) {
        const ir = e.target.closest('[data-ev-ir]');
        if (ir) { irA(ir.dataset.evIr); return; }

        const salto = e.target.closest('[data-ev-pregunta]');
        if (salto) {
            confirmandoEntrega = false;
            actualizar(ev => { ev.p = Number(salto.dataset.evPregunta); ev.f = 'p'; });
            return;
        }

        const boton = e.target.closest('[data-ev]');
        if (!boton) return;
        switch (boton.dataset.ev) {
            case 'comenzar':
                actualizar((ev, st) => (esFinal ? prepararIntentoFinal(ev, st, cfg) : prepararIntentoLeccion(ev, lec, cfg)));
                break;
            case 'continuar':
                actualizar(ev => { if (ev.f === 'i') ev.f = 'p'; });
                break;
            case 'anterior':
                actualizar(ev => { ev.p = Math.max(0, ev.p - 1); });
                break;
            case 'siguiente-pregunta':
                actualizar(ev => { ev.p = Math.min(ev.q.length - 1, ev.p + 1); });
                break;
            case 'revisar':
                confirmandoEntrega = false;
                actualizar(ev => { ev.f = 'v'; });
                break;
            case 'volver':
                confirmandoEntrega = false;
                actualizar(ev => { ev.f = 'p'; });
                break;
            case 'entregar': {
                const { ev } = estado();
                if (ev.r.includes('-')) { confirmandoEntrega = true; render(false); element.querySelector('.ev-aviso button')?.focus(); }
                else entregar();
                break;
            }
            case 'entregar-confirmado':
                entregar();
                break;
            case 'cancelar-entrega':
                confirmandoEntrega = false;
                render();
                break;
            case 'resultados':
                actualizar(ev => { ev.f = 'r'; });
                break;
            case 'siguiente':
                CourseCode.NavigationActions.goToNextAvailableSlide();
                break;
            default:
                break;
        }
    }

    function alCambiar(e) {
        const input = e.target.closest('[data-ev-respuesta]');
        if (!input) return;
        const pos = Number(input.dataset.evRespuesta);
        const { st, ev } = estado();
        const r = ev.r.split('');
        r[pos] = String(input.value);
        ev.r = r.join('');
        guardar(st);
        // Se actualizan solo los indicadores, sin redibujar (mantiene el foco).
        const lista = preguntas(ev);
        const respondidas = lista.filter(p => p.respuesta !== null).length;
        const contador = element.querySelector('.ev-progreso-texto span:last-child');
        if (contador) contador.textContent = `Respondidas: ${respondidas} de ${lista.length}`;
        const marca = element.querySelector(`.ev-mapa [data-ev-pregunta="${pos}"]`);
        if (marca) { marca.classList.add('ev-respondida'); marca.setAttribute('aria-label', `Pregunta ${pos + 1}, respondida`); }
    }

    element.addEventListener('click', alPulsar);
    element.addEventListener('change', alCambiar);

    // Al cargar, se sincroniza el estado global (por si se reanuda la sesión).
    sincronizarGlobal(leer());
    render(false);

    return () => {
        element.removeEventListener('click', alPulsar);
        element.removeEventListener('change', alCambiar);
    };
}
