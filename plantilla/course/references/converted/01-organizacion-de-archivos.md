# Organización de archivos y carpetas

> Documento de prueba para validar la plantilla de cursos. Su contenido es una guía interna ficticia de buenas prácticas.

## 1. Por qué organizar los archivos

Una organización coherente de archivos permite encontrar la información en menos tiempo, evita trabajar sobre versiones antiguas y facilita que otras personas del equipo continúen un trabajo. La guía interna establece que **todo documento de trabajo debe poder localizarse en menos de un minuto** por cualquier miembro del equipo que conozca las normas.

Los problemas más habituales de una mala organización son tres:

- **Duplicados:** varias copias del mismo documento en ubicaciones distintas.
- **Versiones confusas:** archivos llamados «final», «final2» o «definitivo» sin indicar cuál es el válido.
- **Información aislada:** documentos guardados solo en el equipo personal, a los que el resto del equipo no puede acceder.

## 2. Estructura de carpetas

La estructura de carpetas se organiza **por proyecto o área de trabajo**, no por persona. Dentro de cada proyecto se utilizan siempre las mismas subcarpetas:

1. `01_Documentacion`: documentos de referencia recibidos.
2. `02_Trabajo`: documentos en elaboración.
3. `03_Entregado`: versiones enviadas o aprobadas.
4. `04_Archivo`: material que ya no se usa pero debe conservarse.

La guía recomienda **no superar cuatro niveles de profundidad** de carpetas, porque las rutas largas dificultan la navegación y pueden provocar errores al copiar archivos.

## 3. Nombres de archivo

Los nombres de archivo siguen el patrón:

`AAAAMMDD_Proyecto_Descripcion_vNN`

Por ejemplo: `20240315_Catalogo_Presupuesto_v03.xlsx`.

- La **fecha al principio en formato AAAAMMDD** (año, mes y día) hace que los archivos se ordenen cronológicamente de forma automática.
- La **versión se indica con la letra v y dos cifras** (v01, v02…). La palabra «final» no se utiliza en los nombres de archivo.
- Se evitan los **espacios, las tildes, la ñ y los caracteres especiales** (como `/`, `?` o `*`); para separar palabras se usa el guion bajo.
- La descripción debe ser **breve**: dos o tres palabras que identifiquen el contenido.

## 4. Control de versiones

Cada vez que se realizan cambios importantes en un documento compartido se guarda como una **nueva versión**, incrementando el número (de v03 a v04). Las versiones anteriores se trasladan a la carpeta `04_Archivo` cuando el documento se entrega.

Solo debe existir **una versión vigente** de cada documento en la carpeta `02_Trabajo`. Si dos personas necesitan editar el mismo documento, se trabaja sobre el archivo compartido en la nube en lugar de intercambiar copias por correo.

## 5. Almacenamiento y copias de seguridad

Los documentos de trabajo se guardan en la **unidad compartida del equipo**, nunca solo en el escritorio o en la carpeta de descargas del equipo personal. La unidad compartida realiza una **copia de seguridad automática cada noche**.

La guía aplica la **regla 3-2-1** para la información crítica: tres copias de los datos, en dos soportes diferentes, una de ellas fuera de la oficina.

## 6. Mantenimiento periódico

El **último viernes de cada mes** cada persona revisa sus carpetas de proyecto para eliminar duplicados, mover al archivo lo que ya no se usa y comprobar que los nombres siguen el patrón. Esta revisión no debería llevar más de **15 minutos**.
