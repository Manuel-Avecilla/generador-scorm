#!/usr/bin/env node
/**
 * Tras npm install: si no hay curso activo, apunta course/ a la plantilla
 * para que CourseCode y sus herramientas funcionen en un clon recién hecho.
 */
import fs from 'fs';
import { activar, ENLACE, PLANTILLA } from './lib/cursos.mjs';

let existe = true;
try { fs.lstatSync(ENLACE); } catch { existe = false; }
if (!existe) {
    try {
        activar(PLANTILLA);
        console.log('✔ Curso activo: plantilla (course → plantilla/course)');
    } catch (e) {
        console.warn(`⚠ No se ha podido crear el enlace course/: ${e.message}`);
        console.warn('  En Windows, activa el «Modo de desarrollador» y repite npm install.');
    }
}
