export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 2 · Apartado 1</span>
              <h1>Cuándo usar el correo electrónico</h1>
            </header>
            <p>No todas las comunicaciones de trabajo deben hacerse por correo. La guía distingue tres canales según el tipo de mensaje:</p>
            <div class="tabla-adaptable">
              <table class="table table-striped">
                <thead>
                  <tr><th scope="col">Canal</th><th scope="col">Cuándo se utiliza</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Correo electrónico</strong></td><td>Comunicaciones que <strong>deben quedar registradas</strong>, información para <strong>personas externas</strong> y mensajes que <strong>no requieren respuesta inmediata</strong>.</td></tr>
                  <tr><td><strong>Mensajería interna</strong></td><td><strong>Consultas rápidas</strong> dentro del equipo.</td></tr>
                  <tr><td><strong>Llamada o reunión</strong></td><td>Asuntos <strong>urgentes o delicados</strong>.</td></tr>
                </tbody>
              </table>
            </div>
            <aside class="callout callout--info" data-component="callout" data-icon="lightbulb">
              <h2 class="callout__title">Ejemplos</h2>
              <div class="callout__body">
                <ul class="list-styled">
                  <li>Confirmar a un cliente las condiciones acordadas: <strong>correo</strong>, porque debe quedar registrado y es una persona externa.</li>
                  <li>Preguntar a un compañero en qué carpeta está un archivo: <strong>mensajería interna</strong>.</li>
                  <li>Tratar un problema delicado con un cliente: <strong>llamada o reunión</strong>.</li>
                </ul>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
