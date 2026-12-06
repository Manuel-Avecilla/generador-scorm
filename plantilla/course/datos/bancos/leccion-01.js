/**
 * Banco de preguntas · Lección 01 · Organización de archivos y carpetas
 * Fuente: course/references/converted/01-organizacion-de-archivos.md
 *
 * Formato de cada pregunta:
 *   id, enunciado, opciones (4), correcta (índice 0-3), explicacion,
 *   referencia: { apartado, slideId }
 */
export default [
    {
        id: 'l01-p01',
        enunciado: 'Según la guía interna, ¿en cuánto tiempo debe poder localizar cualquier documento de trabajo un miembro del equipo que conozca las normas?',
        opciones: ['En menos de un minuto', 'En menos de cinco minutos', 'En menos de quince minutos', 'En el mismo día de trabajo'],
        correcta: 0,
        explicacion: 'La guía establece que todo documento de trabajo debe poder localizarse en menos de un minuto por cualquier persona del equipo que conozca las normas.',
        referencia: { apartado: 'Por qué organizar los archivos', slideId: 'l01-contenido-01' }
    },
    {
        id: 'l01-p02',
        enunciado: '¿Cómo llama la guía al problema de tener archivos llamados «final», «final2» o «definitivo» sin saber cuál es el válido?',
        opciones: ['Duplicados', 'Información aislada', 'Versiones confusas', 'Rutas demasiado largas'],
        correcta: 2,
        explicacion: 'Las versiones confusas aparecen cuando varios archivos se llaman «final», «final2» o «definitivo» sin indicar cuál es el válido.',
        referencia: { apartado: 'Por qué organizar los archivos', slideId: 'l01-contenido-01' }
    },
    {
        id: 'l01-p03',
        enunciado: '¿Qué problema de organización describe la situación de un documento guardado solo en el equipo personal, al que el resto del equipo no puede acceder?',
        opciones: ['Duplicados', 'Información aislada', 'Versiones confusas', 'Falta de mantenimiento'],
        correcta: 1,
        explicacion: 'La información aislada corresponde a documentos guardados solo en el equipo personal, inaccesibles para el resto del equipo.',
        referencia: { apartado: 'Por qué organizar los archivos', slideId: 'l01-contenido-01' }
    },
    {
        id: 'l01-p04',
        enunciado: '¿Con qué criterio se organiza la estructura de carpetas según la guía?',
        opciones: ['Por persona responsable', 'Por tipo de archivo', 'Por año de creación', 'Por proyecto o área de trabajo'],
        correcta: 3,
        explicacion: 'La estructura de carpetas se organiza por proyecto o área de trabajo, no por persona.',
        referencia: { apartado: 'Estructura de carpetas', slideId: 'l01-contenido-02' }
    },
    {
        id: 'l01-p05',
        enunciado: '¿En qué subcarpeta de un proyecto se guardan los documentos que todavía están en elaboración?',
        opciones: ['01_Documentacion', '02_Trabajo', '03_Entregado', '04_Archivo'],
        correcta: 1,
        explicacion: 'La subcarpeta 02_Trabajo contiene los documentos en elaboración.',
        referencia: { apartado: 'Estructura de carpetas', slideId: 'l01-contenido-02' }
    },
    {
        id: 'l01-p06',
        enunciado: 'Has recibido de un cliente un documento de referencia para un proyecto. ¿En qué subcarpeta debe guardarse?',
        opciones: ['02_Trabajo', '03_Entregado', '01_Documentacion', '04_Archivo'],
        correcta: 2,
        explicacion: 'Los documentos de referencia recibidos se guardan en 01_Documentacion.',
        referencia: { apartado: 'Estructura de carpetas', slideId: 'l01-contenido-02' }
    },
    {
        id: 'l01-p07',
        enunciado: '¿Qué contiene la subcarpeta 03_Entregado?',
        opciones: ['Las versiones enviadas o aprobadas', 'Los documentos de referencia recibidos', 'El material que ya no se usa', 'Las copias de seguridad nocturnas'],
        correcta: 0,
        explicacion: 'En 03_Entregado se guardan las versiones enviadas o aprobadas.',
        referencia: { apartado: 'Estructura de carpetas', slideId: 'l01-contenido-02' }
    },
    {
        id: 'l01-p08',
        enunciado: '¿Cuántos niveles de profundidad de carpetas recomienda no superar la guía?',
        opciones: ['Dos niveles', 'Tres niveles', 'Seis niveles', 'Cuatro niveles'],
        correcta: 3,
        explicacion: 'La guía recomienda no superar cuatro niveles de profundidad, porque las rutas largas dificultan la navegación y pueden provocar errores al copiar archivos.',
        referencia: { apartado: 'Estructura de carpetas', slideId: 'l01-contenido-02' }
    },
    {
        id: 'l01-p09',
        enunciado: '¿Cuál de estos nombres de archivo sigue el patrón establecido por la guía?',
        opciones: ['Presupuesto catálogo final.xlsx', '20240315_Catalogo_Presupuesto_v03.xlsx', 'Catalogo_Presupuesto_15-03-2024.xlsx', '2024_Catálogo Presupuesto v3.xlsx'],
        correcta: 1,
        explicacion: 'El patrón es AAAAMMDD_Proyecto_Descripcion_vNN: fecha al principio, guiones bajos, sin espacios ni tildes y versión con v y dos cifras.',
        referencia: { apartado: 'Nombres de archivo', slideId: 'l01-contenido-03' }
    },
    {
        id: 'l01-p10',
        enunciado: '¿Por qué la fecha se escribe al principio del nombre y en formato AAAAMMDD?',
        opciones: ['Porque así los archivos se ordenan cronológicamente de forma automática', 'Porque es el formato que exige la copia de seguridad', 'Porque así el nombre ocupa menos caracteres', 'Porque permite saber quién creó el archivo'],
        correcta: 0,
        explicacion: 'Con la fecha al principio en formato año, mes y día, los archivos se ordenan cronológicamente de forma automática.',
        referencia: { apartado: 'Nombres de archivo', slideId: 'l01-contenido-03' }
    },
    {
        id: 'l01-p11',
        enunciado: '¿Cómo se indica la versión de un documento en el nombre del archivo?',
        opciones: ['Con la palabra «final» o «definitivo»', 'Con la fecha de la última modificación', 'Con la letra v y dos cifras, por ejemplo v02', 'Con las iniciales de la persona que lo editó'],
        correcta: 2,
        explicacion: 'La versión se indica con la letra v y dos cifras (v01, v02…). La palabra «final» no se utiliza.',
        referencia: { apartado: 'Nombres de archivo', slideId: 'l01-contenido-03' }
    },
    {
        id: 'l01-p12',
        enunciado: '¿Qué carácter se usa para separar las palabras en el nombre de un archivo?',
        opciones: ['El espacio en blanco', 'La barra inclinada', 'El punto', 'El guion bajo'],
        correcta: 3,
        explicacion: 'Se evitan los espacios y los caracteres especiales; para separar palabras se usa el guion bajo.',
        referencia: { apartado: 'Nombres de archivo', slideId: 'l01-contenido-03' }
    },
    {
        id: 'l01-p13',
        enunciado: '¿Cuál de los siguientes elementos debe evitarse en los nombres de archivo?',
        opciones: ['Los números', 'Las tildes y la ñ', 'Las letras mayúsculas', 'El guion bajo'],
        correcta: 1,
        explicacion: 'La guía indica que se eviten los espacios, las tildes, la ñ y los caracteres especiales como /, ? o *.',
        referencia: { apartado: 'Nombres de archivo', slideId: 'l01-contenido-03' }
    },
    {
        id: 'l01-p14',
        enunciado: '¿Qué extensión debe tener la descripción dentro del nombre de un archivo?',
        opciones: ['Dos o tres palabras que identifiquen el contenido', 'Una frase completa que resuma el documento', 'Solo el nombre del cliente', 'Un código numérico sin palabras'],
        correcta: 0,
        explicacion: 'La descripción debe ser breve: dos o tres palabras que identifiquen el contenido.',
        referencia: { apartado: 'Nombres de archivo', slideId: 'l01-contenido-03' }
    },
    {
        id: 'l01-p15',
        enunciado: 'Has hecho cambios importantes en el documento compartido «..._v03». ¿Qué debes hacer según la guía?',
        opciones: ['Sobrescribir la versión v03', 'Guardarlo como v03_final', 'Guardarlo como una nueva versión, v04', 'Enviar una copia por correo a cada compañero'],
        correcta: 2,
        explicacion: 'Cada cambio importante se guarda como una nueva versión incrementando el número, por ejemplo de v03 a v04.',
        referencia: { apartado: 'Control de versiones', slideId: 'l01-contenido-04' }
    },
    {
        id: 'l01-p16',
        enunciado: '¿Cuántas versiones vigentes de un documento deben existir en la carpeta 02_Trabajo?',
        opciones: ['Todas las versiones anteriores', 'Una sola versión vigente', 'Las dos últimas versiones', 'Una versión por cada persona que lo edita'],
        correcta: 1,
        explicacion: 'Solo debe existir una versión vigente de cada documento en 02_Trabajo; las anteriores pasan a 04_Archivo cuando se entrega.',
        referencia: { apartado: 'Control de versiones', slideId: 'l01-contenido-04' }
    },
    {
        id: 'l01-p17',
        enunciado: 'Dos personas necesitan editar el mismo documento. ¿Qué recomienda la guía?',
        opciones: ['Intercambiar copias por correo electrónico', 'Que cada persona trabaje en una copia en su escritorio', 'Turnarse guardando una versión «final» cada día', 'Trabajar sobre el archivo compartido en la nube'],
        correcta: 3,
        explicacion: 'Si dos personas necesitan editar el mismo documento, se trabaja sobre el archivo compartido en la nube en lugar de intercambiar copias por correo.',
        referencia: { apartado: 'Control de versiones', slideId: 'l01-contenido-04' }
    },
    {
        id: 'l01-p18',
        enunciado: '¿Dónde deben guardarse los documentos de trabajo?',
        opciones: ['En la unidad compartida del equipo', 'En el escritorio del equipo personal', 'En la carpeta de descargas', 'En una memoria USB personal'],
        correcta: 0,
        explicacion: 'Los documentos se guardan en la unidad compartida del equipo, que realiza una copia de seguridad automática cada noche.',
        referencia: { apartado: 'Almacenamiento y copias de seguridad', slideId: 'l01-contenido-04' }
    },
    {
        id: 'l01-p19',
        enunciado: '¿Qué establece la regla 3-2-1 para la información crítica?',
        opciones: ['Tres carpetas, dos niveles y un responsable', 'Tres copias, en dos soportes diferentes, una fuera de la oficina', 'Tres versiones, dos revisiones y una entrega', 'Tres días de conservación, dos copias y un archivo'],
        correcta: 1,
        explicacion: 'La regla 3-2-1 consiste en tener tres copias de los datos, en dos soportes diferentes, una de ellas fuera de la oficina.',
        referencia: { apartado: 'Almacenamiento y copias de seguridad', slideId: 'l01-contenido-04' }
    },
    {
        id: 'l01-p20',
        enunciado: '¿Cuándo se realiza la revisión periódica de las carpetas de proyecto?',
        opciones: ['Cada lunes por la mañana', 'Al terminar cada proyecto', 'El último viernes de cada mes', 'Una vez al trimestre'],
        correcta: 2,
        explicacion: 'El último viernes de cada mes cada persona revisa sus carpetas, una tarea que no debería llevar más de 15 minutos.',
        referencia: { apartado: 'Mantenimiento periódico', slideId: 'l01-contenido-04' }
    }
];
