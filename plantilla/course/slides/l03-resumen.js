export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 3</span>
              <h1>Resumen de la lección</h1>
              <p>Repasa las ideas clave antes de realizar la evaluación.</p>
            </header>
            <ul class="list-styled">
              <li>La seguridad protege la <strong>confidencialidad</strong> (solo personas autorizadas), la <strong>integridad</strong> (información exacta y sin cambios no autorizados) y la <strong>disponibilidad</strong> (accesible cuando se necesita). La mayoría de los incidentes se deben a <strong>errores humanos o engaños</strong>.</li>
              <li>Contraseñas de <strong>al menos 12 caracteres</strong>, distintas para cada servicio, sin datos personales, guardadas en el <strong>gestor corporativo</strong> y nunca compartidas, ni siquiera con soporte.</li>
              <li>La <strong>verificación en dos pasos</strong> es obligatoria en el correo y en el acceso remoto: sin el segundo factor no se puede entrar.</li>
              <li>Señales de <strong>phishing</strong>: urgencia o amenazas, remitente sospechoso, enlaces engañosos y peticiones inusuales. No hagas clic, usa <strong>«Notificar phishing»</strong> y elimina el mensaje.</li>
              <li>Bloquea el equipo al levantarte, aplica la <strong>mesa limpia</strong>, usa las destructoras y no conectes USB desconocidas.</li>
              <li>Notifica cualquier incidente <strong>inmediatamente y como máximo en 1 hora</strong>.</li>
            </ul>
            <aside class="callout callout--success" data-component="callout" data-icon="clipboard-check">
              <h2 class="callout__title">Siguiente paso: evaluación</h2>
              <div class="callout__body">
                <p>A continuación responderás 10 preguntas sobre esta lección.</p>
              </div>
            </aside>
          </div>`;
        return el;
    }
};
