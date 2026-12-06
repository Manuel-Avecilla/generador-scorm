#!/usr/bin/env node
/**
 * Lista los cursos del repositorio y marca el activo.
 * Uso: npm run cursos
 */
import { cursoActivo, infoCurso, listarSlugs } from './lib/cursos.mjs';

const activo = cursoActivo();
const filas = [];
for (const slug of listarSlugs()) {
    try {
        const { curso, versionMotor, zips } = await infoCurso(slug);
        filas.push({
            ' ': slug === activo ? '▶' : '',
            curso: slug,
            titulo: curso.titulo,
            version: curso.version,
            motor: versionMotor,
            lecciones: curso.lecciones.length,
            estado: zips.length ? `exportado (${zips.length} ZIP)` : 'borrador'
        });
    } catch (e) {
        filas.push({ ' ': slug === activo ? '▶' : '', curso: slug, titulo: `✖ error al leer: ${e.message}` });
    }
}
console.table(filas);
console.log(activo
    ? `Curso activo: ${activo} (course → ${activo === 'plantilla' ? 'plantilla' : `cursos/${activo}`}/course)`
    : '⚠ No hay curso activo: course/ no es un enlace. Ejecuta npm run abrir -- plantilla');
