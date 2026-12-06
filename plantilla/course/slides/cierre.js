/**
 * PLANTILLA MAESTRA · Cierre del curso (común a todos los cursos)
 * Solo es accesible con el curso superado (ver course/motor/estructura.js).
 */
export const slide = {
    render(_root, _context) {
        const c = CourseCode.courseConfig.plantilla;
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg text-center">
            <header class="slide-header">
              <span class="eyebrow">Fin del curso</span>
              <h1>Has completado el curso</h1>
              <p class="lead">${c.titulo}</p>
            </header>
            <p>Has superado la evaluación de todas las lecciones y el examen final. Tu resultado ha quedado registrado.</p>
            ${c.textos.cierre ? `<p>${c.textos.cierre}</p>` : ''}
            <p>Puedes volver a consultar cualquier lección desde el menú. Para terminar, pulsa <strong>Salir del curso</strong> en el menú de opciones de la cabecera.</p>
          </div>`;
        return el;
    }
};
