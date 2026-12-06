# El motor de la plantilla

Documentación técnica para **mejorar la plantilla**. Para crear o modificar cursos no hace falta leerla.

## Piezas

| Archivo (en `course/`) | Función |
|---|---|
| `course-config.js` | Configuración de CourseCode. Importa la localización y el arranque, y construye la estructura con `construirCurso(curso)`. |
| `motor/estructura.js` | Convierte `datos/curso.js` en estructura de pantallas, menú, objetivos SCORM y bloqueos. Define `PARAMETROS_FIJOS` (20 por banco, 10 por lección, 20 en el final, 4 opciones). Se ejecuta también en Node (linter, build, `validar`): no puede usar `window` ni `CourseCode`. |
| `motor/estado.js` | Estado de las evaluaciones, reglas de aprobado (`ceil`) y sincronización con el LMS. |
| `motor/localizacion-es.js` | Traduce al español los textos del armazón de CourseCode (botones, menús, avisos). |
| `motor/arranque.js` | Informa «incompleto» al LMS en cuanto se navega, salvo que el curso esté superado. |
| `motor/version.js` | `VERSION_MOTOR`. Súbela al cambiar el motor. |
| `components/evaluacion.js` | Componente `data-component="evaluacion"`: evaluaciones de lección (`data-leccion="NN"`) y examen final (`data-modo="final"`). Selección aleatoria, una pregunta por pantalla, revisión antes de entregar, corrección con explicación y enlace «Repasar». |
| `components/estado-curso.js` | Índice con estados por lección y resumen del resultado final. |
| `slides/` generales | `portada`, `informacion-general`, `instrucciones`, `indice`, `examen-final`, `resultado-final`, `cierre`: leen `CourseCode.courseConfig.plantilla`, sin textos propios de un curso. |
| `theme.css` | Paleta y tipografía comunes. |

La lista exacta de archivos de motor está en `scripts/lib/motor.mjs` (`RUTAS_MOTOR`).

## Flujo de evaluación
- Lección: 10 preguntas de su banco de 20, sin repetir exactamente el intento anterior; opciones barajadas.
- Examen final: `floor(20/N)` preguntas por lección y el resto repartido al azar entre lecciones distintas; da prioridad a las preguntas no presentadas en las evaluaciones de lección.
- Aprobado: `aciertos ≥ ceil(n × aprobado / 100)`. Una evaluación superada sigue superada aunque se repita.
- Bloqueos: `examen-final` exige el flag `plantillaFinalDesbloqueado`; `cierre` exige `plantillaCursoSuperado`. Este segundo bloqueo es imprescindible: CourseCode da el curso por terminado al llegar a la última pantalla.

## Persistencia y LMS
- Dominio `plantilla` del `stateManager` (va en `suspend_data`). Formato compacto descrito en la cabecera de `motor/estado.js`: unos 350 caracteres por evaluación. SCORM 1.2 (4096 caracteres) admite unas 10 lecciones.
- Objetivos `obj-leccion-NN` y `obj-examen-final`.
- Con todo superado: `reportScore` con la nota del examen final y estado `passed`. Antes de eso: `incomplete`.

## Cambiar el motor
1. `npm run abrir -- plantilla`. Edita en `plantilla/course/`.
2. Sube `VERSION_MOTOR` en `motor/version.js`.
3. `npm run validar`, `npm run lint`, `npm run probar` (con la vista previa reiniciada).
4. Si añades un archivo de motor nuevo, inclúyelo en `RUTAS_MOTOR`.
5. Lleva la mejora a cada curso que la necesite: `npm run actualizar-motor -- <slug>` (con `--simular` primero), y prueba ese curso. Los cursos no se actualizan solos: así un curso ya entregado no cambia por accidente.
6. Si el cambio añade un campo a `datos/curso.js`, el motor debe funcionar también cuando falta (cursos antiguos) y `scripts/nuevo.mjs` debe escribirlo.

## Trampas conocidas de CourseCode 0.4.6
- La vista previa salta los bloqueos por defecto («Skip Gating»), y `coursecode_navigate` también. `npm run probar` los activa.
- `coursecode_interact` no sirve para el componente propio `evaluacion`; usa `npm run probar`.
- Un cambio solo en `course/components/` a veces no recompila: guarda de nuevo cualquier pantalla.
- Si las herramientas MCP agotan el tiempo («Waiting failed: 30000ms»), el Chrome sin interfaz se ha quedado bloqueado: `pkill -f chrome-headless-shell`. Mantén `disableBeforeUnloadGuard: true`.
- Tras cambiar de curso activo, reinicia la vista previa y ejecuta `coursecode_reset`; si no, las capturas muestran el curso anterior.
