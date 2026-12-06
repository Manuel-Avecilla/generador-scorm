# Especificación de la plantilla maestra para la creación de cursos

## 1. Finalidad de la plantilla

La plantilla maestra define la estructura, el aspecto, la organización
didáctica y las reglas de evaluación que deben seguir todos los cursos
creados a partir de documentos proporcionados por el usuario.

Su finalidad es que, al recibir uno o varios documentos en PDF, Word o
Markdown, se pueda crear un curso completo, homogéneo y coherente, y
exportarlo como un único paquete SCORM.

Todos los cursos deberán mantener una estructura común y una experiencia
de aprendizaje consistente, aunque cambien la temática, el número de
lecciones y los contenidos.

La plantilla debe centrarse exclusivamente en:

-   La organización y presentación de los contenidos formativos.
-   La estructura de los módulos o lecciones.
-   Los recursos y elementos didácticos que componen cada lección.
-   Las evaluaciones de cada lección.
-   El banco de preguntas de cada lección.
-   El examen final del curso.
-   Los criterios de aprobado y finalización.
-   La navegación y la experiencia del alumno.
-   La presentación visual homogénea.
-   La generación de un único paquete SCORM con el curso completo.

Quedan fuera del alcance de esta plantilla la gestión de alumnos, la
matrícula, los pagos, la administración de plataformas formativas y la
emisión de diplomas o certificados.

------------------------------------------------------------------------

## 2. Principios generales de todos los cursos

Todos los cursos deberán cumplir los siguientes principios:

1.  **Estructura homogénea:** todos utilizarán la misma organización
    general, navegación y criterios de presentación.
2.  **Contenido fiel a las fuentes:** los documentos proporcionados
    serán la fuente principal de información. No se deberán inventar
    datos, definiciones, procedimientos ni conclusiones.
3.  **Transformación didáctica:** el contenido original se convertirá en
    material formativo claro, organizado y fácil de estudiar. No se
    limitará a copiar y pegar el documento.
4.  **Cobertura suficiente:** se deberán tratar los conceptos, apartados
    y conocimientos relevantes de cada documento.
5.  **Evaluación vinculada al contenido:** las preguntas de cada lección
    deberán evaluar los conocimientos explicados en esa misma lección.
6.  **Lenguaje claro:** se utilizará un lenguaje correcto, directo y
    adecuado al público al que se dirige el curso.
7.  **Diseño consistente:** los cursos compartirán una misma línea
    visual y una misma forma de presentar la información.
8.  **Autonomía del alumno:** las instrucciones, los contenidos y las
    evaluaciones deberán ser comprensibles sin ayuda externa.
9.  **Funcionamiento completo:** el curso deberá poder realizarse de
    principio a fin dentro del paquete SCORM.
10. **Sin contenido de relleno:** no se añadirán pantallas, actividades
    o textos que no aporten valor al aprendizaje.

------------------------------------------------------------------------

## 3. Documentos de entrada y organización de las lecciones

El usuario podrá proporcionar los materiales de origen en cualquiera de
estos formatos:

-   PDF.
-   Word.
-   Markdown.

Como criterio general, **cada documento proporcionado corresponderá a
una lección del curso**.

Por ejemplo, si se entregan cuatro documentos, el curso tendrá
inicialmente cuatro lecciones, cada una basada en uno de esos
documentos.

Antes de desarrollar el curso, se deberá revisar el conjunto de
documentos para:

-   Identificar el tema y el contenido de cada documento.
-   Reconocer títulos, capítulos, apartados y subapartados.
-   Detectar documentos vacíos, ilegibles, incompletos o repetidos.
-   Identificar posibles solapamientos entre documentos.
-   Comprender la relación entre las distintas lecciones.
-   Mantener el orden de los documentos proporcionados, salvo que el
    usuario indique otro orden.
-   Detectar si un documento contiene varios temas claramente
    diferenciados que deban organizarse dentro de la misma lección.

