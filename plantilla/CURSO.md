# Plantilla · Buenas prácticas digitales en la oficina

| Campo | Valor |
|---|---|
| Slug | `plantilla` |
| Aprobado | 60 % |
| Formato | scorm1.2 |
| Estado | Curso de ejemplo y origen del motor |

Este curso tiene dos funciones:

1. **Origen del motor.** `npm run nuevo` copia de aquí el motor (lista en `scripts/lib/motor.mjs`) y `npm run actualizar-motor` lleva sus mejoras a los cursos. Las mejoras del motor se hacen aquí y se sube `VERSION_MOTOR` en `course/motor/version.js` (ver `docs/motor.md`).
2. **Modelo de calidad.** Sus lecciones (`course/slides/l0*-*.js`) y bancos (`course/datos/bancos/`) son la referencia de estilo, recursos visuales y redacción de preguntas para los cursos nuevos.

Superó `npm run probar` (71/71) y se probó en Moodle (sandbox.moodledemo.net) en SCORM 1.2.

## Documentos fuente

| Lección | Documento |
|---|---|
| 01 | `course/references/01-organizacion-de-archivos.md` |
| 02 | `course/references/02-correo-electronico-profesional.md` |
| 03 | `course/references/03-seguridad-de-la-informacion.md` |

Son documentos de demostración redactados para probar la plantilla.

## Historial del motor

- 1.1.0 · 2026-12-06 · Carpeta `motor/` (antes `plantilla/`), campos `autor`, `organizacion`, `textos` y `formato` en `curso.js`, versión del motor.
- 1.0.0 · 2026-12-06 · Primera versión de la plantilla.
