/**
 * PLANTILLA MAESTRA · Localización al español del armazón de CourseCode
 * -----------------------------------------------------------------------------
 * El framework genera en inglés los textos de su interfaz (botones de
 * navegación, menú de accesibilidad, modales de salida y finalización,
 * contador de pantallas…). Como `framework/` no debe modificarse, este módulo
 * los traduce en el navegador con un MutationObserver.
 *
 * Se importa una sola vez desde course-config.js. En Node (linter, build) no
 * hace nada.
 */

const TEXTOS = new Map([
    // Armazón (framework/index.html)
    ['Loading...', 'Cargando...'],
    ['Skip to main content', 'Saltar al contenido principal'],
    ['Loading course content...', 'Cargando el contenido del curso...'],
    ['Previous', 'Anterior'],
    ['Next', 'Siguiente'],
    ['Exit Course', 'Salir del curso'],
    ['Dark Mode', 'Modo oscuro'],
    ['Font Size', 'Tamaño de letra'],
    ['High Contrast', 'Alto contraste'],
    ['Reduced Motion', 'Reducir animaciones'],
    ['Report Issue', 'Informar de un problema'],
    ['Use these buttons to navigate between course sections', 'Usa estos botones para moverte por las secciones del curso'],
    ['Resources', 'Recursos'],
    ['Settings', 'Configuración'],
    // Modales (framework/js/app/AppUI.js)
    ['Are you sure you want to exit the course?', '¿Seguro que quieres salir del curso?'],
    ['Your progress will be saved automatically.', 'Tu progreso se guardará automáticamente.'],
    ['You can resume exactly where you left off when you return.', 'Cuando vuelvas, podrás continuar en el mismo punto.'],
    ['Cancel', 'Cancelar'],
    ['Course Complete!', '¡Curso completado!'],
    ['Congratulations!', '¡Enhorabuena!'],
    ['You have successfully completed this course.', 'Has superado este curso.'],
    ['Your completion status and final score have been recorded in the Learning Management System.', 'Tu estado de finalización y tu nota final se han registrado en la plataforma de formación.'],
    ['When you click "Complete & Exit" below, this window will close and you will be returned to the LMS.', 'Al pulsar «Finalizar y salir», esta ventana se cerrará y volverás a la plataforma de formación.'],
    ['Your completion status and final score have been saved in this browser.', 'Tu estado de finalización y tu nota final se han guardado en este navegador.'],
    ['When you click "Complete & Exit" below, the session will finish. You can close the file or reopen it later.', 'Al pulsar «Finalizar y salir», la sesión terminará. Puedes cerrar el archivo o volver a abrirlo más tarde.'],
    ['Complete & Exit', 'Finalizar y salir'],
    ['Session Closed', 'Sesión cerrada'],
    ['Your progress has been saved in the LMS. It is now safe to close this window.', 'Tu progreso se ha guardado en la plataforma de formación. Ya puedes cerrar esta ventana.'],
    ['If this window does not close automatically, please close it manually and return to the LMS.', 'Si la ventana no se cierra sola, ciérrala manualmente y vuelve a la plataforma de formación.'],
    ['Your progress has been saved in this browser. It is now safe to close this file.', 'Tu progreso se ha guardado en este navegador. Ya puedes cerrar este archivo.'],
    ['Open the HTML file again to resume later.', 'Vuelve a abrir el archivo HTML para continuar más tarde.'],
    ['Restart Course', 'Reiniciar el curso'],
    ['Are you sure you want to restart the entire course?', '¿Seguro que quieres reiniciar todo el curso?'],
    ['This will permanently erase ALL of your progress, including assessment scores and engagement history. This action cannot be undone.', 'Se borrará definitivamente TODO tu progreso, incluidas las puntuaciones de las evaluaciones. Esta acción no se puede deshacer.'],
    // Notificaciones (framework/js/app/AppActions.js, NavigationActions.js)
    ['Saving your progress...', 'Guardando tu progreso...'],
    ['We were unable to finalize the session automatically. Please close this window manually.', 'No se ha podido cerrar la sesión automáticamente. Cierra esta ventana manualmente.'],
    ['This page could not be displayed. Please try again or contact support.', 'No se ha podido mostrar esta pantalla. Inténtalo de nuevo o contacta con soporte.']
]);

