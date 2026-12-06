#!/usr/bin/env node
/**
 * PLANTILLA MAESTRA · Esqueleto de una lección nueva
 * -----------------------------------------------------------------------------
 * Crea las pantallas de una lección con la estructura obligatoria de la
 * plantilla (presentación, contenidos, resumen y evaluación) y un banco de
 * preguntas vacío. Los textos quedan marcados como «PENDIENTE DE REDACTAR»:
 * `npm run validar` dará error hasta que se sustituyan.
 *
 * Uso: npm run nueva-leccion -- 04 "Título de la lección" --contenidos 3
 *
 * La lección se añade sola a course/datos/curso.js (marcadores // @bancos y
 * // @lecciones). Después hay que completar su descripción y los títulos.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const id = args[0];
const titulo = args[1];
const nContenidos = Number(args[args.indexOf('--contenidos') + 1]) || 3;

if (!/^\d{2}$/.test(id || '') || !titulo) {
    console.error('Uso: npm run nueva-leccion -- <id de dos cifras> "<título>" [--contenidos N]');
    process.exit(1);
}

const numero = Number(id);
const dirSlides = path.join(raiz, 'course', 'slides');
const dirBancos = path.join(raiz, 'course', 'datos', 'bancos');
const P = 'PENDIENTE DE REDACTAR';

const envoltorio = (cuerpo) => `export const slide = {
    render(_root, _context) {
        const el = document.createElement('div');
        el.innerHTML = \`
          <div class="content-medium stack-lg">
${cuerpo}
          </div>\`;
        return el;
    }
};
`;

const archivos = {
    [`l${id}-presentacion.js`]: envoltorio(`            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección ${numero}</span>
              <h1>${titulo}</h1>
              <p class="lead">${P}: introducción breve que sitúa al alumno y explica qué va a aprender.</p>
            </header>
            <section class="stack-sm">
              <h2>Por qué es importante</h2>
              <p>${P}: importancia o utilidad del contenido según el documento de origen.</p>
            </section>
            <section class="stack-sm">
              <h2>Objetivos de la lección</h2>
              <p>Al terminar esta lección serás capaz de:</p>
              <ul class="list-styled">
                <li>${P}</li>
              </ul>
            </section>
            <aside class="callout callout--neutral" data-component="callout" data-icon="book-open">
              <h2 class="callout__title">Contenido de la lección</h2>
              <div class="callout__body">
                <ol class="list-numbered">
${Array.from({ length: nContenidos }, (_, i) => `                  <li>${P}: apartado ${i + 1}</li>`).join('\n')}
                </ol>
              </div>
            </aside>`),
    [`l${id}-resumen.js`]: envoltorio(`            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección ${numero}</span>
              <h1>Resumen de la lección</h1>
              <p>Repasa las ideas clave antes de realizar la evaluación.</p>
            </header>
            <ul class="list-styled">
              <li>${P}: ideas principales, conceptos que recordar y procedimientos o relaciones importantes.</li>
            </ul>
            <aside class="callout callout--success" data-component="callout" data-icon="clipboard-check">
              <h2 class="callout__title">Siguiente paso: evaluación</h2>
              <div class="callout__body">
                <p>A continuación responderás 10 preguntas sobre esta lección.</p>
              </div>
            </aside>`),
    [`l${id}-evaluacion.js`]: envoltorio(`            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección ${numero} · Evaluación</span>
              <h1>Evaluación de la lección</h1>
              <p>Comprueba lo que has aprendido sobre ${titulo.charAt(0).toLowerCase() + titulo.slice(1)}.</p>
            </header>
            <div data-component="evaluacion" data-leccion="${id}"></div>`)
};

for (let i = 1; i <= nContenidos; i++) {
    const nn = String(i).padStart(2, '0');
    archivos[`l${id}-contenido-${nn}.js`] = envoltorio(`            <header class="slide-header slide-header-left">
              <span class="eyebrow">Lección ${numero} · Apartado ${i}</span>
              <h1>${P}: título del apartado</h1>
            </header>
            <p>${P}: desarrollo del apartado, fiel al documento de origen.</p>`);
}

let creados = 0;
for (const [nombre, contenido] of Object.entries(archivos)) {
    const destino = path.join(dirSlides, nombre);
    if (fs.existsSync(destino)) { console.log(`  · ${nombre} ya existe: no se modifica`); continue; }
    fs.writeFileSync(destino, contenido);
    console.log(`  ✔ course/slides/${nombre}`);
    creados++;
}

const banco = path.join(dirBancos, `leccion-${id}.js`);
if (!fs.existsSync(banco)) {
    fs.mkdirSync(dirBancos, { recursive: true });
    fs.writeFileSync(banco, `/**
 * Banco de preguntas · Lección ${id} · ${titulo}
 * Fuente: course/references/converted/<documento>.md
 *
 * 20 preguntas. Formato de cada una:
 *   {
 *     id: 'l${id}-p01',
 *     enunciado: '¿...?',
 *     opciones: ['...', '...', '...', '...'],   // 4 opciones verosímiles
 *     correcta: 0,                              // índice de la única correcta
 *     explicacion: '...',                       // por qué es la correcta
 *     referencia: { apartado: '...', slideId: 'l${id}-contenido-01' }
 *   }
 */
export default [
];
`);
    console.log(`  ✔ course/datos/bancos/leccion-${id}.js (vacío)`);
    creados++;
}

const fragmentoLeccion = `        {
            id: '${id}',
            titulo: '${titulo.replace(/'/g, "\\'")}',
            descripcion: '${P}',
            contenidos: [
${Array.from({ length: nContenidos }, (_, i) => `                { id: 'l${id}-contenido-${String(i + 1).padStart(2, '0')}', titulo: '${P}' }`).join(',\n')}
            ],
            banco: banco${id}
        },
`;
const importBanco = `import banco${id} from './bancos/leccion-${id}.js';\n`;

// Inserta la lección en course/datos/curso.js usando los marcadores @bancos y @lecciones.
const archivoCurso = path.join(raiz, 'course', 'datos', 'curso.js');
let datos = fs.readFileSync(archivoCurso, 'utf8');
const mBancos = datos.match(/^\/\/ @bancos.*$/m);
const mLecciones = datos.match(/^[ \t]*\/\/ @lecciones.*$/m);
if (new RegExp(`id: '${id}'`).test(datos)) {
    console.log(`\n${creados} archivos creados. La lección ${id} ya figura en course/datos/curso.js: no se modifica.`);
} else if (mBancos && mLecciones) {
    datos = datos.replace(mBancos[0], importBanco + mBancos[0]);
    datos = datos.replace(mLecciones[0], fragmentoLeccion + mLecciones[0]);
    fs.writeFileSync(archivoCurso, datos);
    console.log(`  ✔ course/datos/curso.js: lección ${id} añadida (completa su descripción y los títulos de los contenidos)`);
    console.log(`\n${creados} archivos creados.`);
} else {
    console.log(`\n${creados} archivos creados. No se han encontrado los marcadores // @bancos y // @lecciones en course/datos/curso.js; añade a mano:\n`);
    console.log(importBanco);
    console.log(fragmentoLeccion);
}
