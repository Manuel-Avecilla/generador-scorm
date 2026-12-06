#!/usr/bin/env node
/**
 * Valida el curso activo, lo exporta y deja el ZIP en exportaciones/<slug>/.
 * Uso: npm run paquete [-- --formato scorm2004]
 */
import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { cursoActivo, dirCurso, DIR_EXPORTACIONES, hoy, infoCurso, opcion, RAIZ, salirConError } from './lib/cursos.mjs';

const slug = cursoActivo();
if (!slug) salirConError('No hay curso activo. Ejecuta npm run abrir -- <slug>.');
const { curso } = await infoCurso(slug);
const formato = opcion(process.argv.slice(2), 'formato') || curso.formato || 'scorm1.2';

const ejecutar = (cmd, args) => {
    const r = spawnSync(cmd, args, { cwd: RAIZ, stdio: 'inherit' });
    if (r.status !== 0) salirConError(`Ha fallado: ${cmd} ${args.join(' ')}`);
};

console.log(`Curso activo: ${slug} · «${curso.titulo}» v${curso.version} · ${formato}\n`);
ejecutar('node', ['scripts/validar-curso.mjs']);

const inicio = Date.now();
ejecutar('npx', ['coursecode', 'build', '--format', formato]);

const zips = fs.readdirSync(RAIZ)
    .filter(f => f.endsWith('.zip') && fs.statSync(path.join(RAIZ, f)).mtimeMs >= inicio - 1000);
if (zips.length !== 1) salirConError(`Se esperaba un ZIP nuevo en la raíz y hay ${zips.length}.`);

const dirDestino = path.join(DIR_EXPORTACIONES, slug);
fs.mkdirSync(dirDestino, { recursive: true });
const destino = path.join(dirDestino, zips[0]);
fs.renameSync(path.join(RAIZ, zips[0]), destino);
const mb = (fs.statSync(destino).size / 1024 / 1024).toFixed(2);

// Anota la exportación en la ficha del curso
const ficha = path.join(dirCurso(slug), 'CURSO.md');
if (fs.existsSync(ficha)) {
    let md = fs.readFileSync(ficha, 'utf8');
    md = md.replace(/^\| Estado \|.*\|$/m, `| Estado | Exportado (v${curso.version}, ${hoy()}) |`);
    const linea = `- ${hoy()} · v${curso.version} · ${formato} · \`exportaciones/${slug}/${zips[0]}\``;
    md = md.includes('## Exportaciones') ? md.trimEnd() + `\n${linea}\n` : md.trimEnd() + `\n\n## Exportaciones\n\n${linea}\n`;
    fs.writeFileSync(ficha, md);
}

console.log(`\n✔ Paquete listo (${mb} MB): ${path.relative(RAIZ, destino)}`);
