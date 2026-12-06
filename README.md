# Fábrica de cursos SCORM

Genera cursos de formación en formato SCORM a partir de tus documentos, con **Claude Code** y el plugin **CourseCode**. Todos los cursos comparten la misma estructura: portada, información general, instrucciones, índice, lecciones con evaluación (10 preguntas de un banco de 20), examen final de 20 preguntas y resultado.

## Requisitos
- Node.js 22.15 o posterior.
- Claude Code con el plugin CourseCode instalado.
- En Windows: activar el **Modo de desarrollador** (el repositorio usa un enlace simbólico).

## Primera vez
```bash
git clone <este repositorio>
cd generador-scorm
npm install
```
Abre `CONFIGURACION.md` y rellena tu **autor** y **organización**, y, si quieres, los textos fijos (contacto, mensaje de cierre). Se aplicarán a todos los cursos nuevos.

## Crear un curso
1. Abre Claude Code en esta carpeta.
2. Pídelo con tus palabras, por ejemplo:
   > Genera un curso llamado «Prevención de riesgos en oficinas» con estos documentos: ~/Documentos/tema1.pdf, ~/Documentos/tema2.docx
   
   También puedes dejar los documentos en la carpeta `entrada/` y decir «genera un curso con los documentos de entrada».
3. Claude te pedirá el porcentaje de aprobado (60 % por defecto), te enseñará el esquema para que lo apruebes y construirá el curso.
4. El ZIP queda en `exportaciones/<curso>/`. Súbelo a tu LMS (Moodle, etc.) como paquete SCORM.

Un documento = una lección, en el orden en que los entregas.

## Modificar un curso
Pide a Claude el cambio («en el curso de prevención, corrige la pregunta 5 de la lección 2») y que genere el paquete de nuevo.

## Organización
| Carpeta | Contenido |
|---|---|
| `cursos/` | Tus cursos, uno por carpeta, con una ficha `CURSO.md` |
| `exportaciones/` | Los ZIP listos para el LMS |
| `entrada/` | Bandeja opcional para los documentos del próximo curso |
| `plantilla/` | Curso de ejemplo y base de todos los cursos |
| `CONFIGURACION.md` | Tus valores por defecto |
| `docs/` | Especificación, reglas de redacción y documentación técnica |

Comandos disponibles: ver la tabla de `CLAUDE.md` (`npm run cursos` muestra todos tus cursos).
