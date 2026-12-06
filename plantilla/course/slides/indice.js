/**
 * PLANTILLA MAESTRA · Índice y progreso (común a todos los cursos)
 */
export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Índice</span>
              <h1>Índice y progreso</h1>
              <p>Estas son las lecciones del curso en el orden previsto. Puedes volver a esta pantalla desde el menú en cualquier momento para consultar tu progreso.</p>
            </header>
            <div data-component="estado-curso" data-modo="indice"></div>
          </div>`;
        return el;
    }
};
