export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 2 · Apartado 4</span>
              <h1>Tiempo de respuesta y gestión de la bandeja</h1>
            </header>
            <section class="stack-sm">
              <h2>Plazo de respuesta</h2>
              <p>La guía establece un plazo máximo de respuesta de <strong>24 horas laborables</strong>. Si no es posible responder del todo en ese plazo, se envía un <strong>acuse de recibo</strong> indicando cuándo se dará la respuesta completa.</p>
            </section>
            <aside class="callout callout--info" data-component="callout" data-icon="clock">
              <h2 class="callout__title">La regla de los dos minutos</h2>
              <div class="callout__body">
                <p>Si un mensaje puede resolverse en <strong>menos de dos minutos</strong>, se resuelve en el momento; si no, se planifica.</p>
              </div>
            </aside>
            <section class="stack-sm">
              <h2>Ausencias</h2>
              <p>Durante las ausencias se activa la <strong>respuesta automática</strong>, indicando la <strong>fecha de regreso</strong> y una <strong>persona de contacto</strong>.</p>
            </section>
          </div>`;
        return el;
    }
};
