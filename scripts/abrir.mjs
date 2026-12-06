#!/usr/bin/env node
/**
 * Cambia el curso activo (a qué curso apunta course/).
 * Uso: npm run abrir -- <slug|plantilla>
 */
import { activar, cursoActivo, existeCurso, listarSlugs, salirConError } from './lib/cursos.mjs';

const slug = process.argv[2];
if (!slug) salirConError(`Uso: npm run abrir -- <slug>. Cursos: ${listarSlugs().join(', ')}`);
if (!existeCurso(slug)) salirConError(`No existe el curso «${slug}». Cursos: ${listarSlugs().join(', ')}`);

const anterior = cursoActivo();
if (anterior === slug) {
    console.log(`«${slug}» ya es el curso activo.`);
} else {
    try { activar(slug); } catch (e) { salirConError(e.message); }
    console.log(`✔ Curso activo: ${slug}${anterior ? ` (antes: ${anterior})` : ''}`);
    console.log('  Si la vista previa estaba en marcha, reiníciala: npx coursecode preview');
}
