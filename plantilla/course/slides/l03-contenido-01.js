export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 3 · Apartado 1</span>
              <h1>Principios de la seguridad de la información</h1>
            </header>
            <p>La seguridad de la información protege tres propiedades:</p>
            <div class="cols-3 gap-4">
              <div class="card"><div class="card-body stack-sm"><h2>Confidencialidad</h2><p>Solo acceden a la información las <strong>personas autorizadas</strong>.</p></div></div>
              <div class="card"><div class="card-body stack-sm"><h2>Integridad</h2><p>La información es <strong>exacta</strong> y no se modifica sin autorización.</p></div></div>
              <div class="card"><div class="card-body stack-sm"><h2>Disponibilidad</h2><p>La información está <strong>accesible cuando se necesita</strong>.</p></div></div>
            </div>
            <aside class="callout callout--warning" data-component="callout" data-icon="users">
              <h2 class="callout__title">La primera línea de defensa</h2>
              <div class="callout__body">
                <p>La mayoría de los incidentes se producen por <strong>errores humanos o engaños</strong>. Por eso las buenas prácticas de cada persona son la primera línea de defensa.</p>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
