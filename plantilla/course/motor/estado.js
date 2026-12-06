/**
 * PLANTILLA MAESTRA · Estado del curso y reglas de evaluación
 * -----------------------------------------------------------------------------
 * Módulo compartido por los componentes `evaluacion` y `estado-curso`.
 * No contiene datos de ningún curso concreto: lee la configuración desde
 * `CourseCode.courseConfig.plantilla` (generada en course-config.js a partir
 * de course/datos/curso.js).
 *
 * Persistencia: dominio `plantilla` del stateManager (suspend_data). El formato
 * es compacto para respetar el límite de ~4 KB de SCORM 1.2.
 *
 *   {
 *     v: 1,
 *     e: {                       // evaluaciones, clave = id de lección o 'final'
 *       '01': {
 *         s: 0|1|2|3,            // 0 pendiente · 1 en curso · 2 no superado · 3 superado
 *         m: 80,                 // mejor porcentaje
 *         u: 60,                 // porcentaje del último intento entregado
 *         n: 2,                  // intentos entregados
 *         f: 'i'|'p'|'v'|'r',    // fase visible: intro, pregunta, revisión, resultados
 *         q: [3, 17, ...],       // preguntas del intento (índices del banco; en el final 'LL.i')
 *         o: ['2013', ...],      // orden de opciones de cada pregunta (índices originales)
 *         r: '0213-...',         // respuesta elegida (índice original) o '-' si vacía
 *         p: 0,                  // posición actual dentro del intento
 *         w: 0                   // bitmask de preguntas ya presentadas (solo lecciones)
 *       }
 *     },
 *     c: 0|1                     // 1 cuando el curso está superado
 *   }
 */

export const ESTADO = Object.freeze({ PENDIENTE: 0, EN_CURSO: 1, NO_SUPERADO: 2, SUPERADO: 3 });

export const TEXTO_ESTADO = Object.freeze({
    0: 'Pendiente',
    1: 'En curso',
    2: 'No superado',
    3: 'Superado'
});

export const FLAG_FINAL_DESBLOQUEADO = 'plantillaFinalDesbloqueado';
export const FLAG_CURSO_SUPERADO = 'plantillaCursoSuperado';
export const OBJ_FINAL = 'obj-examen-final';
export const objLeccion = (id) => `obj-leccion-${id}`;
export const ID_FINAL = 'final';

const DOMINIO = 'plantilla';

/** Configuración del curso (título, aprobado, lecciones con sus bancos). */
export function config() {
    const p = CourseCode.courseConfig.plantilla;
    if (!p) throw new Error('[plantilla] Falta courseConfig.plantilla. Revisa course-config.js.');
    return p;
}

export function leccion(id) {
    return config().lecciones.find(l => l.id === id) || null;
}

/** Número mínimo de aciertos: se redondea al entero superior (especificación 6.6). */
export function aciertosNecesarios(totalPreguntas, porcentaje = config().aprobado) {
    return Math.ceil((totalPreguntas * porcentaje) / 100 - 1e-9);
}

export function porcentaje(aciertos, total) {
    return total > 0 ? Math.round((aciertos / total) * 100) : 0;
}

// ---------------------------------------------------------------------------
// Lectura y escritura del estado
// ---------------------------------------------------------------------------

export function leer() {
    const st = CourseCode.stateManager.getDomainState(DOMINIO);
    if (st && st.v === 1 && st.e) return st;
    return { v: 1, e: {}, c: 0 };
}

export function guardar(st) {
    CourseCode.stateManager.setDomainState(DOMINIO, st);
}

export function evaluacion(st, id) {
    if (!st.e[id]) st.e[id] = { s: ESTADO.PENDIENTE, m: 0, u: 0, n: 0, f: 'i', q: [], o: [], r: '', p: 0, w: 0 };
    return st.e[id];
}

