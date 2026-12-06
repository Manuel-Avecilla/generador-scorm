/**
 * PLANTILLA MAESTRA · Constructor de la estructura del curso
 * -----------------------------------------------------------------------------
 * Convierte los datos de un curso (course/datos/curso.js) en la estructura,
 * los objetivos y los parámetros que CourseCode necesita. Todos los cursos
 * generados con la plantilla comparten así la misma organización:
 *
 *   portada → informacion-general → instrucciones → indice
 *   → Lección NN: lNN-presentacion → lNN-contenido-XX… → lNN-resumen → lNN-evaluacion
 *   → examen-final (bloqueado hasta superar todas las lecciones)
 *   → resultado-final → cierre (bloqueado hasta superar el curso)
 *
 * No edites este archivo para crear un curso: edita course/datos/curso.js.
 * Este módulo se ejecuta tanto en el navegador como en Node (linter y build),
 * por lo que no puede usar `window`, `document` ni `CourseCode`.
 */

import { VERSION_MOTOR } from './version.js';

export { VERSION_MOTOR };

export const PARAMETROS_FIJOS = Object.freeze({
    bancoLeccion: 20,      // preguntas por banco de lección
    preguntasLeccion: 10,  // preguntas por evaluación de lección
    preguntasFinal: 20,    // preguntas del examen final
    opciones: 4            // opciones por pregunta
});

const sinGating = { required: false };

function pantalla(id, title, extra = {}) {
    return { type: 'slide', id, component: `@slides/${id}.js`, title, engagement: sinGating, ...extra };
}

export function idsLeccion(id) {
    return {
        presentacion: `l${id}-presentacion`,
        resumen: `l${id}-resumen`,
        evaluacion: `l${id}-evaluacion`
    };
}

/**
 * @param {object} curso - Datos del curso (ver course/datos/curso.js)
 * @returns {{ metadata: object, structure: object[], objectives: object[], plantilla: object }}
 */
export function construirCurso(curso) {
    const aprobado = Number.isFinite(curso.aprobado) ? curso.aprobado : 60;

    const lecciones = curso.lecciones.map((lec, i) => {
        const ids = idsLeccion(lec.id);
        return {
            id: lec.id,
            numero: i + 1,
            titulo: lec.titulo,
            descripcion: lec.descripcion || '',
            presentacion: ids.presentacion,
            contenidos: lec.contenidos.map(c => c.id),
            titulosContenidos: lec.contenidos.map(c => c.titulo),
            resumen: ids.resumen,
            evaluacion: ids.evaluacion,
            banco: lec.banco
        };
    });

    const structure = [
        pantalla('portada', 'Portada'),
        pantalla('informacion-general', 'Información general'),
        pantalla('instrucciones', 'Instrucciones'),
        pantalla('indice', 'Índice y progreso'),
        ...lecciones.map(lec => ({
            type: 'section',
            id: `leccion-${lec.id}`,
            title: `Lección ${lec.numero}. ${lec.titulo}`,
            menu: { label: `Lección ${lec.numero}. ${lec.titulo}`, defaultExpanded: false },
            children: [
                pantalla(lec.presentacion, 'Presentación de la lección'),
                ...lec.contenidos.map((id, j) => pantalla(id, lec.titulosContenidos[j])),
                pantalla(lec.resumen, 'Resumen de la lección'),
                pantalla(lec.evaluacion, 'Evaluación de la lección')
            ]
        })),
        pantalla('examen-final', 'Examen final', {
            navigation: {
                gating: {
                    mode: 'all',
                    message: 'Supera las evaluaciones de todas las lecciones para acceder al examen final.',
                    conditions: [{ type: 'stateFlag', key: 'plantillaFinalDesbloqueado', equals: true }]
                }
            }
        }),
        pantalla('resultado-final', 'Resultado del curso'),
        // La última pantalla solo es accesible con el curso superado: así el
        // framework nunca da el curso por terminado antes de tiempo.
        pantalla('cierre', 'Cierre del curso', {
            navigation: {
                gating: {
                    mode: 'all',
                    message: 'El cierre estará disponible cuando hayas superado todas las evaluaciones y el examen final.',
                    conditions: [{ type: 'stateFlag', key: 'plantillaCursoSuperado', equals: true }]
                }
            }
        })
    ];

    const objectives = [
        ...lecciones.map(lec => ({
            id: `obj-leccion-${lec.id}`,
            description: `Superar la evaluación de la lección ${lec.numero}`,
            initialCompletion: 'incomplete',
            initialSuccess: 'unknown'
        })),
        {
            id: 'obj-examen-final',
            description: 'Superar el examen final',
            initialCompletion: 'incomplete',
            initialSuccess: 'unknown'
        }
    ];

    const plantilla = {
        ...PARAMETROS_FIJOS,
        titulo: curso.titulo,
        subtitulo: curso.subtitulo || '',
        descripcion: curso.descripcion,
        objetivoGeneral: curso.objetivoGeneral || '',
        objetivos: curso.objetivos || [],
        destinatarios: curso.destinatarios || '',
        imagenPortada: curso.imagenPortada || '',
        imagenPortadaAlt: curso.imagenPortadaAlt || '',
        autor: curso.autor || '',
        organizacion: curso.organizacion || '',
        textos: {
            contacto: curso.textos?.contacto || '',
            instrucciones: curso.textos?.instrucciones || '',
            cierre: curso.textos?.cierre || ''
        },
        versionMotor: VERSION_MOTOR,
        aprobado,
        lecciones
    };

    return {
        metadata: {
            title: curso.titulo,
            description: curso.descripcion,
            version: curso.version || '1.0.0',
            language: 'es',
            ...(curso.autor || curso.organizacion ? { author: [curso.autor, curso.organizacion].filter(Boolean).join(' · ') } : {}),
            ...(curso.identificador ? { identifier: curso.identificador } : {})
        },
        structure,
        objectives,
        plantilla
    };
}