Si existen duplicidades o contradicciones entre documentos, deberán
señalarse y no resolverse inventando información. Cuando una incidencia
afecte de forma importante a la estructura o al contenido del curso,
deberá solicitarse una aclaración antes de darla por resuelta.

La estructura inicial del curso deberá respetar la organización de los
documentos. No se deberán fusionar, eliminar ni dividir lecciones por
iniciativa propia si ello altera el planteamiento proporcionado por el
usuario.

------------------------------------------------------------------------

## 4. Estructura general del curso

Todos los cursos seguirán esta estructura:

1.  Portada y presentación del curso.
2.  Información general y objetivos.
3.  Instrucciones de realización.
4.  Índice o menú de lecciones.
5.  Desarrollo de las lecciones.
6.  Evaluación al final de cada lección.
7.  Examen final del curso.
8.  Pantalla de resultado y cierre del curso.

La cantidad de lecciones dependerá del número de documentos de entrada.

### 4.1. Portada y presentación

La primera pantalla deberá presentar el curso de forma clara y
atractiva. Incluirá:

-   Título del curso.
-   Imagen o recurso visual representativo.
-   Breve descripción del curso.
-   Una indicación clara de que se trata del inicio del curso.
-   Acceso para comenzar.

El título deberá ser breve, descriptivo y coherente con los contenidos.
Si el usuario proporciona un título, se utilizará ese título. Si no lo
proporciona, se propondrá uno basado en los documentos.

### 4.2. Información general del curso

La presentación incluirá, siempre que la información esté disponible o
pueda deducirse directamente de los materiales:

-   Descripción general.
-   Objetivo general.
-   Objetivos de aprendizaje.
-   Temas que se tratarán.
-   Número de lecciones.
-   Criterios de evaluación.
-   Porcentaje necesario para aprobar.

No se inventarán datos como duración oficial, acreditaciones, requisitos
previos o destinatarios específicos si no han sido facilitados o no se
pueden establecer de forma razonable a partir del contenido.

### 4.3. Instrucciones para el alumno

Antes de comenzar las lecciones, se explicará de forma sencilla:

-   Cómo navegar por el curso.
-   Cómo acceder a las distintas lecciones.
-   Que cada lección termina con una evaluación.
-   Que cada evaluación presenta 10 preguntas seleccionadas de un banco
    de 20.
-   Que existe un examen final de 20 preguntas.
-   Qué porcentaje de respuestas correctas se necesita para aprobar.
-   Qué ocurre si no se supera una evaluación.
-   Cómo consultar los resultados.

Las instrucciones deberán reflejar la configuración real del curso.

### 4.4. Índice o menú de lecciones

El alumno dispondrá de un índice que muestre todas las lecciones en el
orden establecido.

El índice deberá permitir identificar:

-   La lección actual.
-   Las lecciones pendientes.
-   Las lecciones completadas.
-   Las evaluaciones superadas.
-   El acceso al examen final, cuando se cumplan las condiciones para
    realizarlo.

La navegación deberá ser sencilla y consistente en todas las pantallas.

------------------------------------------------------------------------

## 5. Estructura obligatoria de cada lección

Cada documento de entrada se transformará en una lección independiente.
Todas las lecciones seguirán una organización común, adaptando la
extensión y los recursos al contenido real del documento.

Cada lección deberá contener los siguientes apartados:

### 5.1. Presentación de la lección

Incluirá:

-   Número y título de la lección.
-   Breve introducción al tema.
-   Explicación de la importancia o utilidad del contenido.
-   Objetivos específicos de aprendizaje.

La introducción deberá situar al alumno y explicar qué va a aprender.

### 5.2. Desarrollo de los contenidos

Será la parte principal de la lección.

El contenido se organizará en secciones y subsecciones siguiendo una
secuencia lógica. Deberá:

-   Recoger los conceptos relevantes del documento original.
-   Explicar los términos técnicos necesarios.
-   Mantener los datos, nombres, cifras, referencias y procedimientos
    que aparezcan en la fuente.
