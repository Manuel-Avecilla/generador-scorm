export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 3 · Apartado 4</span>
              <h1>Puesto de trabajo e incidentes</h1>
            </header>
            <section class="stack-sm">
              <h2>El puesto de trabajo</h2>
              <ul class="list-styled">
                <li>El equipo se <strong>bloquea siempre que te levantas</strong> del puesto (en Windows, con las teclas Windows + L).</li>
                <li>Política de <strong>mesa limpia</strong>: al terminar la jornada no quedan documentos confidenciales a la vista.</li>
                <li>Los documentos en papel con datos confidenciales se destruyen en las <strong>destructoras de documentos</strong>, nunca en la papelera normal.</li>
                <li>No se conectan <strong>memorias USB de origen desconocido</strong>.</li>
              </ul>
            </section>
            <section class="stack-sm">
              <h2>Notificación de incidentes</h2>
              <p>Cualquier incidente o sospecha de incidente se notifica al equipo de seguridad <strong>inmediatamente y como máximo en 1 hora</strong>. Por ejemplo:</p>
              <ul class="list-styled">
                <li>la pérdida de un portátil,</li>
                <li>un correo enviado por error con datos personales,</li>
                <li>un clic en un enlace sospechoso.</li>
              </ul>
            </section>
            <aside class="callout callout--info" data-component="callout" data-icon="bell">
              <h2 class="callout__title">Notificar a tiempo limita los daños</h2>
              <div class="callout__body">
                <p>Notificar a tiempo permite limitar los daños; <strong>ocultar un error lo agrava</strong>.</p>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
