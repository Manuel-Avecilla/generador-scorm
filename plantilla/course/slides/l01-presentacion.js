export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 1</span>
              <h1>Organización de archivos y carpetas</h1>
              <p class="lead">En esta lección conocerás cómo se organizan, nombran y conservan los archivos de trabajo del equipo.</p>
            </header>
            <section class="stack-sm">
              <h2>Por qué es importante</h2>
              <p>Una organización coherente permite encontrar la información en menos tiempo, evita trabajar sobre versiones antiguas y facilita que otras personas del equipo continúen un trabajo.</p>
            </section>
            <section class="stack-sm">
              <h2>Objetivos de la lección</h2>
              <p>Al terminar esta lección serás capaz de:</p>
              <ul class="list-styled">
                <li>Identificar los problemas que causa una mala organización de archivos.</li>
                <li>Utilizar la estructura de carpetas común de los proyectos.</li>
                <li>Nombrar los archivos con el patrón establecido.</li>
                <li>Mantener una única versión vigente de cada documento.</li>
                <li>Guardar los documentos en la ubicación correcta y revisarlos periódicamente.</li>
              </ul>
            </section>
            <aside class="callout callout--neutral" data-component="callout" data-icon="book-open">
              <h2 class="callout__title">Contenido de la lección</h2>
              <div class="callout__body">
                <ol class="list-numbered">
                  <li>Por qué organizar los archivos</li>
                  <li>Estructura de carpetas</li>
                  <li>Nombres de archivo</li>
                  <li>Versiones, almacenamiento y mantenimiento</li>
                </ol>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