-   Desarrollar las ideas de forma ordenada y comprensible.
-   Separar los temas para evitar pantallas excesivamente extensas.
-   Destacar las ideas y conceptos fundamentales.
-   Utilizar ejemplos cuando estén presentes en la documentación o
    puedan construirse sin introducir afirmaciones ajenas a ella.
-   Mantener el nivel de profundidad adecuado al material original.

No se deberá reducir el documento a un resumen superficial. La lección
debe permitir estudiar los conocimientos esenciales sin tener que
consultar continuamente el documento original.

Tampoco se deberá ampliar artificialmente el contenido con explicaciones
repetitivas o información general que no aporte valor.

### 5.3. Elementos de apoyo didáctico

Cuando ayuden a comprender mejor el contenido, se podrán utilizar:

-   Cuadros de conceptos clave.
-   Listas de características o pasos.
-   Tablas comparativas.
-   Ejemplos prácticos.
-   Casos o situaciones ilustrativas.
-   Esquemas y diagramas.
-   Líneas temporales.
-   Imágenes explicativas.
-   Avisos o notas destacadas.
-   Resúmenes parciales.

Estos elementos se utilizarán de forma selectiva. No es necesario
incluir todos los tipos de recurso en todas las lecciones.

Las imágenes y los diagramas deberán tener una finalidad didáctica y
guardar relación directa con el contenido. No se utilizarán imágenes
meramente decorativas de forma excesiva.

### 5.4. Resumen de la lección

Antes de la evaluación, cada lección incluirá un resumen que recoja:

-   Las ideas principales.
-   Los conceptos que el alumno debe recordar.
-   Los procedimientos o relaciones más importantes, cuando corresponda.

El resumen servirá para repasar, no para sustituir el desarrollo
completo de la lección.

### 5.5. Evaluación de la lección

Al final de cada lección se incluirá obligatoriamente un examen de 10
preguntas.

Las características de este examen se detallan en el apartado 6.

------------------------------------------------------------------------

## 6. Evaluación de cada lección

Cada lección tendrá su propio banco de preguntas y su propio examen.

### 6.1. Banco de preguntas de la lección

Se generará un banco de **20 preguntas por cada lección**.

Las 20 preguntas deberán ser diferentes entre sí y estar relacionadas
directamente con el contenido de la lección correspondiente.

El banco deberá cubrir los conceptos y apartados relevantes de la
lección. No deberá concentrarse únicamente en los primeros apartados ni
repetir una misma idea con cambios superficiales en el enunciado.

Las preguntas deberán tener una dificultad razonable y permitir
comprobar que el alumno ha comprendido el contenido.

### 6.2. Formato de las preguntas

El formato habitual será de opción múltiple:

-   Cada pregunta tendrá cuatro opciones de respuesta.
-   Habrá una única respuesta correcta.
-   Las opciones incorrectas deberán ser verosímiles, pero
    inequívocamente incorrectas según el contenido de la lección.
-   No se utilizarán opciones absurdas que permitan identificar la
    respuesta correcta sin conocer la materia.
-   Se evitarán preguntas ambiguas, enunciados confusos y dobles
    negaciones innecesarias.
-   Se evitará que la longitud o el estilo de una opción delaten
    sistemáticamente la respuesta correcta.

Las preguntas deberán estar redactadas en español correcto y utilizar la
terminología de la documentación.

### 6.3. Información asociada a cada pregunta

Cada pregunta del banco deberá disponer de:

-   Enunciado.
-   Cuatro opciones de respuesta.
-   Identificación inequívoca de la respuesta correcta.
-   Explicación de la respuesta correcta.
-   Referencia al contenido o apartado de la lección que permite
    responderla.

La explicación se utilizará para ofrecer retroalimentación al alumno
después de responder o al finalizar el examen.

### 6.4. Examen que realizará el alumno

Aunque el banco tenga 20 preguntas, cada intento del alumno contendrá
**10 preguntas**.

Las 10 preguntas se seleccionarán del banco de 20 de la lección.

