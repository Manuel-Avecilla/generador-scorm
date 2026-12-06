/**
 * PLANTILLA MAESTRA · Arranque
 * -----------------------------------------------------------------------------
 * Tras la primera navegación (el framework ya está inicializado), informa al
 * LMS de que el curso está «incompleto» si todavía figura como no iniciado.
 * El estado «completed/passed» solo lo comunica la plantilla cuando se han
 * superado todas las evaluaciones y el examen final (ver estado.js).
 *
 * Se importa una sola vez desde course-config.js. En Node no hace nada.
 */
function alNavegar() {
    const { stateManager, flagManager } = window.CourseCode;
    try {
        if (flagManager.getFlag('plantillaCursoSuperado') === true) return;
        const actual = stateManager.getCompletion();
        if (actual !== 'incomplete' && actual !== 'completed') stateManager.reportCompletion('incomplete');
    } catch (_e) {
        /* El LMS aún no está disponible: se reintentará en la siguiente navegación. */
    }
}

function iniciar(intentos = 0) {
    const bus = window.CourseCode?.eventBus;
    if (!bus) {
        if (intentos < 200) setTimeout(() => iniciar(intentos + 1), 50);
        return;
    }
    bus.on('navigation:changed', alNavegar);
}

if (typeof window !== 'undefined') iniciar();