/** Estado visible de una lección: combina la evaluación con las pantallas visitadas. */
export function estadoLeccion(st, lec) {
    const ev = st.e[lec.id];
    if (ev && (ev.s === ESTADO.SUPERADO || ev.s === ESTADO.NO_SUPERADO)) return ev.s;
    if (ev && ev.s === ESTADO.EN_CURSO) return ESTADO.EN_CURSO;
    const visitadas = CourseCode.stateManager.getDomainState('navigation')?.visitedSlides || [];
    const actual = CourseCode.NavigationActions.getCurrentSlideId?.();
    const pantallas = pantallasDeLeccion(lec);
    if (pantallas.some(id => visitadas.includes(id) || id === actual)) return ESTADO.EN_CURSO;
    return ESTADO.PENDIENTE;
}

export function estadoFinal(st) {
    return st.e[ID_FINAL]?.s ?? ESTADO.PENDIENTE;
}

export function pantallasDeLeccion(lec) {
    return [lec.presentacion, ...lec.contenidos, lec.resumen, lec.evaluacion];
}

export function leccionesSuperadas(st) {
    return config().lecciones.filter(l => st.e[l.id]?.s === ESTADO.SUPERADO);
}

export function todasLasLeccionesSuperadas(st) {
    return leccionesSuperadas(st).length === config().lecciones.length;
}

export function cursoSuperado(st) {
    return todasLasLeccionesSuperadas(st) && estadoFinal(st) === ESTADO.SUPERADO;
}

// ---------------------------------------------------------------------------
// Comunicación con SCORM (objetivos, flags de navegación y estado global)
// ---------------------------------------------------------------------------

/**
 * Sincroniza flags de navegación y el estado global del curso con el LMS.
 * Se llama tras cada entrega y al cargar cualquier componente de la plantilla.
 */
export function sincronizarGlobal(st) {
    const { flagManager, stateManager, NavigationActions } = CourseCode;
    const finalAbierto = todasLasLeccionesSuperadas(st);
    const superado = cursoSuperado(st);

    if (flagManager.getFlag(FLAG_FINAL_DESBLOQUEADO) !== finalAbierto) {
        flagManager.setFlag(FLAG_FINAL_DESBLOQUEADO, finalAbierto);
    }
    if (flagManager.getFlag(FLAG_CURSO_SUPERADO) !== superado) {
        flagManager.setFlag(FLAG_CURSO_SUPERADO, superado);
    }

    if (superado) {
        const nota = st.e[ID_FINAL]?.m ?? 0;
        if (stateManager.getCompletion() !== 'completed') stateManager.reportCompletion('completed');
        if (stateManager.getSuccess() !== 'passed') stateManager.reportSuccess('passed');
        const raw = stateManager.getScore()?.raw;
        if (raw !== nota) stateManager.reportScore({ raw: nota, scaled: nota / 100, min: 0, max: 100 });
        if (st.c !== 1) { st.c = 1; guardar(st); }
    } else {
        // Mientras quede algo pendiente, el LMS debe ver el curso «incompleto»
        // (nunca «completed/passed» ni «failed», que algunos LMS tratan como final).
        const actual = stateManager.getCompletion();
        if (actual !== 'incomplete' && actual !== 'completed') stateManager.reportCompletion('incomplete');
    }

    try { NavigationActions.sync(); } catch (_e) { /* navegación aún no inicializada */ }
}

/** Actualiza el objetivo SCORM de una evaluación tras una entrega. */
export function informarObjetivo(id, ev) {
    const { objectiveManager } = CourseCode;
    const objId = id === ID_FINAL ? OBJ_FINAL : objLeccion(id);
    if (!objectiveManager.getObjective(objId)) return;
    objectiveManager.setCompletionStatus(objId, 'completed');
    objectiveManager.setSuccessStatus(objId, ev.s === ESTADO.SUPERADO ? 'passed' : 'failed', ev.m);
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

export function barajar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export function escapar(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

export function icono(nombre, opciones = {}) {
    try {
        return CourseCode.iconManager.getIcon(nombre, opciones);
    } catch (_e) {
        return '';
    }
}

export function irA(slideId) {
    CourseCode.NavigationActions.goToSlide(slideId);
}