La selección deberá ser aleatoria, de manera que distintos intentos
puedan presentar combinaciones diferentes. También se podrá variar
aleatoriamente el orden de las preguntas y el orden de las opciones.

El examen deberá mostrar:

-   El enunciado de la pregunta.
-   Las cuatro opciones.
-   Un mecanismo claro para seleccionar una respuesta.
-   La posibilidad de avanzar y revisar las respuestas antes de entregar
    el examen, cuando la modalidad de navegación lo permita.
-   Una indicación del progreso dentro del examen.

### 6.5. Puntuación

Todas las preguntas tendrán el mismo peso.

El resultado se calculará como porcentaje de respuestas correctas:

**Porcentaje obtenido = (respuestas correctas / 10) × 100**

Cada respuesta correcta equivaldrá a 10 puntos porcentuales.

### 6.6. Porcentaje mínimo para aprobar

El porcentaje mínimo de respuestas correctas será configurable para cada
curso.

El valor predeterminado será **60 %**.

Por tanto, si no se indica otro valor, el alumno deberá responder
correctamente al menos 6 de las 10 preguntas para aprobar la evaluación.

Al generar un curso, si el usuario no ha indicado el porcentaje de
aprobado, se le deberá preguntar qué porcentaje desea establecer. Se le
propondrá el 60 % como valor predeterminado.

El porcentaje elegido se aplicará a todas las evaluaciones de las
lecciones y al examen final, salvo que el usuario indique expresamente
criterios diferentes.

El sistema deberá aplicar el porcentaje de forma coherente y redondear
el número mínimo de aciertos al entero superior cuando sea necesario.

Ejemplos para un examen de 10 preguntas:

    Porcentaje mínimo   Aciertos necesarios
  ------------------- ---------------------
                 50 %                     5
                 60 %                     6
                 70 %                     7
                 80 %                     8
                 90 %                     9

### 6.7. Resultado y retroalimentación

Al entregar el examen, el alumno visualizará:

-   Número de respuestas correctas.
-   Número de respuestas incorrectas.
-   Porcentaje obtenido.
-   Resultado: aprobado o no aprobado.
-   Corrección de las preguntas.
-   Explicación de las respuestas correctas.

El resultado deberá ser inequívoco y fácil de interpretar.

Si el alumno no alcanza el porcentaje mínimo, se le informará de que no
ha superado la evaluación y de que debe volver a intentarlo.

### 6.8. Repetición de las evaluaciones

El alumno podrá repetir una evaluación no superada.

En cada nuevo intento se realizará una nueva selección de 10 preguntas
del banco de 20, siempre que sea posible, para evitar que todos los
intentos presenten exactamente el mismo examen.

No se establecerá un límite de intentos en la plantilla general, salvo
que el usuario solicite expresamente otro criterio.

El curso deberá conservar el resultado necesario para reflejar
correctamente el estado de la evaluación.

------------------------------------------------------------------------

## 7. Examen final del curso

Todos los cursos incluirán un examen final independiente de las
evaluaciones de las lecciones.

### 7.1. Número de preguntas

El examen final estará compuesto por **20 preguntas**.

### 7.2. Procedencia de las preguntas

Las preguntas se obtendrán de los bancos de 20 preguntas generados para
las distintas lecciones.

Por tanto, el banco global estará formado por la suma de los bancos de
todas las lecciones.

Ejemplo:

  Lección                    Preguntas en el banco
  ------------------------ -----------------------
  Lección 1                                     20
  Lección 2                                     20
  Lección 3                                     20
  Lección 4                                     20
  Total del banco global                        80

El examen final seleccionará 20 preguntas de ese banco global.

### 7.3. Representación de todas las lecciones

La selección deberá procurar que el examen final incluya preguntas de
todas las lecciones y que la representación de cada una sea equilibrada,
teniendo en cuenta la cantidad de lecciones y la importancia relativa de
sus contenidos.

Cuando sea posible, se distribuirán las preguntas de forma proporcional
entre las lecciones.

