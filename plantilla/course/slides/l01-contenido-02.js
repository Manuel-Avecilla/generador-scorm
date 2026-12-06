export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 1 · Apartado 2</span>
              <h1>Estructura de carpetas</h1>
            </header>
            <p>La estructura de carpetas se organiza <strong>por proyecto o área de trabajo</strong>, no por persona. Dentro de cada proyecto se utilizan siempre las mismas cuatro subcarpetas:</p>
            <div class="tabla-adaptable">
              <table class="table table-striped">
                <thead>
                  <tr><th scope="col">Subcarpeta</th><th scope="col">Qué contiene</th></tr>
                </thead>
                <tbody>
                  <tr><td><code>01_Documentacion</code></td><td>Documentos de referencia recibidos.</td></tr>
                  <tr><td><code>02_Trabajo</code></td><td>Documentos en elaboración.</td></tr>
                  <tr><td><code>03_Entregado</code></td><td>Versiones enviadas o aprobadas.</td></tr>
                  <tr><td><code>04_Archivo</code></td><td>Material que ya no se usa, pero debe conservarse.</td></tr>
                </tbody>
              </table>
            </div>
            <aside class="callout callout--warning" data-component="callout" data-icon="auto">
              <h2 class="callout__title">Máximo cuatro niveles</h2>
              <div class="callout__body">
                <p>La guía recomienda <strong>no superar cuatro niveles de profundidad</strong> de carpetas: las rutas largas dificultan la navegación y pueden provocar errores al copiar archivos.</p>
              </div>
            </aside>
            <section class="stack-sm">
              <h2>Ejemplo</h2>
              <p>Si recibes de un cliente un documento de referencia para un proyecto, se guarda en <code>01_Documentacion</code>. Cuando empiezas a preparar la respuesta, el borrador está en <code>02_Trabajo</code>, y la versión enviada pasa a <code>03_Entregado</code>.</p>
            </section>
          </div>`;
        return el;
    }
};
