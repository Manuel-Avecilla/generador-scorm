---
name: crear-curso
description: Genera un curso SCORM nuevo a partir de documentos (PDF, Word, Markdown; uno por lección) con la plantilla de este repositorio. Úsalo cuando el usuario pida crear, generar o montar un curso nuevo con unos archivos.
---

# Crear un curso nuevo

Sigue los pasos en orden. Usa los skills del plugin CourseCode cuando se indican. Antes de empezar, lee `CONFIGURACION.md` (valores por defecto) y `docs/reglas-editoriales.md`.

## 1. Datos iniciales
- Pide **solo** el título del curso y el porcentaje de aprobado (por defecto, el de `CONFIGURACION.md`). Si el usuario ya los ha dado, no preguntes.
- Si `autor` sigue «por rellenar» en `CONFIGURACION.md`, pregúntalo una vez y actualiza ese archivo para los cursos siguientes.
- Elige un slug corto en minúsculas con guiones a partir del título (`prevencion-riesgos`).

## 2. Crear y activar
```bash
npm run nuevo -- <slug> "<Título>" --aprobado <N>
```
Crea `cursos/<slug>/` (motor + `CURSO.md`) y apunta `course/` a él. Si la vista previa estaba en marcha, reiníciala (`npx coursecode preview` en segundo plano) y ejecuta `coursecode_reset`.

## 3. Fuentes
- Documentos: los que indique el usuario, o los de `entrada/` si no indica otros.
- Cópialos a `course/references/` con prefijo de orden (`01-…`, `02-…`) en el orden dado, y ejecuta `npx coursecode convert`.
- Lee **completos** los Markdown de `course/references/converted/`.
- Rellena la tabla «Documentos fuente» de `cursos/<slug>/CURSO.md`.

## 4. Análisis previo
Si hay documentos vacíos, ilegibles, duplicados o contradictorios, informa al usuario y pregunta cómo proceder. Anota cada decisión en «Decisiones y aclaraciones» de `CURSO.md`. Más de 10 lecciones: propone `formato: 'scorm2004'` en `course/datos/curso.js`.

## 5. Esquema
Con el skill `outline` del plugin, escribe `course/COURSE_OUTLINE.md`: una lección por documento, sus apartados (3 a 6 pantallas de contenido), las ideas del resumen y los apartados que cubrirá el banco. **Pide la aprobación del usuario** antes de seguir.

## 6. Esqueleto
Por cada lección:
```bash
npm run nueva-leccion -- NN "Título de la lección" --contenidos K
```
Crea las pantallas y el banco vacío, y añade la lección a `course/datos/curso.js`. Completa ahí la descripción de cada lección, los títulos de los contenidos y los datos generales (subtítulo, descripción, objetivo general, objetivos, destinatarios, `imagenPortadaAlt`).

## 7. Contenido
Con el skill `build-slides`, redacta presentación, contenidos y resumen de cada lección. Modelo: `plantilla/course/slides/l01-*.js`. No modifiques las pantallas `lNN-evaluacion` ni las generales. Tras cada lección: `coursecode_lint` y `coursecode_screenshot`.

## 8. Bancos
Escribe las 20 preguntas de cada lección en `course/datos/bancos/leccion-NN.js` (formato en la cabecera del archivo; modelo: `plantilla/course/datos/bancos/leccion-01.js`). Cada pregunta referencia la pantalla donde se explica.

## 9. Validación
`npm run validar` y `coursecode_lint` sin errores ni avisos. Corrige y repite.

## 10. Revisión
Con la vista previa en marcha: `npm run probar` (prueba funcional completa) y el skill `review` (capturas en escritorio y móvil, accesibilidad, exactitud frente a las fuentes).

## 11. Paquete
```bash
npm run paquete
```
Valida, exporta y deja el ZIP en `exportaciones/<slug>/`, y lo anota en `CURSO.md`. Entrega al usuario la ruta del ZIP y un resumen breve (lecciones, preguntas, aprobado, decisiones tomadas).
