export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 2</span>
              <h1>Resumen de la lección</h1>
              <p>Repasa las ideas clave antes de realizar la evaluación.</p>
            </header>
            <ul class="list-styled">
              <li>El <strong>correo</strong> se usa para lo que debe quedar registrado, para personas externas y para lo que no requiere respuesta inmediata. Las consultas rápidas van por <strong>mensajería interna</strong> y lo urgente o delicado, por <strong>llamada o reunión</strong>.</li>
              <li>El asunto tiene <strong>menos de 60 caracteres</strong> y puede empezar por <strong>[ACCIÓN]</strong>, <strong>[INFO]</strong> o <strong>[URGENTE]</strong>. Un mensaje trata <strong>un solo tema</strong>.</li>
              <li>Estructura: saludo, <strong>idea principal en las dos primeras líneas</strong>, detalles y cierre con acción, plazo y firma. Al pedir algo: qué, quién y para cuándo.</li>
              <li><strong>Para</strong>: quien actúa o responde. <strong>CC</strong>: quien solo debe estar informado. <strong>CCO</strong>: muchos destinatarios externos que no se conocen entre sí. «Responder a todos» solo si todos necesitan la respuesta.</li>
              <li>Adjuntos: mejor un <strong>enlace</strong> a la unidad compartida, como máximo <strong>10 MB</strong>; los datos confidenciales van con contraseña y la contraseña <strong>por otro canal</strong>.</li>
              <li>Respuesta en <strong>24 horas laborables</strong> o acuse de recibo; <strong>regla de los dos minutos</strong>; respuesta automática en las ausencias.</li>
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
