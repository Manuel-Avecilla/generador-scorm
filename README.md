# Fábrica de cursos SCORM

Convierte tus documentos (PDF, Word o Markdown) en cursos SCORM listos para Moodle u otro LMS, usando **Claude Code** y el plugin **CourseCode**.

Todos los cursos tienen la misma estructura: portada, información general, instrucciones, índice, lecciones con evaluación (10 preguntas de un banco de 20), examen final de 20 preguntas y resultado.

## Requisitos
- [Node.js](https://nodejs.org) 22.15 o posterior.
- Una cuenta de Claude (para usar Claude Code).
- En Windows: activa el **Modo de desarrollador** (el repositorio usa un enlace simbólico).

## Instalación (solo la primera vez)

**1. Instala Claude Code**
```bash
curl -fsSL https://claude.ai/install.sh | bash
```

**2. Instala plugin CourseCode**
```bash
claude plugin marketplace add course-code-framework/coursecode
claude plugin install coursecode@coursecode
```

**3. Comprueba que todo funciona**: 
- Abre Claude Code, en una terminal escribe: 
```bash
claude
```
La primera vez te pedirá aprobar el servidor `coursecode`: acéptalo. Con `/plugin` puedes ver que el plugin está activo.

**4. Descarga el repositorio**
```bash
git clone https://github.com/Manuel-Avecilla/generador-scorm.git
cd generador-scorm
npm install
```

**5. Pon tus datos**: abre `CONFIGURACION.md` y rellena `autor` y `organizacion` (y, si quieres, los textos de contacto y cierre). Se aplican a todos los cursos nuevos.

## Crear un curso
1. Copia tus documentos en `entrada/`. **Cada documento será una lección**, en el orden en que los entregues.
2. Abre Claude Code en la carpeta del repositorio y pídelo con tus palabras:
   > Genera un curso con los documentos de la carpeta entrada/
3. Claude te preguntará el porcentaje de aprobado (60 % por defecto) y te enseñará el esquema para que lo apruebes antes de construirlo.
4. El ZIP queda en `exportaciones/<curso>/`. Súbelo a tu LMS como paquete SCORM.

## Modificar un curso
Pídeselo a Claude, por ejemplo:
> En el curso de prevención, corrige la pregunta 5 de la lección 2 y genera el paquete de nuevo.

## Carpetas
| Carpeta | Contenido |
|---|---|
| `entrada/` | Documentos para el próximo curso |
| `cursos/` | Tus cursos, uno por carpeta |
| `exportaciones/` | Los ZIP para subir al LMS |
| `plantilla/` | Base común de todos los cursos (no se toca) |
| `docs/` | Especificación y reglas de redacción |

`npm run cursos` lista todos tus cursos. El resto de comandos están en `CLAUDE.md`.
