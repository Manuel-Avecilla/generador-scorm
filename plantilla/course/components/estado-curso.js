/**
 * PLANTILLA MAESTRA · Componente `estado-curso`
 * -----------------------------------------------------------------------------
 * Muestra el progreso del alumno a partir del estado guardado por `evaluacion`.
 *
 *   Índice de lecciones:   <div data-component="estado-curso" data-modo="indice"></div>
 *   Resultado del curso:   <div data-component="estado-curso" data-modo="resultado"></div>
 *
 * Estados (especificación, apartado 8): Pendiente, En curso, No superado,
 * Superado y Curso completado. Cada estado se muestra con texto e icono,
 * nunca solo con color.
 */
import {
    ESTADO, TEXTO_ESTADO, ID_FINAL, config, leer, estadoLeccion, estadoFinal,
    leccionesSuperadas, todasLasLeccionesSuperadas, cursoSuperado, sincronizarGlobal,
    escapar, icono, irA, aciertosNecesarios
} from '../motor/estado.js';

export const schema = {
    type: 'estado-curso',
    description: 'Índice de lecciones con su estado (data-modo="indice") o resultado global del curso (data-modo="resultado")',
    example: '<div data-component="estado-curso" data-modo="indice"></div>'
};

export const metadata = { category: 'plantilla' };

const ICONO_ESTADO = { 0: 'circle', 1: 'clock', 2: 'x-circle', 3: 'check-circle' };
const CLASE_ESTADO = { 0: 'ec-pendiente', 1: 'ec-encurso', 2: 'ec-nosuperado', 3: 'ec-superado' };

export const styles = `
[data-component="estado-curso"] { display: block; }
[data-component="estado-curso"] .ec-resumen { display: flex; flex-direction: column; gap: var(--space-2); padding: var(--space-5); border-radius: var(--radius-lg); background: var(--bg-surface); border: 1px solid var(--border-default); box-shadow: var(--shadow-sm); }
[data-component="estado-curso"] .ec-resumen-fila { display: flex; justify-content: space-between; flex-wrap: wrap; gap: var(--space-2); font-weight: var(--font-weight-semibold); }
[data-component="estado-curso"] .ec-barra { height: 10px; background: var(--bg-muted); border-radius: var(--radius-full); overflow: hidden; }
[data-component="estado-curso"] .ec-barra > span { display: block; height: 100%; background: var(--color-success); border-radius: inherit; }
[data-component="estado-curso"] .ec-lista { list-style: none; margin: var(--space-5) 0 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-3); }
[data-component="estado-curso"] .ec-item { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: var(--space-4); padding: var(--space-4); border: 1px solid var(--border-default); border-left-width: 6px; border-radius: var(--radius-md); background: var(--bg-surface); }
[data-component="estado-curso"] .ec-item.ec-actual { box-shadow: 0 0 0 3px var(--color-primary-light); }
[data-component="estado-curso"] .ec-num { width: 2.5rem; height: 2.5rem; border-radius: var(--radius-full); display: grid; place-items: center; font-weight: var(--font-weight-bold); background: var(--bg-muted); color: var(--text-ink); }
[data-component="estado-curso"] .ec-num svg { width: 1.3rem; height: 1.3rem; }
[data-component="estado-curso"] .ec-cuerpo { display: flex; flex-direction: column; gap: var(--space-1); min-width: 0; }
[data-component="estado-curso"] .ec-cuerpo strong { line-height: 1.3; }
[data-component="estado-curso"] .ec-detalle { font-size: var(--font-size-sm); color: var(--text-muted); }
[data-component="estado-curso"] .ec-acciones { display: flex; gap: var(--space-2); flex-wrap: wrap; justify-content: flex-end; }
[data-component="estado-curso"] .ec-estado { display: inline-flex; align-items: center; gap: .35em; font-weight: var(--font-weight-bold); font-size: var(--font-size-sm); padding: .2em .7em; border-radius: var(--radius-full); width: fit-content; }
[data-component="estado-curso"] .ec-estado svg { width: 1.05em; height: 1.05em; }
[data-component="estado-curso"] .ec-pendiente { border-left-color: var(--border-strong); }
[data-component="estado-curso"] .ec-encurso { border-left-color: var(--color-info); }
[data-component="estado-curso"] .ec-nosuperado { border-left-color: var(--color-danger); }
[data-component="estado-curso"] .ec-superado { border-left-color: var(--color-success); }
[data-component="estado-curso"] .ec-estado.ec-pendiente { background: var(--bg-muted); color: var(--text-secondary); }
[data-component="estado-curso"] .ec-estado.ec-encurso { background: var(--color-info-alpha-10); color: var(--color-info-text, var(--color-info)); }
[data-component="estado-curso"] .ec-estado.ec-nosuperado { background: var(--color-danger-alpha-10); color: var(--color-danger-text, var(--color-danger)); }
[data-component="estado-curso"] .ec-estado.ec-superado { background: var(--color-success-alpha-10); color: var(--color-success-text, var(--color-success)); }
[data-component="estado-curso"] .ec-item.ec-bloqueado { background: var(--bg-subtle); }
[data-component="estado-curso"] .ec-final { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-6); border-radius: var(--radius-lg); border: 2px solid; }
[data-component="estado-curso"] .ec-final svg { width: 3.25rem; height: 3.25rem; flex: none; }
[data-component="estado-curso"] .ec-final.ec-ok { border-color: var(--color-success); background: var(--color-success-alpha-10); }
[data-component="estado-curso"] .ec-final.ec-ok svg { color: var(--color-success); }
[data-component="estado-curso"] .ec-final.ec-pend { border-color: var(--color-warning); background: var(--color-warning-light); }
[data-component="estado-curso"] .ec-final.ec-pend svg { color: var(--color-warning-text, var(--color-warning)); }
[data-component="estado-curso"] .ec-final-texto { display: flex; flex-direction: column; gap: var(--space-1); }
[data-component="estado-curso"] .ec-final-texto strong { font-size: var(--font-size-2xl); line-height: 1.2; }
[data-component="estado-curso"] h2 { font-size: var(--font-size-xl); margin: var(--space-6) 0 0; }
@media (max-width: 640px) {
  [data-component="estado-curso"] .ec-item { grid-template-columns: auto 1fr; }
  [data-component="estado-curso"] .ec-acciones { grid-column: 1 / -1; justify-content: flex-start; }
  [data-component="estado-curso"] .ec-final { flex-direction: column; align-items: flex-start; }
}
`;

