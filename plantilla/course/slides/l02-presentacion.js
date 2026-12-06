export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 2</span>
              <h1>Correo electrónico profesional</h1>
              <p class="lead">En esta lección aprenderás cuándo usar el correo electrónico y cómo redactar, dirigir y gestionar los mensajes de trabajo.</p>
            </header>
            <section class="stack-sm">
              <h2>Por qué es importante</h2>
              <p>El correo deja constancia de lo que se comunica y llega también a personas externas. Un mensaje claro, dirigido a las personas adecuadas y respondido a tiempo evita malentendidos y retrasos.</p>
            </section>
            <section class="stack-sm">
              <h2>Objetivos de la lección</h2>
              <p>Al terminar esta lección serás capaz de:</p>
              <ul class="list-styled">
                <li>Elegir entre el correo, la mensajería interna, una llamada o una reunión según el tipo de comunicación.</li>
                <li>Escribir asuntos claros y usar las etiquetas [ACCIÓN], [INFO] y [URGENTE].</li>
                <li>Estructurar un mensaje en saludo, idea principal, detalles y cierre.</li>
                <li>Usar correctamente los campos Para, CC y CCO y la opción «Responder a todos».</li>
                <li>Enviar adjuntos de forma segura y gestionar la bandeja de entrada y los plazos de respuesta.</li>
              </ul>
            </section>
            <aside class="callout callout--neutral" data-component="callout" data-icon="book-open">
              <h2 class="callout__title">Contenido de la lección</h2>
              <div class="callout__body">
                <ol class="list-numbered">
                  <li>Cuándo usar el correo electrónico</li>
                  <li>Asunto y estructura del mensaje</li>
                  <li>Destinatarios y archivos adjuntos</li>
                  <li>Tiempo de respuesta y gestión de la bandeja</li>
                </ol>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
