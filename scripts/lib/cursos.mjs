/**
 * Rutas del repositorio y gestión del «curso activo».
 *
 * CourseCode solo trabaja con la carpeta course/ de la raíz. En este
 * repositorio course/ es un enlace simbólico al curso en el que se trabaja:
 *   course → plantilla/course        (curso de plantilla)
 *   course → cursos/<slug>/course    (cualquier curso real)
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const ENLACE = path.join(RAIZ, 'course');
export const DIR_PLANTILLA = path.join(RAIZ, 'plantilla');
export const DIR_CURSOS = path.join(RAIZ, 'cursos');
export const DIR_EXPORTACIONES = path.join(RAIZ, 'exportaciones');
export const PLANTILLA = 'plantilla';

export const SLUG_VALIDO = /^[a-z0-9][a-z0-9-]{1,60}$/;

/** Carpeta raíz de un curso (la que contiene CURSO.md y course/). */
export function dirCurso(slug) {
    return slug === PLANTILLA ? DIR_PLANTILLA : path.join(DIR_CURSOS, slug);
}

export function existeCurso(slug) {
    return fs.existsSync(path.join(dirCurso(slug), 'course', 'datos', 'curso.js'));
}

/** Slug del curso activo, o null si course/ no es un enlace válido. */
export function cursoActivo() {
    let st;
    try { st = fs.lstatSync(ENLACE); } catch { return null; }
    if (!st.isSymbolicLink()) return null;
    const destino = fs.realpathSync(ENLACE);
    if (destino === fs.realpathSync(path.join(DIR_PLANTILLA, 'course'))) return PLANTILLA;
    const rel = path.relative(fs.realpathSync(DIR_CURSOS), destino).split(path.sep);
    return rel.length === 2 && rel[1] === 'course' ? rel[0] : null;
}

/** Apunta course/ al curso indicado. Nunca borra una carpeta real. */
export function activar(slug) {
    if (!existeCurso(slug)) throw new Error(`No existe el curso «${slug}».`);
    let st = null;
    try { st = fs.lstatSync(ENLACE); } catch { /* no existe */ }
    if (st && !st.isSymbolicLink()) {
        throw new Error('course/ es una carpeta real, no un enlace. Muévela a cursos/<slug>/course antes de continuar.');
    }
    if (st) fs.unlinkSync(ENLACE);
    const destino = path.relative(RAIZ, path.join(dirCurso(slug), 'course'));
    fs.symlinkSync(destino, ENLACE, 'dir');
}

export function listarSlugs() {
    const reales = fs.existsSync(DIR_CURSOS)
        ? fs.readdirSync(DIR_CURSOS).filter(n => existeCurso(n)).sort()
        : [];
    return [PLANTILLA, ...reales];
}

/** Datos básicos de un curso, leídos de sus propios archivos. */
export async function infoCurso(slug) {
    const base = path.join(dirCurso(slug), 'course');
    const v = `?t=${Date.now()}`;
    const { curso } = await import(pathToFileURL(path.join(base, 'datos', 'curso.js')).href + v);
    let versionMotor = '¿?';
    const archivoVersion = path.join(base, 'motor', 'version.js');
    if (fs.existsSync(archivoVersion)) {
        ({ VERSION_MOTOR: versionMotor } = await import(pathToFileURL(archivoVersion).href + v));
    }
    const dirZip = path.join(DIR_EXPORTACIONES, slug);
    const zips = fs.existsSync(dirZip) ? fs.readdirSync(dirZip).filter(f => f.endsWith('.zip')).sort() : [];
    return { slug, curso, versionMotor, zips };
}

/** Fecha local AAAA-MM-DD. */
export function hoy() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Lee el argumento de una opción tipo --nombre valor. */
export function opcion(args, nombre) {
    const i = args.indexOf(`--${nombre}`);
    return i >= 0 ? args[i + 1] : undefined;
}

export function salirConError(mensaje) {
    console.error(`✖ ${mensaje}`);
    process.exit(1);
}
