export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 2 · Apartado 3</span>
              <h1>Destinatarios y archivos adjuntos</h1>
            </header>
            <section class="stack-sm">
              <h2>Para, CC y CCO</h2>
              <div class="tabla-adaptable">
                <table class="table table-striped">
                  <thead>
                    <tr><th scope="col">Campo</th><th scope="col">A quién se dirige</th></tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>Para</strong></td><td>Personas que deben <strong>actuar o responder</strong>.</td></tr>
                    <tr><td><strong>CC</strong> (con copia)</td><td>Personas que deben <strong>estar informadas</strong>, pero no tienen que actuar.</td></tr>
                    <tr><td><strong>CCO</strong> (con copia oculta)</td><td>Envíos a <strong>muchos destinatarios externos que no se conocen entre sí</strong>, para no mostrar sus direcciones. No debe usarse para ocultar destinatarios a un compañero.</td></tr>
                  </tbody>
                </table>
              </div>
              <p>La opción <strong>«Responder a todos»</strong> solo se usa cuando todos los destinatarios necesitan conocer la respuesta.</p>
            </section>
            <section class="stack-sm">
              <h2>Archivos adjuntos</h2>
              <ul class="list-styled">
                <li>Antes de adjuntar un documento interno, valora <strong>compartir un enlace</strong> a la unidad compartida, para que todos trabajen sobre la misma versión.</li>
                <li>El tamaño total de los adjuntos no debe superar los <strong>10 MB</strong>.</li>
                <li>Menciona en el cuerpo del mensaje qué archivos adjuntas.</li>
              </ul>
              <aside class="callout callout--warning" data-component="callout" data-icon="auto">
                <h3 class="callout__title">Datos personales o confidenciales</h3>
                <div class="callout__body">
                  <p>Los documentos con datos personales o confidenciales se envían <strong>protegidos con contraseña</strong>, y la contraseña se comunica <strong>por otro canal</strong>, nunca en el mismo correo.</p>
                </div>
              </aside>
            </section>
          </div>`;
        return el;
    }
};
