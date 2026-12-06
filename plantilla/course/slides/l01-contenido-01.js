export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 1 · Apartado 1</span>
              <h1>Por qué organizar los archivos</h1>
            </header>
            <p>Una organización coherente de los archivos tiene tres ventajas: permite <strong>encontrar la información en menos tiempo</strong>, <strong>evita trabajar sobre versiones antiguas</strong> y facilita que <strong>otras personas del equipo continúen un trabajo</strong>.</p>
            <aside class="callout callout--info" data-component="callout" data-icon="clock">
              <h2 class="callout__title">La norma de referencia</h2>
              <div class="callout__body">
                <p>Todo documento de trabajo debe poder localizarse en <strong>menos de un minuto</strong> por cualquier miembro del equipo que conozca las normas.</p>
              </div>
            </aside>
            <section class="stack-md">
              <h2>Los tres problemas más habituales</h2>
              <div class="cols-3 gap-4">
                <div class="card">
                  <div class="card-body stack-sm">
                    <h3>Duplicados</h3>
                    <p>Varias copias del mismo documento en ubicaciones distintas.</p>
                  </div>
                </div>
                <div class="card">
                  <div class="card-body stack-sm">
                    <h3>Versiones confusas</h3>
                    <p>Archivos llamados «final», «final2» o «definitivo» sin indicar cuál es el válido.</p>
                  </div>
                </div>
                <div class="card">
                  <div class="card-body stack-sm">
                    <h3>Información aislada</h3>
                    <p>Documentos guardados solo en el equipo personal, a los que el resto del equipo no puede acceder.</p>
                  </div>
                </div>
              </div>
            </section>
            <p>Las normas de los apartados siguientes (estructura de carpetas, nombres de archivo, control de versiones y almacenamiento) están pensadas para evitar estos tres problemas.</p>
          </div>`;
        return el;
    }
};