No se deberá permitir que el azar provoque que el examen final evalúe
únicamente una parte del curso.

Si el número de lecciones o la configuración del curso impide una
distribución exacta, se buscará la distribución más equilibrada posible.

### 7.4. Características de las preguntas

Se mantendrán las mismas reglas que en las evaluaciones de las
lecciones:

-   Cuatro opciones por pregunta.
-   Una única respuesta correcta.
-   Enunciados claros.
-   Opciones incorrectas plausibles.
-   Preguntas basadas en los contenidos del curso.
-   Explicación de la respuesta correcta.
-   Selección y orden aleatorios.

El examen final deberá comprobar la comprensión global del curso y no
limitarse a reproducir preguntas idénticas a las de las evaluaciones
anteriores cuando existan otras preguntas adecuadas en los bancos.

### 7.5. Puntuación y aprobado

Las 20 preguntas tendrán el mismo peso.

El resultado se calculará mediante la siguiente fórmula:

**Porcentaje obtenido = (respuestas correctas / 20) × 100**

El porcentaje mínimo de aprobado será el mismo que se haya establecido
para las evaluaciones de las lecciones, salvo indicación expresa del
usuario.

Con un porcentaje predeterminado del 60 %, el alumno deberá responder
correctamente al menos 12 de las 20 preguntas.

### 7.6. Resultado y repetición

Al finalizar el examen, el alumno visualizará:

-   Número de respuestas correctas.
-   Número de respuestas incorrectas.
-   Porcentaje obtenido.
-   Resultado de aprobado o no aprobado.
-   Corrección y explicación de las respuestas.

Si no lo supera, podrá repetirlo. En cada intento se seleccionará una
nueva combinación de preguntas del banco global, procurando mantener la
representación equilibrada de todas las lecciones.

------------------------------------------------------------------------

## 8. Condiciones para considerar completado el curso

Para que el curso se considere superado, el alumno deberá cumplir las
dos condiciones siguientes:

1.  Haber aprobado la evaluación de cada una de las lecciones.
2.  Haber aprobado el examen final.

Completar o consultar los contenidos no será suficiente para considerar
superado el curso.

La plantilla deberá diferenciar claramente estos estados:

-   **Pendiente:** el alumno todavía no ha realizado la evaluación
    correspondiente.
-   **En curso:** el alumno ha comenzado la lección o evaluación, pero
    no la ha completado.
-   **No superado:** el alumno ha realizado la evaluación, pero no ha
    alcanzado el porcentaje mínimo.
-   **Superado:** el alumno ha alcanzado o superado el porcentaje
    mínimo.
-   **Curso completado:** todas las evaluaciones de las lecciones y el
    examen final están aprobados.

La pantalla final del curso deberá mostrar claramente si el alumno lo ha
superado o si todavía tiene evaluaciones pendientes.

La plantilla no deberá incluir diplomas, certificados ni procesos
posteriores a la finalización académica del curso.

------------------------------------------------------------------------

## 9. Navegación y experiencia del alumno

Todos los cursos deberán utilizar un sistema de navegación uniforme.

### 9.1. Elementos de navegación

Se incluirán:

-   Menú o índice de lecciones.
-   Botón para avanzar.
-   Botón para retroceder.
-   Indicador de la lección actual.
-   Indicador de progreso general.
-   Identificación de las lecciones completadas.
-   Acceso a las evaluaciones correspondientes.
-   Acceso al examen final cuando proceda.

### 9.2. Claridad de la navegación

El alumno deberá saber en todo momento:

-   En qué parte del curso se encuentra.
-   Qué contenido está estudiando.
-   Qué lecciones ha completado.
-   Qué evaluaciones tiene pendientes.
-   Qué evaluaciones ha aprobado.
-   Qué debe hacer para continuar.

Los botones y controles deberán utilizar textos claros y mantener
siempre el mismo comportamiento.

### 9.3. Conservación del progreso

El curso deberá permitir que el alumno interrumpa su realización y pueda
continuar posteriormente desde el punto que corresponda.

