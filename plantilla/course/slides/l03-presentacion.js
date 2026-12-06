export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 3</span>
              <h1>Seguridad básica de la información</h1>
              <p class="lead">En esta lección conocerás los principios de la seguridad de la información y las medidas que cada persona debe aplicar en su trabajo diario.</p>
            </header>
            <section class="stack-sm">
              <h2>Por qué es importante</h2>
              <p>La mayoría de los incidentes de seguridad se producen por errores humanos o engaños. Por eso las buenas prácticas de cada persona son la primera línea de defensa de la información.</p>
            </section>
            <section class="stack-sm">
              <h2>Objetivos de la lección</h2>
              <p>Al terminar esta lección serás capaz de:</p>
              <ul class="list-styled">
                <li>Distinguir la confidencialidad, la integridad y la disponibilidad de la información.</li>
                <li>Crear y gestionar contraseñas seguras y explicar la utilidad de la verificación en dos pasos.</li>
                <li>Reconocer las señales de alerta de un correo fraudulento y saber cómo actuar.</li>
                <li>Proteger el puesto de trabajo y notificar a tiempo cualquier incidente.</li>
              </ul>
            </section>
            <aside class="callout callout--neutral" data-component="callout" data-icon="book-open">
              <h2 class="callout__title">Contenido de la lección</h2>
              <div class="callout__body">
                <ol class="list-numbered">
                  <li>Principios de la seguridad de la información</li>
                  <li>Contraseñas y verificación en dos pasos</li>
                  <li>Correos fraudulentos (phishing)</li>
                  <li>Puesto de trabajo e incidentes</li>
                </ol>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
