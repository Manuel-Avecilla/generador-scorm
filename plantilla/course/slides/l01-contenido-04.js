export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 1 · Apartado 4</span>
              <h1>Versiones, almacenamiento y mantenimiento</h1>
            </header>
            <section class="stack-sm">
              <h2>Control de versiones</h2>
              <ul class="list-styled">
                <li>Cada vez que se realizan <strong>cambios importantes</strong> en un documento compartido, se guarda como una <strong>nueva versión</strong> incrementando el número (de v03 a v04).</li>
                <li>Cuando el documento se entrega, las versiones anteriores se trasladan a <code>04_Archivo</code>.</li>
                <li>Solo debe existir <strong>una versión vigente</strong> de cada documento en <code>02_Trabajo</code>.</li>
                <li>Si dos personas necesitan editar el mismo documento, se trabaja sobre el <strong>archivo compartido en la nube</strong> en lugar de intercambiar copias por correo.</li>
              </ul>
            </section>
            <section class="stack-sm">
              <h2>Almacenamiento y copias de seguridad</h2>
              <p>Los documentos de trabajo se guardan en la <strong>unidad compartida del equipo</strong>, nunca solo en el escritorio o en la carpeta de descargas del equipo personal. La unidad compartida realiza una <strong>copia de seguridad automática cada noche</strong>.</p>
              <aside class="callout callout--info" data-component="callout" data-icon="shield-check">
                <h3 class="callout__title">Regla 3-2-1 para la información crítica</h3>
                <div class="callout__body">
                  <p><strong>Tres</strong> copias de los datos, en <strong>dos</strong> soportes diferentes, <strong>una</strong> de ellas fuera de la oficina.</p>
                </div>
              </aside>
            </section>
            <section class="stack-sm">
              <h2>Mantenimiento periódico</h2>
              <p>El <strong>último viernes de cada mes</strong> cada persona revisa sus carpetas de proyecto para:</p>
              <ul class="list-styled">
                <li>eliminar duplicados,</li>
                <li>mover al archivo lo que ya no se usa,</li>
                <li>comprobar que los nombres siguen el patrón.</li>
              </ul>
              <p>Esta revisión no debería llevar más de <strong>15 minutos</strong>.</p>
            </section>
          </div>`;
        return el;
    }
};
