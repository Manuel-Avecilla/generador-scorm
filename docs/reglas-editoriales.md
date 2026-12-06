# Reglas editoriales

Se aplican a todos los cursos. `npm run validar` comprueba automáticamente las que puede (marcadores, rayas, dobles negaciones, sesgo de longitud, cobertura del banco); el resto depende de quien redacta.

## Fidelidad a las fuentes
- Todo el contenido sale de los documentos del usuario. No inventes datos, cifras, normas ni ejemplos que contradigan la fuente.
- Puedes reorganizar, resumir y añadir ejemplos neutros que solo ilustren lo explicado.
- Si un documento está vacío, es ilegible, duplica a otro o lo contradice, **pregunta al usuario antes de seguir** y anota la decisión en `CURSO.md`.

## Pantallas de una lección
- **Presentación:** introducción, por qué es importante, objetivos y lista de apartados.
- **Contenidos (3 a 6 pantallas):** una idea principal por pantalla. Usa recursos (tablas, `steps`, `callout`, tarjetas, ejemplos) solo cuando aporten claridad; no los acumules.
- **Resumen:** ideas clave, conceptos y procedimientos importantes.
- **Evaluación:** la pantalla generada ya es correcta; no se modifica.
- Modelo de referencia: `plantilla/course/slides/l0*-*.js`. Clases y componentes: `coursecode_css_catalog` y `coursecode_component_catalog` (no inventes nombres de clase).

## Preguntas de los bancos
- 20 por lección, solo sobre contenido explicado en la lección.
- 4 opciones verosímiles, de longitud y estilo parecidos (la correcta no debe ser siempre la más larga). Una única correcta.
- Sin trampas, sin dobles negaciones y sin «todas/ninguna de las anteriores» (el orden de las opciones se baraja).
- Mezcla preguntas de memoria, comprensión y aplicación, y cubre **todos** los apartados de la lección.
- `explicacion`: por qué la respuesta es correcta. `referencia`: apartado y pantalla (`slideId`) donde se explica.
- Enunciados únicos en todo el curso.

## Estilo
- Español correcto y claro, tuteo, frases breves.
- Comillas angulares («»). Sin rayas largas (—). Sin anglicismos innecesarios.
- Sin marcadores pendientes (`PENDIENTE DE REDACTAR`, `TODO`, `XXX`, *lorem ipsum*).

## Accesibilidad
- Toda imagen con texto alternativo que describa su contenido (`imagenPortadaAlt` para la portada).
- Nunca transmitas información solo con color.
- Revisa cada pantalla en escritorio y móvil (skill `review`).
