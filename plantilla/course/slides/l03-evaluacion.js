export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 3 · Evaluación</span>
              <h1>Evaluación de la lección</h1>
              <p>Comprueba lo que has aprendido sobre la seguridad básica de la información.</p>
            </header>
            <div data-component="evaluacion" data-leccion="03"></div>
          </div>`;
        return el;
    }
};
