---
name: modificar-curso
description: Modifica un curso ya creado en este repositorio (corregir contenido o preguntas, añadir o quitar lecciones, cambiar el aprobado, actualizar el motor) y genera una nueva versión del paquete. Úsalo cuando el usuario pida cambiar, corregir, actualizar o reexportar un curso existente.
---

# Modificar un curso existente

1. **Localiza el curso.** `npm run cursos` lista slugs, versiones y el curso activo. Si no es el activo: `npm run abrir -- <slug>`, reinicia la vista previa y ejecuta `coursecode_reset`.
2. **Lee el contexto.** `cursos/<slug>/CURSO.md` (fuentes, decisiones, historial) y `docs/reglas-editoriales.md`.
3. **Haz el cambio** solo en archivos del curso:
   - Datos y parámetros: `course/datos/curso.js` (aprobado, textos, autor, lecciones).
   - Contenido: `course/slides/lNN-*.js`. Preguntas: `course/datos/bancos/leccion-NN.js`.
   - Lección nueva: `npm run nueva-leccion -- NN "Título" --contenidos K` y su documento en `course/references/`.
   - Quitar una lección: borra sus pantallas `lNN-*`, su banco y su entrada e import en `curso.js`.
   - **No edites** archivos de motor (`motor/`, `components/`, pantallas generales, `course-config.js`, `theme.css`) dentro de un curso. Una mejora del motor se hace en `plantilla/` y se trae con `npm run actualizar-motor -- <slug>` (ver `docs/motor.md`).
4. **Versión.** Sube `version` en `curso.js`: parche (1.0.1) para correcciones, menor (1.1.0) para contenido o lecciones nuevas. Añade una línea al «Historial de versiones» de `CURSO.md`.
5. **Comprueba.** `npm run validar`, `coursecode_lint`, `npm run probar` y capturas de las pantallas tocadas.
6. **Exporta.** `npm run paquete` y entrega la ruta del ZIP nuevo.

Ojo: si cambia el número de lecciones o de preguntas de un curso ya publicado en un LMS, el progreso guardado de quien lo esté haciendo puede no encajar. Avisa al usuario de que conviene subirlo como curso nuevo o reiniciar intentos.
