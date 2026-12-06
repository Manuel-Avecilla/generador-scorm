#!/usr/bin/env node
/**
 * Trae a un curso las mejoras del motor de la plantilla.
 *
 * Uso: npm run actualizar-motor -- <slug> [--simular]
 *
 * Solo toca los archivos de motor (scripts/lib/motor.mjs); nunca los datos,
 * las lecciones, los bancos ni las referencias del curso. Después ejecuta
 * npm run validar y npm run probar con el curso activo.
 */
import path from 'path';
import { dirCurso, DIR_PLANTILLA, existeCurso, infoCurso, PLANTILLA, salirConError } from './lib/cursos.mjs';
import { copiarMotor } from './lib/motor.mjs';

const args = process.argv.slice(2);
const slug = args.find(a => !a.startsWith('--'));
const simular = args.includes('--simular');
if (!slug) salirConError('Uso: npm run actualizar-motor -- <slug> [--simular]');
if (slug === PLANTILLA) salirConError('La plantilla es el origen del motor: no se actualiza a sí misma.');
if (!existeCurso(slug)) salirConError(`No existe el curso «${slug}».`);

const antes = (await infoCurso(slug)).versionMotor;
const nueva = (await infoCurso(PLANTILLA)).versionMotor;
const r = copiarMotor(path.join(DIR_PLANTILLA, 'course'), path.join(dirCurso(slug), 'course'), { simular });

const total = r.nuevos.length + r.cambiados.length + r.eliminados.length;
console.log(`Motor de «${slug}»: ${antes} → ${nueva}${simular ? ' (simulación, no se ha escrito nada)' : ''}`);
if (!total) console.log('  Sin cambios: el curso ya tiene el motor de la plantilla.');
for (const f of r.nuevos) console.log(`  + ${f}`);
for (const f of r.cambiados) console.log(`  ~ ${f}`);
for (const f of r.eliminados) console.log(`  - ${f}`);
if (total && !simular) console.log(`\nAbre el curso (npm run abrir -- ${slug}) y ejecuta npm run validar y npm run probar.`);