const ATRIBUTOS = new Map([
    ['SCORM Learning Module', 'Módulo de formación'],
    ['Toggle navigation menu', 'Mostrar u ocultar el menú del curso'],
    ['Course brand', 'Identidad del curso'],
    ['Course progress', 'Progreso del curso'],
    ['Accessibility options', 'Opciones de accesibilidad'],
    ['Settings', 'Configuración'],
    ['Toggle dark mode', 'Activar o desactivar el modo oscuro'],
    ['Increase font size', 'Aumentar el tamaño de letra'],
    ['Toggle high contrast', 'Activar o desactivar el alto contraste'],
    ['Toggle reduced motion', 'Activar o desactivar la reducción de animaciones'],
    ['Report an issue', 'Informar de un problema'],
    ['Exit course', 'Salir del curso'],
    ['Course navigation sidebar', 'Barra lateral de navegación del curso'],
    ['Course navigation menu', 'Menú de navegación del curso'],
    ['Course resources', 'Recursos del curso'],
    ['Loading', 'Cargando'],
    ['Navigation controls', 'Controles de navegación'],
    ['Audio narration player', 'Reproductor de la narración'],
    ['Close dialog', 'Cerrar el cuadro de diálogo'],
    ['Previous', 'Anterior'],
    ['Next', 'Siguiente'],
    ['Next (No next slide)', 'Siguiente (no hay más pantallas)']
]);

const PATRONES = [
    [/^Slide (\d+) of (\d+)$/, 'Pantalla $1 de $2'],
    [/^Next \((.+)\)$/, 'Siguiente ($1)'],
    [/^Previous \((.+)\)$/, 'Anterior ($1)'],
    [/^Slide Progress: (\d+)%$/, 'Progreso de la pantalla: $1 %']
];

const ATRIBUTOS_OBSERVADOS = ['aria-label', 'title', 'data-tooltip', 'placeholder'];

function traducir(texto, mapa) {
    const limpio = texto.trim();
    if (!limpio) return null;
    if (mapa.has(limpio)) return texto.replace(limpio, mapa.get(limpio));
    for (const [re, sustituto] of PATRONES) {
        if (re.test(limpio)) return texto.replace(limpio, limpio.replace(re, sustituto));
    }
    return null;
}

function enContenidoDeCurso(nodo) {
    // No se toca el contenido de las pantallas: ya está redactado en español.
    const el = nodo.nodeType === Node.ELEMENT_NODE ? nodo : nodo.parentElement;
    return Boolean(el?.closest?.('#slide-container'));
}

function traducirNodo(raiz) {
    if (!raiz) return;
    if (raiz.nodeType === Node.TEXT_NODE) {
        if (enContenidoDeCurso(raiz)) return;
        const t = traducir(raiz.nodeValue, TEXTOS);
        if (t !== null && t !== raiz.nodeValue) raiz.nodeValue = t;
        return;
    }
    if (raiz.nodeType !== Node.ELEMENT_NODE) return;
    if (enContenidoDeCurso(raiz)) return;
    traducirAtributos(raiz);
    const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n = walker.nextNode();
    while (n) {
        if (n.nodeType === Node.TEXT_NODE) {
            if (!enContenidoDeCurso(n)) {
                const t = traducir(n.nodeValue, TEXTOS);
                if (t !== null && t !== n.nodeValue) n.nodeValue = t;
            }
        } else {
            traducirAtributos(n);
        }
        n = walker.nextNode();
    }
}

function traducirAtributos(el) {
    for (const attr of ATRIBUTOS_OBSERVADOS) {
        const valor = el.getAttribute?.(attr);
        if (!valor) continue;
        const t = traducir(valor, ATRIBUTOS) ?? traducir(valor, TEXTOS);
        if (t !== null && t !== valor) el.setAttribute(attr, t);
    }
}

function iniciar() {
    if (window.__plantillaLocalizacion) return;
    window.__plantillaLocalizacion = true;
    document.documentElement.setAttribute('lang', 'es');
    traducirNodo(document.body);
    const observador = new MutationObserver(cambios => {
        for (const c of cambios) {
            if (c.type === 'childList') c.addedNodes.forEach(traducirNodo);
            else if (c.type === 'characterData') traducirNodo(c.target);
            else if (c.type === 'attributes') traducirAtributos(c.target);
        }
    });
    observador.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATRIBUTOS_OBSERVADOS
    });
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    if (document.body) iniciar();
    else document.addEventListener('DOMContentLoaded', iniciar, { once: true });
}