Se deberá conservar, en la medida que permita el estándar de
distribución utilizado:

-   La posición alcanzada.
-   Las lecciones consultadas.
-   Las lecciones completadas.
-   El estado de las evaluaciones.
-   Las puntuaciones obtenidas.
-   El estado del examen final.
-   El estado global del curso.

La recuperación del progreso deberá probarse antes de dar por terminado
el paquete SCORM.

------------------------------------------------------------------------

## 10. Diseño visual de la plantilla

Todos los cursos deberán compartir una identidad visual homogénea y
profesional.

Como todavía no se ha proporcionado una identidad corporativa concreta,
la plantilla deberá utilizar inicialmente un diseño neutro, moderno y
fácilmente adaptable.

### 10.1. Estilo general

El diseño deberá transmitir:

-   Profesionalidad.
-   Claridad.
-   Orden.
-   Modernidad.
-   Facilidad de uso.
-   Orientación al aprendizaje.

Se evitarán las pantallas recargadas, los textos excesivamente pequeños,
las animaciones innecesarias y los elementos decorativos que distraigan.

### 10.2. Estructura visual

Se recomienda mantener una distribución común:

-   Cabecera con el título o identificación de la lección.
-   Área central para el contenido.
-   Menú de navegación accesible.
-   Indicadores de progreso.
-   Controles de navegación en posiciones consistentes.

La distribución podrá adaptarse a los diferentes tipos de contenido,
pero sin perder la coherencia visual.

### 10.3. Tipografía y legibilidad

Se deberá utilizar una tipografía clara y de fácil lectura.

Los textos deberán presentar:

-   Jerarquía visual entre títulos y párrafos.
-   Tamaño adecuado.
-   Espaciado suficiente.
-   Párrafos de longitud moderada.
-   Listas cuando faciliten la comprensión.
-   Contraste suficiente entre texto y fondo.

### 10.4. Colores y elementos gráficos

La plantilla utilizará una paleta de colores común.

Los colores deberán permitir distinguir con claridad:

-   Títulos y encabezados.
-   Contenido principal.
-   Información destacada.
-   Avisos.
-   Respuestas y resultados de evaluación.
-   Estados de aprobado y no aprobado.

Los estados no se comunicarán únicamente mediante colores: también
deberán incluir textos o indicadores comprensibles.

### 10.5. Adaptación a dispositivos

El diseño deberá adaptarse a ordenadores, tablets y teléfonos móviles.

Los contenidos, imágenes, tablas, actividades y controles deberán poder
consultarse sin que el alumno necesite desplazamientos horizontales
innecesarios o ampliaciones constantes.

------------------------------------------------------------------------

## 11. Criterios de calidad del contenido

Todos los cursos deberán cumplir unas reglas editoriales comunes.

### 11.1. Fidelidad a la documentación

-   No inventar información.
-   No alterar datos técnicos.
-   No modificar el sentido de las explicaciones originales.
-   No presentar como hechos las suposiciones.
-   Mantener los términos específicos de la materia.
-   Señalar las contradicciones relevantes entre documentos.
-   No añadir referencias o fuentes inexistentes.

Cuando sea necesario aclarar un concepto, la explicación deberá ser
coherente con la documentación de origen.

### 11.2. Calidad didáctica

-   Explicar los conceptos antes de utilizarlos en ejemplos o
    evaluaciones.
-   Presentar la información en una secuencia lógica.
-   Evitar repeticiones innecesarias.
-   Utilizar ejemplos relevantes.
-   Diferenciar los conceptos que puedan confundirse.
-   Destacar los conocimientos esenciales.
-   Mantener una profundidad suficiente para preparar al alumno para las
    evaluaciones.

### 11.3. Calidad de las preguntas

Las preguntas deberán:

-   Tener una única respuesta correcta.
-   Poder responderse a partir de los contenidos de la lección o del
    curso.
