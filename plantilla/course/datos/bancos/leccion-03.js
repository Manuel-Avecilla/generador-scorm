/**
 * Banco de preguntas · Lección 03 · Seguridad básica de la información
 * Fuente: course/references/converted/03-seguridad-de-la-informacion.md
 */
export default [
    {
        id: 'l03-p01',
        enunciado: '¿Qué propiedad de la información garantiza que solo accedan a ella las personas autorizadas?',
        opciones: ['Integridad', 'Disponibilidad', 'Confidencialidad', 'Trazabilidad'],
        correcta: 2,
        explicacion: 'La confidencialidad garantiza que solo acceden a la información las personas autorizadas.',
        referencia: { apartado: 'Principios de la seguridad de la información', slideId: 'l03-contenido-01' }
    },
    {
        id: 'l03-p02',
        enunciado: 'Un documento se ha modificado sin autorización. ¿Qué propiedad de la información se ha visto afectada?',
        opciones: ['La integridad', 'La disponibilidad', 'La confidencialidad', 'La autenticidad'],
        correcta: 0,
        explicacion: 'La integridad exige que la información sea exacta y no se modifique sin autorización.',
        referencia: { apartado: 'Principios de la seguridad de la información', slideId: 'l03-contenido-01' }
    },
    {
        id: 'l03-p03',
        enunciado: '¿Qué propiedad garantiza que la información esté accesible cuando se necesita?',
        opciones: ['La confidencialidad', 'La integridad', 'La privacidad', 'La disponibilidad'],
        correcta: 3,
        explicacion: 'La disponibilidad garantiza que la información esté accesible cuando se necesita.',
        referencia: { apartado: 'Principios de la seguridad de la información', slideId: 'l03-contenido-01' }
    },
    {
        id: 'l03-p04',
        enunciado: 'Según la guía, ¿cuál es la causa de la mayoría de los incidentes de seguridad?',
        opciones: ['Los fallos del hardware', 'Los errores humanos o los engaños', 'Los cortes de suministro eléctrico', 'Los virus incluidos en el software comercial'],
        correcta: 1,
        explicacion: 'La mayoría de los incidentes se producen por errores humanos o engaños; por eso las buenas prácticas de cada persona son la primera línea de defensa.',
        referencia: { apartado: 'Principios de la seguridad de la información', slideId: 'l03-contenido-01' }
    },
    {
        id: 'l03-p05',
        enunciado: '¿Cuántos caracteres debe tener como mínimo una contraseña segura?',
        opciones: ['6 caracteres', '8 caracteres', '12 caracteres', '20 caracteres'],
        correcta: 2,
        explicacion: 'Una contraseña segura tiene al menos 12 caracteres.',
        referencia: { apartado: 'Contraseñas', slideId: 'l03-contenido-02' }
    },
    {
        id: 'l03-p06',
        enunciado: '¿Cuál de estas prácticas sobre contraseñas es correcta según la guía?',
        opciones: ['Usar una contraseña diferente para cada servicio', 'Usar la misma contraseña robusta en todos los servicios', 'Incluir la fecha de nacimiento para recordarla', 'Apuntarla en un papel guardado en el cajón'],
        correcta: 0,
        explicacion: 'La contraseña debe ser diferente para cada servicio y nunca se reutiliza.',
        referencia: { apartado: 'Contraseñas', slideId: 'l03-contenido-02' }
    },
    {
        id: 'l03-p07',
        enunciado: '¿Qué herramienta recomienda la guía para recordar muchas contraseñas distintas?',
        opciones: ['Una hoja de cálculo protegida', 'El gestor de contraseñas corporativo', 'Las notas del teléfono móvil', 'El navegador de cualquier equipo'],
        correcta: 1,
        explicacion: 'Para recordar muchas contraseñas distintas se utiliza el gestor de contraseñas corporativo.',
        referencia: { apartado: 'Contraseñas', slideId: 'l03-contenido-02' }
    },
    {
        id: 'l03-p08',
        enunciado: 'Alguien que dice ser del departamento de soporte te pide tu contraseña para resolver una incidencia. ¿Qué debes saber?',
        opciones: ['Que puedes dársela si la cambias después', 'Que debes enviarla por correo cifrado', 'Que soporte nunca solicitará tu contraseña', 'Que solo puedes dársela por teléfono'],
        correcta: 2,
        explicacion: 'Las contraseñas no se comparten con nadie, ni siquiera con el departamento de soporte, que nunca las solicitará.',
        referencia: { apartado: 'Contraseñas', slideId: 'l03-contenido-02' }
    },
    {
        id: 'l03-p09',
        enunciado: '¿Qué añade la verificación en dos pasos a la contraseña?',
        opciones: ['Una pregunta de seguridad sobre datos personales del usuario', 'Una segunda contraseña más larga que la primera', 'Un segundo factor, como un código temporal en el móvil', 'Un cambio obligatorio de la contraseña cada mes'],
        correcta: 2,
        explicacion: 'La verificación en dos pasos añade un segundo factor, normalmente un código temporal generado en el teléfono móvil.',
        referencia: { apartado: 'Verificación en dos pasos', slideId: 'l03-contenido-02' }
    },
    {
        id: 'l03-p10',
        enunciado: '¿En qué servicios es obligatoria la verificación en dos pasos según la guía?',
        opciones: ['En el correo electrónico y en el acceso remoto', 'Solo en la unidad compartida', 'Solo en las aplicaciones de nóminas', 'En las cuentas personales de redes sociales'],
        correcta: 0,
        explicacion: 'La verificación en dos pasos es obligatoria en el correo electrónico y en el acceso remoto.',
        referencia: { apartado: 'Verificación en dos pasos', slideId: 'l03-contenido-02' }
    },
    {
        id: 'l03-p11',
        enunciado: 'Si alguien obtiene tu contraseña pero tienes activada la verificación en dos pasos, ¿qué ocurre?',
        opciones: ['Puede acceder, pero solo durante un día', 'No puede acceder a la cuenta sin el segundo factor', 'Puede acceder si conoce tu nombre de usuario', 'La cuenta se elimina automáticamente'],
        correcta: 1,
        explicacion: 'Aunque alguien obtenga la contraseña, no puede acceder a la cuenta sin el segundo factor.',
        referencia: { apartado: 'Verificación en dos pasos', slideId: 'l03-contenido-02' }
    },
    {
        id: 'l03-p12',
        enunciado: '¿Qué es el phishing?',
        opciones: ['Un tipo de copia de seguridad que se guarda automáticamente en la nube', 'Un programa que detecta y bloquea los correos no deseados antes de recibirlos', 'Un fallo técnico del servidor de correo que provoca la pérdida de mensajes', 'Un engaño para que la persona revele datos, abra un archivo malicioso o haga un pago'],
        correcta: 3,
        explicacion: 'El phishing es un engaño que intenta conseguir que la persona revele datos, abra un archivo malicioso o haga un pago.',
        referencia: { apartado: 'Correos fraudulentos (phishing)', slideId: 'l03-contenido-03' }
    },
    {
        id: 'l03-p13',
        enunciado: 'Un correo dice: «Su cuenta se bloqueará hoy si no confirma sus datos». ¿Qué señal de alerta presenta?',
        opciones: ['Urgencia o amenazas', 'Remitente sospechoso', 'Petición de compra de tarjetas regalo', 'Adjunto demasiado grande'],
        correcta: 0,
        explicacion: 'La urgencia y las amenazas, como «su cuenta se bloqueará hoy», son una señal de alerta habitual del phishing.',
        referencia: { apartado: 'Correos fraudulentos (phishing)', slideId: 'l03-contenido-03' }
    },
    {
        id: 'l03-p14',
        enunciado: '¿Cómo puedes comprobar si un enlace lleva realmente a donde dice?',
        opciones: ['Haciendo clic en el enlace para ver qué página se abre', 'Pasando el ratón por encima para ver la dirección real', 'Reenviando el correo a un compañero para que lo revise', 'Respondiendo al remitente para preguntarle por el enlace'],
        correcta: 1,
        explicacion: 'Al pasar el ratón por encima del enlace se ve la dirección real; si no coincide con la que aparenta, es una señal de alerta.',
        referencia: { apartado: 'Correos fraudulentos (phishing)', slideId: 'l03-contenido-03' }
    },
    {
        id: 'l03-p15',
        enunciado: 'Recibes un correo en el que un supuesto proveedor pide cambiar el número de cuenta bancaria para sus pagos. ¿Qué señal de alerta es?',
        opciones: ['Urgencia o amenazas', 'Enlace que no lleva a donde dice', 'Petición inusual', 'Adjunto con contraseña'],
        correcta: 2,
        explicacion: 'Pedir que se cambie un número de cuenta bancaria o que se compren tarjetas regalo son peticiones inusuales, otra señal de alerta.',
        referencia: { apartado: 'Correos fraudulentos (phishing)', slideId: 'l03-contenido-03' }
    },
    {
        id: 'l03-p16',
        enunciado: '¿Qué debes hacer ante un correo sospechoso?',
        opciones: ['Abrir el adjunto en un equipo aislado para comprobar si es legítimo', 'Responder al remitente pidiendo que confirme su identidad y explicaciones', 'Reenviarlo a todo el equipo como aviso para que nadie lo abra después', 'Notificarlo con el botón «Notificar phishing» y después eliminarlo'],
        correcta: 3,
        explicacion: 'No se hace clic en los enlaces ni se abren los adjuntos; se notifica con el botón «Notificar phishing» y después se elimina el mensaje.',
        referencia: { apartado: 'Correos fraudulentos (phishing)', slideId: 'l03-contenido-03' }
    },
    {
        id: 'l03-p17',
        enunciado: '¿Cuándo debe bloquearse el equipo de trabajo?',
        opciones: ['Siempre que la persona se levanta del puesto', 'Solo al terminar la jornada', 'Solo si se aleja más de 15 minutos', 'Solo cuando hay documentos abiertos'],
        correcta: 0,
        explicacion: 'El equipo se bloquea siempre que la persona se levanta del puesto, por ejemplo con Windows + L.',
        referencia: { apartado: 'El puesto de trabajo', slideId: 'l03-contenido-04' }
    },
    {
        id: 'l03-p18',
        enunciado: '¿Qué exige la política de mesa limpia?',
        opciones: ['Que no haya comida ni bebida en el puesto de trabajo durante la jornada', 'Que no queden documentos confidenciales a la vista al terminar la jornada', 'Que el escritorio del ordenador no tenga archivos guardados al terminar', 'Que el puesto de trabajo se ordene y se limpie cada viernes por la tarde'],
        correcta: 1,
        explicacion: 'La política de mesa limpia exige que al terminar la jornada no queden documentos confidenciales a la vista.',
        referencia: { apartado: 'El puesto de trabajo', slideId: 'l03-contenido-04' }
    },
    {
        id: 'l03-p19',
        enunciado: '¿Cómo deben desecharse los documentos en papel con datos confidenciales?',
        opciones: ['En la papelera de reciclaje de papel', 'Rompiéndolos a mano antes de tirarlos', 'En las destructoras de documentos', 'Archivándolos en 04_Archivo'],
        correcta: 2,
        explicacion: 'Los documentos en papel con datos confidenciales se destruyen en las destructoras de documentos, nunca en la papelera normal.',
        referencia: { apartado: 'El puesto de trabajo', slideId: 'l03-contenido-04' }
    },
    {
        id: 'l03-p20',
        enunciado: 'Has hecho clic por error en un enlace sospechoso. ¿En qué plazo debes notificarlo al equipo de seguridad?',
        opciones: ['Al final de la jornada', 'En un plazo de 24 horas', 'Solo si notas algún problema en el equipo', 'Inmediatamente y como máximo en 1 hora'],
        correcta: 3,
        explicacion: 'Cualquier incidente o sospecha se notifica inmediatamente y como máximo en 1 hora; notificar a tiempo permite limitar los daños.',
        referencia: { apartado: 'Notificación de incidentes', slideId: 'l03-contenido-04' }
    }
];