function etiqueta(estado, texto = TEXTO_ESTADO[estado]) {
    return `<span class="ec-estado ${CLASE_ESTADO[estado]}">${icono(ICONO_ESTADO[estado])} ${texto}</span>`;
}

function detalleEvaluacion(ev) {
    if (!ev || !ev.n) return ev && (ev.f === 'p' || ev.f === 'v') ? 'Evaluación: intento en curso' : 'Evaluación: sin realizar';
    return `Evaluación: ${ev.n} ${ev.n === 1 ? 'intento' : 'intentos'} · mejor resultado ${ev.m} %${ev.f === 'p' || ev.f === 'v' ? ' · intento en curso' : ''}`;
}

function filaLeccion(lec, st, actual) {
    const estado = estadoLeccion(st, lec);
    const ev = st.e[lec.id];
    const enLeccion = [lec.presentacion, ...lec.contenidos, lec.resumen, lec.evaluacion].includes(actual);
    const evaluar = estado === ESTADO.SUPERADO ? 'Ver la evaluación' : 'Ir a la evaluación';
    return `
      <li class="ec-item ${CLASE_ESTADO[estado]} ${enLeccion ? 'ec-actual' : ''}" ${enLeccion ? 'aria-current="true"' : ''}>
        <span class="ec-num" aria-hidden="true">${estado === ESTADO.SUPERADO ? icono('check') : lec.numero}</span>
        <div class="ec-cuerpo">
          <strong>Lección ${lec.numero}. ${escapar(lec.titulo)}</strong>
          ${etiqueta(estado)}
          <span class="ec-detalle">${detalleEvaluacion(ev)}${enLeccion ? ' · lección actual' : ''}</span>
        </div>
        <div class="ec-acciones">
          <button type="button" class="btn btn-sm btn-outline-primary" data-ec-ir="${lec.presentacion}" aria-label="Estudiar la lección ${lec.numero}">Estudiar</button>
          <button type="button" class="btn btn-sm ${estado === ESTADO.SUPERADO ? 'btn-outline-primary' : 'btn-primary'}" data-ec-ir="${lec.evaluacion}" aria-label="${evaluar} de la lección ${lec.numero}">${evaluar}</button>
        </div>
      </li>`;
}