-   Evaluar conocimientos relevantes.
-   Evitar ambigüedades.
-   Evitar pistas involuntarias.
-   No repetir innecesariamente la misma pregunta.
-   Mantener una dificultad razonable.
-   Utilizar distractores plausibles.
-   Cubrir de forma equilibrada los contenidos.

No se deberán crear preguntas cuya respuesta dependa de información que
no aparezca explicada en el material formativo.

### 11.4. Corrección lingüística

Todo el curso se redactará en español correcto.

Se mantendrá un estilo uniforme, con terminología consistente y sin
errores ortográficos o gramaticales.

Se evitarán traducciones literales poco naturales, expresiones
innecesariamente complejas y cambios injustificados de tratamiento al
alumno.

------------------------------------------------------------------------

## 12. Exportación del curso

El resultado final deberá ser **un único paquete SCORM que contenga el
curso completo**.

No se generará un paquete independiente por cada lección.

El paquete deberá incluir:

-   La portada y presentación.
-   Todas las lecciones.
-   Los recursos visuales y didácticos.
-   Los bancos de preguntas.
-   Las evaluaciones de cada lección.
-   El examen final.
-   Los criterios de puntuación.
-   La navegación.
-   La conservación del progreso.
-   La información necesaria para comunicar el estado y los resultados
    del curso.

La exportación deberá respetar la estructura y el comportamiento
definidos en esta plantilla.

Antes de entregar el paquete, se comprobará que:

1.  El paquete se ha generado correctamente.
2.  Todas las lecciones están incluidas.
3.  Todos los recursos utilizados están disponibles.
4.  Cada lección contiene su banco de 20 preguntas.
5.  Cada evaluación presenta 10 preguntas.
6.  El examen final contiene 20 preguntas.
7.  Los porcentajes de aprobado son correctos.
8.  Las respuestas se corrigen correctamente.
9.  El estado de aprobado o no aprobado se calcula correctamente.
10. El curso solo se considera superado cuando se cumplen todas las
    condiciones.
11. La navegación funciona de principio a fin.
12. El progreso puede conservarse y recuperarse.
13. El paquete puede abrirse y ejecutarse como curso SCORM.

------------------------------------------------------------------------

## 13. Parámetros que se definirán al crear cada curso

La plantilla establecerá unos valores generales y permitirá indicar los
datos particulares de cada curso.

  -----------------------------------------------------------------------
  Parámetro                           Valor o criterio
  ----------------------------------- -----------------------------------
  Título del curso                    Proporcionado por el usuario o
                                      propuesto a partir de los
                                      documentos.

  Documentos de origen                PDF, Word o Markdown.

  Número de lecciones                 Una por cada documento, como
                                      criterio general.

  Orden de las lecciones              El orden de los documentos, salvo
                                      indicación distinta.

  Banco de preguntas por lección      20\.

  Preguntas por evaluación de lección 10\.

  Opciones por pregunta               4\.

  Respuestas correctas por pregunta   1\.

  Examen final                        20 preguntas.

  Origen del examen final             Bancos de preguntas de todas las
                                      lecciones.

  Porcentaje mínimo para aprobar      60 % por defecto.

  Configuración del aprobado          Se preguntará al usuario si no lo
                                      ha indicado.

  Intentos de las evaluaciones        Sin límite por defecto.

  Orden de preguntas                  Aleatorio.

  Orden de respuestas                 Aleatorio.

  Retroalimentación                   Explicación de las respuestas.

  Condición de superación             Aprobar todas las evaluaciones y el
                                      examen final.

  Diseño visual                       Plantilla común para todos los
                                      cursos.

  Resultado                           Un único paquete SCORM.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 14. Lista de comprobación de cada curso generado

Antes de considerar terminado un curso, deberá verificarse la siguiente
lista.

### Estructura

-   [ ] Tiene título y portada.
-   [ ] Incluye una presentación general.
-   [ ] Incluye objetivos de aprendizaje.
-   [ ] Incluye instrucciones para el alumno.
-   [ ] Tiene un índice de lecciones.
-   [ ] Todas las lecciones están en el orden previsto.
-   [ ] Todas las lecciones tienen introducción.
-   [ ] Todas las lecciones desarrollan sus contenidos.
-   [ ] Todas las lecciones incluyen un resumen.

