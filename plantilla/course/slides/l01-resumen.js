export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = `
          <div class="content-medium stack-lg">
            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección 1</span>
              <h1>Resumen de la lección</h1>
              <p>Repasa las ideas clave antes de realizar la evaluación.</p>
            </header>
            <ul class="list-styled">
              <li>Todo documento de trabajo debe poder localizarse en <strong>menos de un minuto</strong>. Los problemas que se quieren evitar son los <strong>duplicados</strong>, las <strong>versiones confusas</strong> y la <strong>información aislada</strong>.</li>
              <li>Las carpetas se organizan <strong>por proyecto o área</strong>, con las subcarpetas <code>01_Documentacion</code>, <code>02_Trabajo</code>, <code>03_Entregado</code> y <code>04_Archivo</code>, y sin superar <strong>cuatro niveles</strong>.</li>
              <li>Patrón de nombres: <code>AAAAMMDD_Proyecto_Descripcion_vNN</code>. Fecha al principio, versión con v y dos cifras, sin espacios, tildes, ñ ni caracteres especiales, y descripción de dos o tres palabras.</li>
              <li>Cada cambio importante genera una <strong>nueva versión</strong>; solo hay <strong>una versión vigente</strong> en <code>02_Trabajo</code> y la edición conjunta se hace sobre el archivo compartido en la nube.</li>
              <li>Los documentos se guardan en la <strong>unidad compartida</strong> (copia de seguridad cada noche). La información crítica sigue la <strong>regla 3-2-1</strong>.</li>
              <li>Revisión de carpetas el <strong>último viernes de cada mes</strong>, en no más de 15 minutos.</li>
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
