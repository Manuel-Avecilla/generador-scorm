@AGENTS.md

# Fábrica de cursos SCORM

Este repositorio genera y guarda **muchos cursos SCORM** con una plantilla común. Cada curso se crea a partir de documentos del usuario (PDF, Word o Markdown; **un documento = una lección**) y se exporta como un ZIP SCORM 1.2. La plantilla ya resuelve todo lo común (portada, instrucciones, índice, evaluaciones 10 de 20, examen final de 20, aprobado, reintentos, persistencia, LMS, español): **al crear un curso solo se escriben datos y contenidos.**

- **Crear un curso:** skill `crear-curso` (`.claude/skills/crear-curso/SKILL.md`).
- **Modificar o reexportar un curso:** skill `modificar-curso`.
- **Valores por defecto** (autor, aprobado, formato, textos fijos): `CONFIGURACION.md`.
- **Reglas de redacción:** `docs/reglas-editoriales.md`. Especificación completa: `docs/especificacion.md`. Funcionamiento interno: `docs/motor.md`.

## Mapa del repositorio

| Ruta | Qué es |
|---|---|
| `plantilla/` | Curso de plantilla: motor + 3 lecciones de ejemplo. Es el **origen del motor** y el modelo de calidad para redactar. |
| `cursos/<slug>/` | Un curso real: `CURSO.md` (ficha) y `course/` (copia del motor + datos, lecciones, bancos y documentos fuente). |
| `course` | **Enlace simbólico al curso activo** (`plantilla/course` o `cursos/<slug>/course`). CourseCode y sus herramientas MCP solo ven esta ruta. |
| `exportaciones/<slug>/` | ZIP generados (no van a git). |
| `entrada/` | Bandeja opcional para dejar los documentos del próximo curso (no va a git). |
| `scripts/` | Comandos de gestión (tabla abajo). |
| `framework/`, `schemas/`, `vite.config.js` | Infraestructura de CourseCode. **No se editan.** |

## Curso activo
Antes de editar, comprueba cuál es el curso activo con `npm run cursos`: todo lo que se haga en `course/` afecta a ese curso. Para cambiar: `npm run abrir -- <slug>`, reinicia la vista previa y ejecuta `coursecode_reset`. Al terminar de trabajar en un curso no hace falta volver a la plantilla.

## Motor y curso
Dentro de cada `course/`:

| Motor (copiado de la plantilla, no se edita en un curso) | Propio del curso |
|---|---|
| `motor/`, `components/`, `interactions/`, `course-config.js`, `theme.css`, `icons.js` | `datos/curso.js`, `datos/bancos/leccion-NN.js` |
| Pantallas generales: `portada`, `informacion-general`, `instrucciones`, `indice`, `examen-final`, `resultado-final`, `cierre` | `slides/lNN-*.js`, `references/`, `assets/images/portada.svg` |

Cada curso guarda su copia del motor (versión en `motor/version.js`) para que un curso entregado no cambie si se mejora la plantilla. Las mejoras del motor se hacen **solo en `plantilla/course/`** y se llevan a un curso con `npm run actualizar-motor -- <slug>` cuando se pida.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run cursos` | Lista los cursos, sus versiones y el activo |
| `npm run nuevo -- <slug> "Título" [--aprobado N]` | Crea un curso desde la plantilla y lo activa |
| `npm run abrir -- <slug\|plantilla>` | Cambia el curso activo |
| `npm run nueva-leccion -- NN "Título" --contenidos K` | Crea las pantallas y el banco de una lección y la añade a `curso.js` |
| `npm run validar` | Comprueba datos, pantallas y bancos del curso activo |
| `npm run probar` | Prueba funcional completa en la vista previa (suspensos, aprobados, examen final, LMS, persistencia) |
| `npm run paquete [-- --formato scorm2004]` | Valida, exporta y deja el ZIP en `exportaciones/<slug>/` |
| `npm run actualizar-motor -- <slug> [--simular]` | Trae al curso el motor de la plantilla |
| `npx coursecode preview` | Vista previa en http://localhost:4173 (en segundo plano) |

## Reglas
- Nunca borres ni sobrescribas un curso de `cursos/` sin que el usuario lo pida.
- No edites `plantilla/` al crear un curso: solo al mejorar la plantilla, y entonces sube `VERSION_MOTOR`.
- Mantén `cursos/<slug>/CURSO.md` al día (fuentes, decisiones, versiones): es el contexto para futuras sesiones.
- Trampas conocidas de la vista previa: ver el final de `docs/motor.md`.
