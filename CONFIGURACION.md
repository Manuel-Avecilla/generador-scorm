---
# Valores por defecto de TODOS los cursos nuevos.
# `npm run nuevo` los copia en course/datos/curso.js del curso, donde quedan
# fijados: cambiar este archivo no modifica los cursos ya creados.

autor: "<por rellenar>"            # persona o equipo autor (metadatos SCORM, portada e información general)
organizacion: "<por rellenar>"     # organización; déjalo "" si no se usa
aprobado: 60                       # % mínimo de aciertos; se confirma al crear cada curso
formato: scorm1.2                  # scorm1.2 (hasta ~10 lecciones) o scorm2004 (más lecciones)
versionInicial: 1.0.0

textos:
  contacto: ""                     # p. ej. "Dudas: formacion@empresa.es". Se muestra en información general
  instrucciones: ""                # párrafo extra al final de las instrucciones
  cierre: ""                       # mensaje extra en la pantalla de cierre
---

# Configuración y criterios comunes

Resumen operativo de `docs/especificacion.md`. **Todos los cursos siguen exactamente este patrón**: no se cambia la estructura de un curso a otro, solo el contenido.

## Datos que se piden al crear un curso
Solo dos: **título** del curso y **porcentaje de aprobado** (si no se indica, el de arriba). Todo lo demás sale de este archivo o de los documentos.

## Estructura fija
- Portada → Información general → Instrucciones → Índice → Lecciones → Examen final → Resultado → Cierre.
- **Un documento = una lección**, en el orden en que se entregan.
- Cada lección: presentación, de 3 a 6 pantallas de contenido (una idea principal por pantalla), resumen y evaluación.
- Evaluación de lección: **10 preguntas** al azar de un banco de **20**.
- Examen final: **20 preguntas** de todas las lecciones, repartidas por igual, con preferencia por las no vistas.
- 4 opciones por pregunta, una única correcta.
- Aciertos mínimos = `ceil(preguntas × aprobado / 100)` (con 60 %: 6/10 y 12/20).
- Reintentos ilimitados; el progreso se guarda.
- El curso queda superado al aprobar todas las lecciones y el examen final.

## Criterios de redacción
- Interfaz y contenidos en **español**, tuteo, frases breves, sin rayas largas (—).
- Fidelidad total a los documentos: no inventar datos, cifras ni normas.
- Detalle en `docs/reglas-editoriales.md`.

## Límites
- SCORM 1.2 admite unas **10 lecciones**. Con más, usar `formato: scorm2004` en el curso.
- Más de 20 lecciones no permite al menos una pregunta por lección en el examen final: avisar al usuario.
