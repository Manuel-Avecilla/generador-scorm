export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 3 · Apartado 3</span>
              <h1>Correos fraudulentos (phishing)</h1>
            </header>
            <p>El <em>phishing</em> es un engaño que intenta conseguir que la persona <strong>revele datos</strong>, <strong>abra un archivo malicioso</strong> o <strong>haga un pago</strong>.</p>
            <section class="stack-sm">
              <h2>Señales de alerta</h2>
              <div class="cols-2 gap-4">
                <div class="card"><div class="card-body stack-sm"><h3>Urgencia o amenazas</h3><p>Por ejemplo: «su cuenta se bloqueará hoy».</p></div></div>
                <div class="card"><div class="card-body stack-sm"><h3>Remitente sospechoso</h3><p>La dirección no coincide con la organización que dice ser.</p></div></div>
                <div class="card"><div class="card-body stack-sm"><h3>Enlaces engañosos</h3><p>Al pasar el ratón por encima, la dirección real es distinta de la que aparenta.</p></div></div>
                <div class="card"><div class="card-body stack-sm"><h3>Peticiones inusuales</h3><p>Cambiar un número de cuenta bancaria o comprar tarjetas regalo.</p></div></div>
              </div>
            </section>
            <aside class="callout callout--warning" data-component="callout" data-icon="auto">
              <h2 class="callout__title">Qué hacer ante un correo sospechoso</h2>
              <div class="callout__body">
                <ol class="list-numbered">
                  <li><strong>No</strong> hagas clic en los enlaces ni abras los adjuntos.</li>
                  <li>Informa al equipo de seguridad con el botón <strong>«Notificar phishing»</strong> del gestor de correo.</li>
                  <li>Después, <strong>elimina</strong> el mensaje.</li>
                </ol>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
