/**
 * PLANTILLA MAESTRA · Portada (común a todos los cursos)
 * Los textos se leen de course/datos/curso.js. La imagen de portada es
 * course/assets/images/portada.svg: sustitúyela por una imagen representativa
 * del curso y describe su contenido en `imagenPortadaAlt`.
 */
import portada from '../assets/images/portada.svg';

export const slide = {
    render(_root, _context) {
        const c = CourseCode.courseConfig.plantilla;
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-wide stack-lg">
            <div class="split-60-40 items-center gap-6">
              <div class="stack-md">
                <div><span class="badge badge-primary">Inicio del curso</span></div>
                <h1>${c.titulo}</h1>
                ${c.subtitulo ? `<p class="lead">${c.subtitulo}</p>` : ''}
                <p>${c.descripcion}</p>
                ${c.autor || c.organizacion ? `<p class="text-muted">${[c.autor, c.organizacion].filter(Boolean).join(' · ')}</p>` : ''}
                <ul class="list-styled">
                  <li>${c.lecciones.length} ${c.lecciones.length === 1 ? 'lección' : 'lecciones'}, cada una con su evaluación final.</li>
                  <li>Examen final de ${c.preguntasFinal} preguntas sobre todo el curso.</li>
                  <li>Para aprobar se necesita al menos un ${c.aprobado} % de respuestas correctas.</li>
                </ul>
                <div class="flex gap-3 flex-wrap">
                  <button type="button" class="btn btn-primary btn-lg" data-plantilla-comenzar>Comenzar el curso</button>
                </div>
              </div>
              <div>
                <img src="${portada}" alt="${c.imagenPortadaAlt || ''}" class="img-fluid">
              </div>
            </div>
          </div>`;
        el.querySelector('[data-plantilla-comenzar]').addEventListener('click', () => {
            CourseCode.NavigationActions.goToNextAvailableSlide();
        });
        return el;
    }
};
