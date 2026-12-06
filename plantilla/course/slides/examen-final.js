/**
 * PLANTILLA MAESTRA · Examen final (común a todos los cursos)
 */
export const slide = {
    render(_root, _context) {
        const c = CourseCode.courseConfig.plantilla;
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Evaluación final</span>
              <h1>Examen final del curso</h1>
              <p>Comprueba tu comprensión global del curso con ${c.preguntasFinal} preguntas de todas las lecciones.</p>
            </header>
            <div data-component="evaluacion" data-modo="final"></div>
          </div>`;
        return el;
    }
};
