export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 2 · Apartado 2</span>
              <h1>Asunto y estructura del mensaje</h1>
            </header>
            <section class="stack-sm">
              <h2>El asunto</h2>
              <p>El asunto resume el contenido en <strong>menos de 60 caracteres</strong> y permite entender de qué trata el mensaje sin abrirlo. Cuando el mensaje requiere una acción, empieza con una etiqueta entre corchetes:</p>
              <div class="cols-3 gap-4">
                <div class="card"><div class="card-body stack-sm"><h3>[ACCIÓN]</h3><p>El destinatario debe hacer algo.</p></div></div>
                <div class="card"><div class="card-body stack-sm"><h3>[INFO]</h3><p>Mensaje solo informativo; no requiere respuesta.</p></div></div>
                <div class="card"><div class="card-body stack-sm"><h3>[URGENTE]</h3><p>Requiere atención en el mismo día. Se reserva para casos realmente urgentes.</p></div></div>
              </div>
              <p>Un mensaje trata <strong>un solo tema</strong>. Si hay dos asuntos distintos, se envían dos mensajes.</p>
            </section>
            <section class="stack-sm">
              <h2>Las cuatro partes del mensaje</h2>
              <div data-component="steps" data-style="compact">
                <div class="step"><div class="step-number">1</div><div class="step-content"><h3>Saludo</h3><p>Adaptado al destinatario.</p></div></div>
                <div class="step"><div class="step-number">2</div><div class="step-content"><h3>Idea principal</h3><p>En las <strong>dos primeras líneas</strong>: qué se pide o qué se comunica.</p></div></div>
                <div class="step"><div class="step-number">3</div><div class="step-content"><h3>Detalles</h3><p>Los necesarios, en párrafos cortos o en lista.</p></div></div>
                <div class="step"><div class="step-number">4</div><div class="step-content"><h3>Cierre</h3><p>Acción esperada, plazo y firma.</p></div></div>
              </div>
            </section>
            <aside class="callout callout--info" data-component="callout" data-icon="auto">
              <h2 class="callout__title">Cuando pides algo</h2>
              <div class="callout__body">
                <p>Indica siempre <strong>qué se necesita</strong>, <strong>quién debe hacerlo</strong> y <strong>para cuándo</strong>.</p>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
