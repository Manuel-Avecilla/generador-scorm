/**
 * Lee los valores por defecto de CONFIGURACION.md (bloque YAML entre las dos
 * primeras líneas «---»). Admite el subconjunto de YAML que usa ese archivo:
 * claves con valores de texto, números o booleanos, comentarios con # y
 * un nivel de anidamiento por sangría.
 */
import fs from 'fs';
import path from 'path';
import { RAIZ } from './cursos.mjs';

export const ARCHIVO_CONFIGURACION = path.join(RAIZ, 'CONFIGURACION.md');

const POR_DEFECTO = {
    autor: '',
    organizacion: '',
    aprobado: 60,
    formato: 'scorm1.2',
    versionInicial: '1.0.0',
    textos: { contacto: '', instrucciones: '', cierre: '' }
};

function valor(texto) {
    let t = texto.trim();
    if (t.startsWith('"') || t.startsWith("'")) {
        const q = t[0];
        const fin = t.indexOf(q, 1);
        return t.slice(1, fin < 0 ? undefined : fin);
    }
    t = t.replace(/\s+#.*$/, '').trim();
    if (t === 'true' || t === 'false') return t === 'true';
    if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
    return t;
}

export function parsearYaml(bloque) {
    const raiz = {};
    let actual = null;
    for (const linea of bloque.split('\n')) {
        if (!linea.trim() || linea.trim().startsWith('#')) continue;
        const m = linea.match(/^(\s*)([A-Za-z0-9_]+):\s*(.*)$/);
        if (!m) throw new Error(`Línea no válida en CONFIGURACION.md: «${linea}»`);
        const [, sangria, clave, resto] = m;
        const sinComentario = resto.replace(/^#.*$/, '').trim();
        if (sangria.length === 0) {
            if (sinComentario === '') { raiz[clave] = {}; actual = raiz[clave]; }
            else { raiz[clave] = valor(resto); actual = null; }
        } else {
            if (!actual) throw new Error(`Sangría inesperada en CONFIGURACION.md: «${linea}»`);
            actual[clave] = valor(resto);
        }
    }
    return raiz;
}

export function leerConfiguracion() {
    if (!fs.existsSync(ARCHIVO_CONFIGURACION)) return structuredClone(POR_DEFECTO);
    const texto = fs.readFileSync(ARCHIVO_CONFIGURACION, 'utf8');
    const m = texto.match(/^---\n([\s\S]*?)\n---/);
    if (!m) throw new Error('CONFIGURACION.md debe empezar con un bloque YAML entre líneas «---».');
    const leida = parsearYaml(m[1]);
    return {
        ...POR_DEFECTO,
        ...leida,
        textos: { ...POR_DEFECTO.textos, ...(leida.textos || {}) }
    };
}

/** true si un valor de CONFIGURACION.md sigue sin rellenar. */
export const sinRellenar = (v) => !v || /por rellenar/i.test(String(v));