function filaFinal(st) {
    const abierto = todasLasLeccionesSuperadas(st);
    const estado = estadoFinal(st);
    const ev = st.e[ID_FINAL];
    const texto = !abierto && estado === ESTADO.PENDIENTE ? 'Bloqueado' : TEXTO_ESTADO[estado];
    return `
      <li class="ec-item ${CLASE_ESTADO[estado]} ${abierto ? '' : 'ec-bloqueado'}">
        <span class="ec-num" aria-hidden="true">${icono(abierto ? (estado === ESTADO.SUPERADO ? 'award' : 'target') : 'lock')}</span>
        <div class="ec-cuerpo">
          <strong>Examen final del curso</strong>
          ${abierto || estado !== ESTADO.PENDIENTE ? etiqueta(estado, texto) : `<span class="ec-estado ec-pendiente">${icono('lock')} Bloqueado</span>`}
          <span class="ec-detalle">${abierto ? detalleEvaluacion(ev) : 'Se desbloquea al superar la evaluación de todas las lecciones.'}</span>
        </div>
        <div class="ec-acciones">
          ${abierto ? `<button type="button" class="btn btn-sm btn-primary" data-ec-ir="examen-final">${estado === ESTADO.SUPERADO ? 'Ver el examen final' : 'Ir al examen final'}</button>` : ''}
        </div>
      </li>`;
}

function vistaIndice(st) {
    const cfg = config();
    const actual = CourseCode.NavigationActions.getCurrentSlideId?.();
    const total = cfg.lecciones.length + 1;
    const superadas = leccionesSuperadas(st).length + (estadoFinal(st) === ESTADO.SUPERADO ? 1 : 0);
    const pct = Math.round((superadas / total) * 100);
    return `
      <div class="ec-resumen" data-plantilla>
        <div class="ec-resumen-fila">
          <span>Progreso general: ${superadas} de ${total} evaluaciones superadas</span>
          <span>${cursoSuperado(st) ? `${icono('award')} Curso completado` : `${pct} %`}</span>
        </div>
        <div class="ec-barra" role="progressbar" aria-label="Evaluaciones superadas" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${superadas}" aria-valuetext="${superadas} de ${total} evaluaciones superadas"><span style="width:${pct}%"></span></div>
      </div>
      <ol class="ec-lista" aria-label="Lecciones del curso">
        ${cfg.lecciones.map(l => filaLeccion(l, st, actual)).join('')}
        ${filaFinal(st)}
      </ol>`;
}

function vistaResultado(st) {
    const cfg = config();
    const superado = cursoSuperado(st);
    const pendientes = cfg.lecciones.filter(l => st.e[l.id]?.s !== ESTADO.SUPERADO);
    const final = st.e[ID_FINAL];
    let cabecera;
    if (superado) {
        cabecera = `
        <div class="ec-final ec-ok" role="status">
          ${icono('award')}
          <div class="ec-final-texto">
            <strong>Curso completado</strong>
            <span>Has superado la evaluación de las ${cfg.lecciones.length} lecciones y el examen final con un ${final?.m ?? 0} %. Pulsa «Siguiente» para cerrar el curso.</span>
          </div>
        </div>`;
    } else {
        const quedan = [];
        if (pendientes.length) quedan.push(`${pendientes.length} ${pendientes.length === 1 ? 'evaluación de lección' : 'evaluaciones de lección'}`);
        if (estadoFinal(st) !== ESTADO.SUPERADO) quedan.push('el examen final');
        cabecera = `
        <div class="ec-final ec-pend" role="status">
          ${icono('alert-triangle')}
          <div class="ec-final-texto">
            <strong>Curso no completado todavía</strong>
            <span>Para superar el curso te falta aprobar ${quedan.join(' y ')}. Necesitas al menos un ${cfg.aprobado} % de aciertos en cada evaluación (${aciertosNecesarios(cfg.preguntasLeccion)} de ${cfg.preguntasLeccion} en las lecciones y ${aciertosNecesarios(cfg.preguntasFinal)} de ${cfg.preguntasFinal} en el examen final).</span>
          </div>
        </div>`;
    }
    return `
      <div data-plantilla>
        ${cabecera}
        <h2>Estado de las evaluaciones</h2>
        <ol class="ec-lista" aria-label="Estado de las evaluaciones">
          ${cfg.lecciones.map(l => filaLeccion(l, st, null)).join('')}
          ${filaFinal(st)}
        </ol>
      </div>`;
}

export function init(element) {
    const modo = element.dataset.modo === 'resultado' ? 'resultado' : 'indice';
    const st = leer();
    sincronizarGlobal(st);
    element.innerHTML = modo === 'resultado' ? vistaResultado(st) : vistaIndice(st);

    const alPulsar = (e) => {
        const b = e.target.closest('[data-ec-ir]');
        if (b) irA(b.dataset.ecIr);
    };
    element.addEventListener('click', alPulsar);
    return () => element.removeEventListener('click', alPulsar);
}