### Evaluaciones de las lecciones

-   [ ] Cada lección tiene un banco de 20 preguntas.
-   [ ] Cada pregunta tiene cuatro opciones.
-   [ ] Cada pregunta tiene una única respuesta correcta.
-   [ ] Las preguntas están relacionadas con el contenido de su lección.
-   [ ] Cada lección tiene un examen de 10 preguntas.
-   [ ] Las preguntas se seleccionan aleatoriamente.
-   [ ] La puntuación se calcula correctamente.
-   [ ] El porcentaje mínimo de aprobado es correcto.
-   [ ] Se muestra el resultado del examen.
-   [ ] Se proporciona retroalimentación.
-   [ ] Se permite repetir las evaluaciones no superadas.

### Examen final

-   [ ] Existe un examen final.
-   [ ] Contiene 20 preguntas.
-   [ ] Las preguntas proceden de los bancos de las lecciones.
-   [ ] Se representan todas las lecciones de forma equilibrada, cuando
    sea posible.
-   [ ] Cada pregunta tiene cuatro opciones.
-   [ ] Cada pregunta tiene una única respuesta correcta.
-   [ ] La puntuación se calcula correctamente.
-   [ ] El porcentaje mínimo de aprobado es correcto.
-   [ ] Se muestra el resultado y la retroalimentación.
-   [ ] Se permite repetir el examen.

### Finalización y navegación

-   [ ] El curso diferencia las lecciones pendientes y superadas.
-   [ ] No se considera superado si queda alguna evaluación sin aprobar.
-   [ ] No se considera superado si el examen final está suspendido.
-   [ ] Se muestra claramente el estado final.
-   [ ] La navegación funciona correctamente.
-   [ ] El progreso se conserva y se puede recuperar.

### Presentación y exportación

-   [ ] Se mantiene la identidad visual de la plantilla.
-   [ ] Los textos son legibles.
-   [ ] Los recursos visuales funcionan.
-   [ ] El diseño se adapta a distintos dispositivos.
-   [ ] El curso completo está incluido en un único paquete.
-   [ ] El paquete SCORM se genera correctamente.
-   [ ] Se ha probado el funcionamiento del paquete.
-   [ ] Se han comprobado las puntuaciones y los estados comunicados por
    el curso.

------------------------------------------------------------------------

## 15. Resultado esperado

La plantilla maestra deberá permitir crear cursos de diferentes
temáticas manteniendo siempre la misma estructura y los mismos criterios
de calidad.

El usuario únicamente tendrá que proporcionar los documentos de las
lecciones y el título del curso, además de indicar el porcentaje mínimo
para aprobar si desea utilizar uno diferente del 60 % predeterminado.

A partir de esa información, todos los cursos deberán incluir:

-   Una presentación inicial.
-   Una estructura de lecciones basada en los documentos proporcionados.
-   Contenidos formativos desarrollados y organizados didácticamente.
-   Recursos visuales y elementos de apoyo cuando sean necesarios.
-   Un banco de 20 preguntas por lección.
-   Un examen de 10 preguntas al final de cada lección.
-   Un examen final de 20 preguntas basado en el conjunto de bancos.
-   Cuatro opciones y una respuesta correcta por pregunta.
-   Selección aleatoria de preguntas.
-   Corrección y retroalimentación.
-   Un porcentaje de aprobado configurable, del 60 % por defecto.
-   Seguimiento del progreso.
-   Una condición de superación que exija aprobar todas las evaluaciones
    y el examen final.
-   Un diseño visual homogéneo.
-   Un único paquete SCORM con todo el curso.

**El criterio fundamental es que todos los cursos generados deben
parecer parte de una misma colección formativa, compartir la misma
estructura y experiencia de aprendizaje, y diferenciarse únicamente por
su temática, sus contenidos y sus recursos específicos.**
