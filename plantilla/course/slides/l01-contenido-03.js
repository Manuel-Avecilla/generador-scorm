export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 1 · Apartado 3</span>
              <h1>Nombres de archivo</h1>
            </header>
            <p>Los nombres de archivo siguen siempre el mismo patrón:</p>
            <aside class="callout callout--info" data-component="callout" data-icon="file-text">
              <h2 class="callout__title"><code>AAAAMMDD_Proyecto_Descripcion_vNN</code></h2>
              <div class="callout__body">
                <p>Ejemplo: <code>20240315_Catalogo_Presupuesto_v03.xlsx</code></p>
              </div>
            </aside>
            <section class="stack-md">
              <h2>Reglas del patrón</h2>
              <ul class="list-styled">
                <li><strong>Fecha al principio, en formato AAAAMMDD</strong> (año, mes y día): así los archivos se ordenan cronológicamente de forma automática.</li>
                <li><strong>Versión con la letra v y dos cifras</strong> (v01, v02…). La palabra «final» no se utiliza en los nombres de archivo.</li>
                <li><strong>Sin espacios, tildes, ñ ni caracteres especiales</strong> (como <code>/</code>, <code>?</code> o <code>*</code>). Para separar palabras se usa el <strong>guion bajo</strong>.</li>
                <li><strong>Descripción breve:</strong> dos o tres palabras que identifiquen el contenido.</li>
              </ul>
            </section>
            <section class="stack-sm">
              <h2>Compara</h2>
              <div class="cols-2 gap-4">
                <div class="card">
                  <div class="card-body stack-sm">
                    <h3>No sigue el patrón</h3>
                    <p><code>Presupuesto catálogo final.xlsx</code></p>
                    <p>Tiene espacios y tildes, no lleva fecha y usa la palabra «final» en lugar de un número de versión.</p>
                  </div>
                </div>
                <div class="card">
                  <div class="card-body stack-sm">
                    <h3>Sigue el patrón</h3>
                    <p><code>20240315_Catalogo_Presupuesto_v03.xlsx</code></p>
                    <p>Fecha al principio, guiones bajos, descripción breve y versión con v y dos cifras.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>`;
        return el;
    }
};
