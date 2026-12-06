/**
 * DATOS DEL CURSO
 * -----------------------------------------------------------------------------
 * Este es el único archivo de configuración que cambia de un curso a otro
 * (además de las pantallas de cada lección y sus bancos de preguntas).
 * La estructura, la navegación, las evaluaciones y el examen final se generan
 * automáticamente a partir de estos datos (course/motor/estructura.js).
 *
 * Reglas:
 *  - Una lección por documento de origen, en el orden de los documentos.
 *  - `id` de lección con dos cifras: '01', '02'…
 *  - Pantallas de la lección: l<id>-presentacion, l<id>-contenido-XX (las que
 *    se indiquen en `contenidos`), l<id>-resumen y l<id>-evaluacion.
 *  - `banco`: 20 preguntas (course/datos/bancos/leccion-<id>.js).
 *  - `aprobado`: porcentaje mínimo de aciertos (60 por defecto).
 *  - `autor`, `organizacion` y `textos` se copian de CONFIGURACION.md al crear
 *    el curso (npm run nuevo); los textos vacíos no se muestran.
 */
import banco01 from './bancos/leccion-01.js';
import banco02 from './bancos/leccion-02.js';
import banco03 from './bancos/leccion-03.js';
// @bancos: npm run nueva-leccion añade aquí los imports de los bancos

export const curso = {
    titulo: 'Buenas prácticas digitales en la oficina',
    subtitulo: 'Organización de archivos, correo electrónico y seguridad de la información',
    descripcion: 'Curso de demostración de la plantilla. Recoge las normas internas sobre cómo organizar los archivos del equipo, cómo redactar y gestionar el correo electrónico profesional y cómo proteger la información en el trabajo diario.',
    version: '1.0.0',
    identificador: 'urn:plantilla-scorm:demo-buenas-practicas-digitales',
    aprobado: 60,
    formato: 'scorm1.2',
    autor: 'Equipo de formación',
    organizacion: 'Plantilla de demostración',
    textos: {
        contacto: '',
        instrucciones: '',
        cierre: ''
    },
    objetivoGeneral: 'Aplicar en el trabajo diario las normas internas de organización de archivos, uso del correo electrónico y seguridad de la información.',
    objetivos: [
        'Organizar y nombrar los archivos de trabajo según la estructura y el patrón de nombres de la guía.',
        'Mantener una única versión vigente de cada documento y guardarlo en la ubicación correcta.',
        'Redactar correos profesionales claros, con el asunto, la estructura y los destinatarios adecuados.',
        'Reconocer las principales amenazas a la seguridad de la información y aplicar las medidas de protección del puesto de trabajo.'
    ],
    destinatarios: '',
    imagenPortadaAlt: 'Ilustración de una ventana de documento con líneas de texto y una marca de verificación.',
    lecciones: [
        {
            id: '01',
            titulo: 'Organización de archivos y carpetas',
            descripcion: 'Estructura de carpetas, nombres de archivo, control de versiones, almacenamiento y mantenimiento.',
            contenidos: [
                { id: 'l01-contenido-01', titulo: 'Por qué organizar los archivos' },
                { id: 'l01-contenido-02', titulo: 'Estructura de carpetas' },
                { id: 'l01-contenido-03', titulo: 'Nombres de archivo' },
                { id: 'l01-contenido-04', titulo: 'Versiones, almacenamiento y mantenimiento' }
            ],
            banco: banco01
        },
        {
            id: '02',
            titulo: 'Correo electrónico profesional',
            descripcion: 'Cuándo usar el correo, asunto y estructura del mensaje, destinatarios, adjuntos y gestión de la bandeja.',
            contenidos: [
                { id: 'l02-contenido-01', titulo: 'Cuándo usar el correo electrónico' },
                { id: 'l02-contenido-02', titulo: 'Asunto y estructura del mensaje' },
                { id: 'l02-contenido-03', titulo: 'Destinatarios y archivos adjuntos' },
                { id: 'l02-contenido-04', titulo: 'Tiempo de respuesta y gestión de la bandeja' }
            ],
            banco: banco02
        },
        {
            id: '03',
            titulo: 'Seguridad básica de la información',
            descripcion: 'Principios de seguridad, contraseñas, verificación en dos pasos, phishing, puesto de trabajo e incidentes.',
            contenidos: [
                { id: 'l03-contenido-01', titulo: 'Principios de la seguridad de la información' },
                { id: 'l03-contenido-02', titulo: 'Contraseñas y verificación en dos pasos' },
                { id: 'l03-contenido-03', titulo: 'Correos fraudulentos (phishing)' },
                { id: 'l03-contenido-04', titulo: 'Puesto de trabajo e incidentes' }
            ],
            banco: banco03
        },
        // @lecciones: npm run nueva-leccion añade aquí las lecciones nuevas
    ]
};
