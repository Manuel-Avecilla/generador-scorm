/**
 * Qué archivos son «motor» (comunes, se copian de la plantilla) y cuáles son
 * propios de cada curso. Es la única lista que usan `npm run nuevo` y
 * `npm run actualizar-motor`: si el motor gana un archivo, añádelo aquí.
 */
import fs from 'fs';
import path from 'path';

/** Rutas relativas a course/. Las carpetas se copian enteras. */
export const RUTAS_MOTOR = [
    'motor',
    'components',
    'interactions',
    'icons.js',
    'theme.css',
    'course-config.js',
    'slides/portada.js',
    'slides/informacion-general.js',
    'slides/instrucciones.js',
    'slides/indice.js',
    'slides/examen-final.js',
    'slides/resultado-final.js',
    'slides/cierre.js'
];

/** Lo propio de cada curso (solo informativo, para la documentación y los avisos). */
export const RUTAS_CURSO = [
    'datos/curso.js',
    'datos/bancos/leccion-NN.js',
    'slides/lNN-*.js',
    'references/',
    'assets/images/portada.svg'
];

function listarArchivos(base, rel) {
    const abs = path.join(base, rel);
    if (!fs.existsSync(abs)) return [];
    if (fs.statSync(abs).isFile()) return [rel];
    return fs.readdirSync(abs).flatMap(n => listarArchivos(base, path.join(rel, n)));
}

/**
 * Copia el motor de `origen` (una carpeta course/) a `destino`.
 * Devuelve { nuevos, cambiados, eliminados } con rutas relativas a course/.
 * Con `simular` no escribe nada.
 */
export function copiarMotor(origen, destino, { simular = false } = {}) {
    const resultado = { nuevos: [], cambiados: [], eliminados: [] };
    for (const ruta of RUTAS_MOTOR) {
        const enOrigen = listarArchivos(origen, ruta);
        const enDestino = listarArchivos(destino, ruta);
        for (const rel of enOrigen) {
            const a = path.join(origen, rel);
            const b = path.join(destino, rel);
            const contenido = fs.readFileSync(a);
            if (!fs.existsSync(b)) resultado.nuevos.push(rel);
            else if (!contenido.equals(fs.readFileSync(b))) resultado.cambiados.push(rel);
            else continue;
            if (!simular) {
                fs.mkdirSync(path.dirname(b), { recursive: true });
                fs.writeFileSync(b, contenido);
            }
        }
        for (const rel of enDestino) {
            if (enOrigen.includes(rel)) continue;
            resultado.eliminados.push(rel);
            if (!simular) fs.rmSync(path.join(destino, rel));
        }
    }
    return resultado;
}
