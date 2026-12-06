export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 3 · Apartado 2</span>
              <h1>Contraseñas y verificación en dos pasos</h1>
            </header>
            <section class="stack-sm">
              <h2>Una contraseña segura</h2>
              <ul class="list-styled">
                <li>Tiene <strong>al menos 12 caracteres</strong>.</li>
                <li>Combina mayúsculas, minúsculas, números y símbolos, o bien es una <strong>frase de contraseña</strong> de varias palabras.</li>
                <li>Es <strong>diferente para cada servicio</strong>: nunca se reutiliza.</li>
                <li>No contiene datos personales fáciles de averiguar, como fechas de nacimiento o nombres.</li>
              </ul>
              <p>Para recordar muchas contraseñas distintas se utiliza el <strong>gestor de contraseñas corporativo</strong>.</p>
            </section>
            <aside class="callout callout--danger" data-component="callout" data-icon="auto">
              <h2 class="callout__title">Nunca se comparten</h2>
              <div class="callout__body">
                <p>Las contraseñas <strong>no se apuntan en papel ni se comparten</strong>, ni siquiera con el departamento de soporte, que <strong>nunca las solicitará</strong>.</p>
              </div>
            </aside>
            <section class="stack-sm">
              <h2>Verificación en dos pasos</h2>
              <p>Añade a la contraseña un <strong>segundo factor</strong>, normalmente un código temporal generado en el teléfono móvil. Es <strong>obligatoria en el correo electrónico y en el acceso remoto</strong>.</p>
              <p>Aunque alguien obtenga la contraseña, <strong>no puede acceder a la cuenta sin el segundo factor</strong>.</p>
            </section>
          </div>`;
        return el;
    }
};
