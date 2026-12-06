/**
 * PLANTILLA MAESTRA · Instrucciones para el alumno (común a todos los cursos)
 * Las cifras se calculan con la configuración real del curso.
 */
export const slide = {
    render(_root, _context) {
        const c = CourseCode.courseConfig.plantilla;
        const minimoLeccion = Math.ceil((c.preguntasLeccion * c.aprobado) / 100 - 1e-9);
        const minimoFinal = Math.ceil((c.preguntasFinal * c.aprobado) / 100 - 1e-9);
        const banco = c.lecciones[0]?.banco.length ?? c.bancoLeccion;
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Antes de empezar</span>
              <h1>Cómo realizar el curso</h1>
            </header>
            <div data-component="steps" data-style="connected">
              <div class="step">
                <div class="step-number">1</div>
                <div class="step-content">
                  <h2>Avanza por las pantallas</h2>
                  <p>Usa los botones de flecha <strong>Siguiente</strong> (›) y <strong>Anterior</strong> (‹) de la esquina inferior derecha. En la cabecera verás en qué pantalla estás y la barra de progreso.</p>
                </div>
              </div>
              <div class="step">
                <div class="step-number">2</div>
                <div class="step-content">
                  <h2>Usa el menú y el índice</h2>
                  <p>El botón de menú de la cabecera abre la lista de lecciones y pantallas. En la pantalla <strong>Índice y progreso</strong> puedes ver el estado de cada lección (Pendiente, En curso, No superado o Superado) e ir directamente a sus contenidos o a su evaluación.</p>
                </div>
              </div>
              <div class="step">
                <div class="step-number">3</div>
                <div class="step-content">
                  <h2>Estudia cada lección</h2>
                  <p>Cada lección empieza con una presentación y sus objetivos, desarrolla los contenidos y termina con un resumen para repasar.</p>
                </div>
              </div>
              <div class="step">
                <div class="step-number">4</div>
                <div class="step-content">
                  <h2>Supera la evaluación de cada lección</h2>
                  <p>Al final de cada lección hay una evaluación de <strong>${c.preguntasLeccion} preguntas</strong> elegidas al azar de un banco de ${banco}. Necesitas al menos <strong>${minimoLeccion} respuestas correctas (${c.aprobado} %)</strong>. Antes de entregar puedes revisar y cambiar tus respuestas.</p>
                </div>
              </div>
              <div class="step">
                <div class="step-number">5</div>
                <div class="step-content">
                  <h2>Realiza el examen final</h2>
                  <p>Cuando hayas superado todas las lecciones se desbloquea el examen final: <strong>${c.preguntasFinal} preguntas</strong> de todas las lecciones. Necesitas al menos <strong>${minimoFinal} respuestas correctas (${c.aprobado} %)</strong>.</p>
                </div>
              </div>
            </div>
            <aside class="callout callout--info" data-component="callout" data-icon="auto">
              <h2 class="callout__title">Si no superas una evaluación</h2>
              <div class="callout__body">
                <p>Verás qué preguntas has fallado, la respuesta correcta, una explicación y el apartado que conviene repasar. Puedes repetir la evaluación tantas veces como necesites; en cada intento se eligen otras preguntas.</p>
              </div>
            </aside>
            <aside class="callout callout--success" data-component="callout" data-icon="auto">
              <h2 class="callout__title">Resultados y progreso</h2>
              <div class="callout__body">
                <p>Consulta tus resultados en el <strong>Índice y progreso</strong> y en la pantalla <strong>Resultado del curso</strong>. Tu progreso se guarda automáticamente: si sales, podrás continuar donde lo dejaste. El curso queda superado cuando apruebas la evaluación de todas las lecciones y el examen final.</p>
              </div>
            </aside>
            ${c.textos.instrucciones ? `<p>${c.textos.instrucciones}</p>` : ''}
          </div>`;
        return el;
    }
};
