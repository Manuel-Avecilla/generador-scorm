#!/usr/bin/env node
/**
 * Crea un curso nuevo a partir de la plantilla y lo deja como curso activo.
 *
 * Uso: npm run nuevo -- <slug> "Título del curso" [--aprobado 70]
 *
 *  - Copia el motor de plantilla/course (sin las lecciones de ejemplo).
 *  - Crea course/datos/curso.js con los valores de CONFIGURACION.md.
 *  - Crea cursos/<slug>/CURSO.md (ficha del curso).
 *  - Apunta course/ al curso nuevo.
 */
import fs from 'fs';
import path from 'path';
import { activar, dirCurso, DIR_PLANTILLA, existeCurso, hoy, opcion, PLANTILLA, salirConError, SLUG_VALIDO } from './lib/cursos.mjs';
import { copiarMotor } from './lib/motor.mjs';
import { leerConfiguracion } from './lib/configuracion.mjs';

const args = process.argv.slice(2);
const [slug, titulo] = args;
if (!slug || !titulo) salirConError('Uso: npm run nuevo -- <slug> "Título del curso" [--aprobado N]');
if (!SLUG_VALIDO.test(slug) || slug === PLANTILLA) salirConError(`Slug no válido: «${slug}». Usa minúsculas, cifras y guiones (p. ej. prevencion-riesgos).`);
if (existeCurso(slug) || fs.existsSync(dirCurso(slug))) salirConError(`Ya existe cursos/${slug}.`);

const cfg = leerConfiguracion();
const aprobado = opcion(args, 'aprobado') !== undefined ? Number(opcion(args, 'aprobado')) : cfg.aprobado;
if (!Number.isInteger(aprobado) || aprobado < 1 || aprobado > 100) salirConError('El aprobado debe ser un número entero entre 1 y 100.');

const origen = path.join(DIR_PLANTILLA, 'course');
const raizCurso = dirCurso(slug);
const destino = path.join(raizCurso, 'course');

const js = (s) => `'${String(s ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const PENDIENTE = 'PENDIENTE DE REDACTAR';

// 1. Motor
fs.mkdirSync(destino, { recursive: true });
copiarMotor(origen, destino);

// 2. Carpetas y archivos propios del curso
for (const d of ['datos/bancos', 'references', 'assets/images']) fs.mkdirSync(path.join(destino, d), { recursive: true });
fs.writeFileSync(path.join(destino, 'references', '.gitkeep'), '');
fs.copyFileSync(path.join(origen, 'assets', 'images', 'portada.svg'), path.join(destino, 'assets', 'images', 'portada.svg'));

fs.writeFileSync(path.join(destino, 'datos', 'curso.js'), `/**
 * DATOS DEL CURSO · ${titulo}
 * -----------------------------------------------------------------------------
 * Único archivo de configuración propio del curso (además de las pantallas
 * l<id>-* y los bancos de preguntas). La estructura, la navegación, las
 * evaluaciones y el examen final se generan a partir de estos datos
 * (course/motor/estructura.js). Formato de referencia: plantilla/course/datos/curso.js.
 *
 *  - Una lección por documento de origen, en el orden de los documentos.
 *  - Las lecciones se añaden con: npm run nueva-leccion -- NN "Título" --contenidos K
 *  - autor, organizacion, aprobado, formato y textos vienen de CONFIGURACION.md
 *    (copiados el ${hoy()}); aquí pueden ajustarse solo para este curso.
 */
// @bancos: npm run nueva-leccion añade aquí los imports de los bancos

export const curso = {
    titulo: ${js(titulo)},
    subtitulo: '',
    descripcion: ${js(`${PENDIENTE}: descripción del curso en dos o tres frases.`)},
    version: ${js(cfg.versionInicial)},
    identificador: ${js(`urn:cursos-scorm:${slug}`)},
    aprobado: ${aprobado},
    formato: ${js(cfg.formato)},
    autor: ${js(cfg.autor)},
    organizacion: ${js(cfg.organizacion)},
    textos: {
        contacto: ${js(cfg.textos.contacto)},
        instrucciones: ${js(cfg.textos.instrucciones)},
        cierre: ${js(cfg.textos.cierre)}
    },
    objetivoGeneral: ${js(`${PENDIENTE}: objetivo general del curso.`)},
    objetivos: [
        ${js(`${PENDIENTE}: objetivo de aprendizaje.`)}
    ],
    destinatarios: '',
    imagenPortadaAlt: 'Ilustración de una ventana de documento con líneas de texto y una marca de verificación.',
    lecciones: [
        // @lecciones: npm run nueva-leccion añade aquí las lecciones nuevas
    ]
};
`);

// 3. Ficha del curso
fs.writeFileSync(path.join(raizCurso, 'CURSO.md'), `# ${titulo}

| Campo | Valor |
|---|---|
| Slug | \`${slug}\` |
| Creado | ${hoy()} |
| Aprobado | ${aprobado} % |
| Formato | ${cfg.formato} |
| Estado | Borrador |

Ficha del curso para Claude y para la persona autora. Mantenla al día: es el
contexto que se lee antes de modificar el curso en otra sesión.

## Documentos fuente

<!-- Un documento = una lección, en este orden. Originales en course/references/. -->

| Lección | Documento |
|---|---|

## Decisiones y aclaraciones

<!-- Contradicciones resueltas, contenido descartado, peticiones del usuario… -->

## Historial de versiones

- ${cfg.versionInicial} · ${hoy()} · Creación del curso.

## Exportaciones

<!-- npm run paquete añade aquí cada ZIP generado. -->
`);

// 4. Activar
activar(slug);

console.log(`✔ Curso creado en cursos/${slug}/ y activado (course → cursos/${slug}/course).`);
console.log(`  Aprobado: ${aprobado} % · Formato: ${cfg.formato} · Autor: ${cfg.autor || '(vacío)'}`);
console.log('\nSiguientes pasos:');
console.log('  1. Reinicia la vista previa si estaba en marcha (npx coursecode preview).');
console.log('  2. Copia los documentos a course/references/ (01-…, 02-…) y ejecuta npx coursecode convert.');
console.log('  3. Crea cada lección: npm run nueva-leccion -- 01 "Título" --contenidos 4');
