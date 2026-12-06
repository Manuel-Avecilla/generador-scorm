/**
 * course-config.js · Configuración de CourseCode generada por la PLANTILLA MAESTRA
 * -----------------------------------------------------------------------------
 * No edites la estructura a mano: se construye a partir de course/datos/curso.js
 * mediante course/motor/estructura.js. Aquí solo se ajustan opciones
 * generales del reproductor (formato, navegación, diseño).
 */
import './motor/localizacion-es.js';
import './motor/arranque.js';
import { construirCurso } from './motor/estructura.js';
import { curso } from './datos/curso.js';

const generado = construirCurso(curso);

export const courseConfig = {
    metadata: generado.metadata,
    format: curso.formato || 'scorm1.2',
    layout: 'article',
    branding: {
        courseTitle: curso.titulo
    },
    plantilla: generado.plantilla,
    structure: generado.structure,
    objectives: generado.objectives,
    scoring: null,
    navigation: {
        sidebar: { enabled: true, showProgress: true },
        header: { enabled: true },
        footer: { showButtons: true },
        breadcrumbs: { enabled: false }
    },
    completion: {
        promptForComments: false,
        promptForRating: false
    },
    slideDefaults: {
        contentWidth: 'medium'
    },
    environment: {
        lmsCompatibilityMode: 'auto',
        disableBeforeUnloadGuard: true,
        development: {
            disableGating: false,
            showSlideIndicator: true
        },
        automation: { enabled: true, disableBeforeUnloadGuard: true, exposeCorrectAnswers: true }
    }
};
