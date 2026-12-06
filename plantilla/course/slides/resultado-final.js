/**
 * PLANTILLA MAESTRA · Resultado del curso (común a todos los cursos)
 */
export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Resultado</span>
              <h1>Resultado del curso</h1>
            </header>
            <div data-component="estado-curso" data-modo="resultado"></div>
          </div>`;
        return el;
    }
};
