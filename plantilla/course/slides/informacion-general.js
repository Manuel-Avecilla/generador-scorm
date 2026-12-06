/**
 * PLANTILLA MAESTRA · Información general y objetivos (común a todos los cursos)
 * Todo el contenido procede de course/datos/curso.js.
 */
export const slide = {
    render(_root, _context) {
        const c = CourseCode.courseConfig.plantilla;
        const minimoLeccion = Math.ceil((c.preguntasLeccion * c.aprobado) / 100 - 1e-9);
        const minimoFinal = Math.ceil((c.preguntasFinal * c.aprobado) / 100 - 1e-9);
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Presentación del curso</span>
              <h1>Información general</h1>
            </header>
            <section class="stack-sm">
              <h2>Descripción</h2>
              <p>${c.descripcion}</p>
              ${c.destinatarios ? `<p><strong>Destinatarios:</strong> ${c.destinatarios}</p>` : ''}
            </section>
            ${c.objetivoGeneral ? `
            <aside class="callout callout--info" data-component="callout" data-icon="target">
              <h3 class="callout__title">Objetivo general</h3>
              <div class="callout__body"><p>${c.objetivoGeneral}</p></div>
            </aside>` : ''}
            ${c.objetivos.length ? `
            <section class="stack-sm">
              <h2>Objetivos de aprendizaje</h2>
              <p>Al terminar el curso serás capaz de:</p>
              <ul class="list-styled">${c.objetivos.map(o => `<li>${o}</li>`).join('')}</ul>
            </section>` : ''}
            <section class="stack-sm">
              <h2>Temas del curso</h2>
              <p>El curso se organiza en ${c.lecciones.length} ${c.lecciones.length === 1 ? 'lección' : 'lecciones'}:</p>
              <ol class="list-numbered">
                ${c.lecciones.map(l => `<li><strong>${l.titulo}.</strong> ${l.descripcion}</li>`).join('')}
              </ol>
            </section>
            <section class="stack-sm">
              <h2>Criterios de evaluación</h2>
              <ul class="list-styled">
                <li>Cada lección termina con una evaluación de ${c.preguntasLeccion} preguntas. Para superarla necesitas al menos ${minimoLeccion} respuestas correctas (${c.aprobado} %).</li>
                <li>El examen final tiene ${c.preguntasFinal} preguntas de todas las lecciones. Para superarlo necesitas al menos ${minimoFinal} respuestas correctas (${c.aprobado} %).</li>
                <li>Todas las preguntas valen lo mismo y tienen una única respuesta correcta entre cuatro opciones.</li>
                <li>El curso se considera superado cuando has aprobado la evaluación de todas las lecciones y el examen final.</li>
              </ul>
            </section>
            ${c.autor || c.organizacion || c.textos.contacto ? `
            <section class="stack-sm">
              <h2>Autoría y contacto</h2>
              ${c.autor || c.organizacion ? `<p>${[c.autor, c.organizacion].filter(Boolean).join(' · ')}</p>` : ''}
              ${c.textos.contacto ? `<p>${c.textos.contacto}</p>` : ''}
            </section>` : ''}
          </div>`;
        return el;
    }
};
