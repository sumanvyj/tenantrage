import type { Messages } from './en.ts';

// AI translation (Spanish), pending review by a native speaker.
export const es: Messages = {
  meta: {
    documentTitle: 'Tenant Rage: derechos de inquilinos en California',
    description:
      'Guías gratuitas sobre los derechos de los inquilinos en California, en cinco idiomas. Responda unas preguntas para obtener un plan de acción y una carta para su propietario.',
    pageTitle: (page: string) => `${page} – Tenant Rage`,
    intakeTitle: (issue: string) => `Arme su plan: ${issue}`,
    planTitle: (issue: string) => `Su plan de acción: ${issue}`,
  },
  language: {
    label: 'Idioma',
  },
  layout: {
    skipLink: 'Saltar al contenido principal',
    methodologyLink: 'Cómo investigamos la ley',
    disclaimer:
      'Tenant Rage ofrece información legal revisada con IA, no asesoría legal. No somos su abogado. Las leyes cambian, así que consulte las fuentes oficiales o hable con un consejero de inquilinos.',
    disclaimerChecked: (date: string) => `Fuentes revisadas el ${date}.`,
  },
  content: {
    aiChecked: (date: string) =>
      `Revisada con IA el ${date}. Cada cita legal de esta guía se comparó con la fuente oficial. Ningún abogado la ha revisado. Las leyes cambian, así que lea las fuentes enlazadas o hable con un consejero de inquilinos antes de actuar.`,
    aiCheckedAndConfirmed: (checked: string, confirmed: string) =>
      `Revisada con IA el ${checked}. Cada cita legal de esta guía se comparó con la fuente oficial, y una revisión automática confirmó por última vez el ${confirmed} que las citas siguen ahí. Ningún abogado la ha revisado. Las leyes cambian, así que lea las fuentes enlazadas o hable con un consejero de inquilinos antes de actuar.`,
    stale: (date: string) =>
      `Esta guía puede estar desactualizada. Sus fuentes se revisaron por última vez el ${date}, hace más de tres meses, y ningún abogado la ha revisado. Las leyes cambian, así que consulte las fuentes enlazadas o hable con un consejero de inquilinos antes de actuar.`,
    englishOnly: 'Por ahora, esta guía solo está en inglés.',
    unreviewed:
      'Esta guía fue traducida con IA y ninguna persona la ha revisado. Si algo no le parece claro, consulte la versión en inglés.',
  },
  places: {
    name: { CA: 'California', SF: 'San Francisco' },
    title: {
      CA: 'Derechos de los inquilinos en California',
      SF: 'Derechos de los inquilinos en San Francisco',
    },
    inCity: { SF: 'En San Francisco' },
    listTitle: 'Guías por lugar',
    cityNote:
      'Esta guía trata la ley de California. Su ciudad puede tener reglas más fuertes.',
    cityLink: { SF: 'Ver la versión de San Francisco' },
    ask: { SF: '¿Su vivienda está en San Francisco?' },
    askText: {
      SF: 'San Francisco tiene sus propias reglas y ayuda para inquilinos.',
    },
  },

  jurisdiction: {
    SF: 'Ley de San Francisco',
    CA: 'Ley de California',
  },
  categories: {
    deposits: 'Depósitos',
    rent: 'Renta',
    repairs: 'Reparaciones',
    'housing-services': 'Servicios de vivienda',
    privacy: 'Privacidad y entrada',
    harassment: 'Acoso y bloqueo de acceso',
  },
  discovery: {
    comingSoonTitle: 'Próximamente',
    comingSoon:
      'Estamos revisando nuestras primeras guías con la ley. Vuelva pronto.',
    heroLine1: 'Conozca sus derechos.',
    heroLine2: 'Hágalos valer.',
    tagline: 'Su propietario tiene abogados. Usted nos tiene a nosotros.',
    searchLabel: '¿Qué está haciendo su propietario?',
    searchPlaceholder:
      'Pruebe: se quedó con mi depósito, me quitó el estacionamiento',
    categoriesLabel: 'Categorías',
    issueCount: (n: number) => (n === 1 ? '1 problema' : `${n} problemas`),
    featuredTitle: 'Derechos que quizás no sabe que tiene',
    matchingTitle: (n: number) =>
      n === 1 ? '1 problema que coincide' : `${n} problemas que coinciden`,
    allTitle: 'Todos los problemas',
    empty: 'Todavía no hay resultados para esa búsqueda.',
    clearSearch: 'Borrar búsqueda',
    urgentBadge: 'Urgente',
  },
  detail: {
    back: '← Todos los problemas',
    urgentTitle: 'Obtenga ayuda ahora',
    urgentText:
      'Esto puede avanzar rápido. Si alguien está en peligro, busque primero ayuda de emergencia. Después, comuníquese hoy mismo con un abogado o con uno de los grupos de ayuda de abajo.',
    buildTitle: 'Arme su plan.',
    buildText:
      'Responda algunas preguntas y prepararemos sus próximos pasos y una carta para su propietario.',
    buildButton: 'Arme su plan',
    eligibilityTitle: 'Cuándo puede aplicarse',
    exceptionsTitle: 'Excepciones',
    stepsTitle: 'Lo que puede hacer',
    planSteps:
      'Su plan muestra solo los pasos que corresponden a sus respuestas.',
    evidenceTitle: 'Pruebas que debe guardar',
    helpTitle: 'Dónde obtener ayuda',
    relatedTitle: 'Guías relacionadas',
    lawTitle: 'La ley',
    checked: (date: string) => `revisado el ${date}`,
    quotes: (n: number) => `Qué dice (${n === 1 ? '1 cita' : `${n} citas`})`,
  },
  intake: {
    back: '← Volver al problema',
    title: 'Arme su plan.',
    privacy:
      'Sus respuestas se quedan en este dispositivo y nunca se envían a ningún lugar. Puede borrarlas al final de esta página.',
    required: '(obligatorio)',
    fieldRequired: 'Por favor, responda esta pregunta.',
    negativeAmount: 'Escriba una cantidad de $0 o más.',
    invalidDate:
      'Escriba una fecha completa, con un año de cuatro dígitos, de 1900 en adelante.',
    futureDate: 'Esta fecha es futura. Escriba la fecha en que ocurrió.',
    yes: 'Sí',
    no: 'No',
    unsure: 'No estoy seguro/a',
    choose: 'Elija…',
    formError:
      'Por favor, responda las preguntas obligatorias marcadas arriba.',
    submit: 'Obtener mi plan de acción',
  },
  plan: {
    back: '← Editar respuestas',
    title: 'Su plan de acción',
    applicability: {
      'potentially-applicable':
        'Es posible que esta protección se aplique a usted',
      'exception-identified': 'Es posible que se aplique una excepción',
      'needs-more-information': 'Necesitamos más información',
      'not-confirmed':
        'Por ahora no podemos confirmar que esta protección se aplique a usted',
      'seek-legal-help': 'Obtenga ayuda legal ahora',
    },
    stepsTitle: 'Próximos pasos',
    evidenceTitle: 'Pruebas que debe reunir',
    letterTitle: 'Su carta',
    letterHelp:
      'Complete lo que esté entre [corchetes] antes de enviarla. Sus cambios no se guardan, así que copie la carta antes de salir.',
    letterLabel: 'Carta para su propietario',
    letterEnglishNote:
      'La carta está en inglés porque los propietarios, los tribunales y las agencias del gobierno trabajan en inglés.',
    translationTitle: 'Qué dice esta carta',
    translationNote:
      'Esta traducción le ayuda a entender la carta. Envíe la versión en inglés de arriba. Los cambios que haga arriba no aparecerán aquí.',
    copyLetter: 'Copiar carta',
    copied: 'Copiado.',
    copyLetterFailed:
      'No pudimos copiarla automáticamente. La carta está seleccionada: presione Ctrl+C (Cmd+C en Mac).',
    helpTitle: 'Dónde obtener ayuda',
    lawTitle: 'La ley',
    copyPlan: 'Copiar plan de acción',
    editAnswers: 'Editar respuestas',
    startOver: 'Empezar de nuevo',
    planCopied: 'Plan de acción copiado.',
    copyPlanFailed:
      'No pudimos copiarlo automáticamente. Seleccione el texto de esta página para copiarlo.',
    textHeading: (title: string) => `PLAN DE ACCIÓN: ${title}`,
    textSteps: 'PRÓXIMOS PASOS',
    textEvidence: 'PRUEBAS QUE DEBE REUNIR',
    textHelp: 'DÓNDE OBTENER AYUDA',
    textSources: 'FUENTES',
    textLetter: 'CARTA',
  },
  engine: {
    urgent:
      'Si alguien está en peligro, busque primero ayuda de emergencia. Es posible que esta situación también necesite ayuda legal de inmediato: comuníquese con uno de los grupos de ayuda de abajo lo antes posible.',
    noMatch:
      'Según sus respuestas, no podemos asegurar que esta protección se aplique a usted. Un consejero de inquilinos puede ayudarle a revisar su situación.',
    missingInfo: (labels: string[]) =>
      `Necesitamos más información para saber si esta protección se aplica. Por favor, responda: ${labels.join('; ')}.`,
  },
  saved: {
    openPlan: 'Abrir mi plan',
    addToCalendar: 'Agregar la fecha límite al calendario',
    unconfirmed:
      'Aún no está confirmado: complete sus respuestas para verificarlo.',
    myCases: 'Sus planes',
    addCase: 'Empezar otro plan',
    deleteCase: 'Borrar este plan',
    confirmCase:
      '¿Borrar este plan? Sus otros planes se conservan. No se puede deshacer.',
    ask: '¿Va a volver más tarde? Guarde su plan, salvo que comparta este dispositivo.',
    notNow: 'Ahora no',
    saved: 'Guardado en este dispositivo.',
    label: 'Sus respuestas guardadas',
    tab: 'Sus respuestas se conservan en esta pestaña, aunque actualice la página. Guárdelas para volver más tarde, pero no en un dispositivo compartido.',
    device:
      'Sus respuestas están guardadas en este dispositivo. Cualquier persona que lo use puede abrirlas. Safari puede borrarlas después de una semana sin visitar el sitio.',
    blocked:
      'Su navegador no permite guardar sus respuestas. Se borrarán si actualiza la página.',
    keep: 'Guardar en este dispositivo',
    delete: 'Borrar todo',
    confirm: '¿Borrar todos sus planes y respuestas? No se puede deshacer.',
    deleted: 'Borradas. Este sitio no tiene ninguna de sus respuestas.',
    deleteFailed:
      'Su navegador impidió borrarlas. Borre los datos de este sitio en la configuración del navegador.',
  },
  reader: {
    complaintPlaceholder:
      'Cuéntenos qué pasó en inglés. Por ejemplo: I moved out October 15 and they still have my $2,400 deposit. There was mold too.',
    englishOnly: 'Por ahora solo podemos leer textos y cartas en inglés.',
    addLetterPhoto: 'Agregar una foto de una carta',
    unreadablePhoto:
      'No pudimos leer esa foto. Intente tomarla más cerca y con más luz.',
    readFailed:
      'No pudimos leer esa foto. Inténtelo de nuevo con una foto más clara y con buena luz.',
    reading: (percent: number) => `Leyendo… ${percent}%`,
    deviceCantRead:
      'Este dispositivo no puede leer fotos aquí. Puede escribir las respuestas.',
    photoTooLarge:
      'Esta foto es demasiado grande para leerla aquí. Pruebe con una foto más pequeña o una captura de pantalla.',
    privacy: 'Nada de lo que escriba o agregue sale de este dispositivo.',
    unsorted:
      'Todavía no pudimos relacionar esto con una guía. Agregue más detalles o elija un tema abajo.',
    matched: (topics: string[]) => `Temas encontrados: ${topics.join(', ')}`,
    noGuide: 'Todavía no tenemos una guía para esto.',
    legalAidLink: 'Busque ayuda legal gratuita en LawHelpCA',
    counselorLink: 'Hable con un consejero de la Junta de Rentas (Rent Board)',
    orSearch: 'O busque entre todos los problemas',
    photoTitle: '¿Recibió una carta de su propietario?',
    photoText:
      'Agregue una foto y buscaremos en ella respuestas para que usted las revise. La foto se queda en su dispositivo y nunca se sube a internet.',
    addPhoto: 'Agregar una foto',
    noAnswersFound:
      'No encontramos respuestas nuevas ahí. Puede completarlas abajo.',
    fromLetterTitle: 'Encontramos esto en su carta. ¿Está correcto?',
    missing: 'falta',
    changeAnswer: 'Cambiar una respuesta',
    questionsLeft: (n: number) =>
      n === 1 ? 'Solo queda 1 pregunta' : `Solo quedan ${n} preguntas`,
    checkTitle: 'Revise cada respuesta que encontramos',
    checkText:
      'Vienen de su carta o de lo que usted escribió. Solo usamos las que usted acepte.',
    useThis: 'Usar esto',
    notRight: 'No es correcto',
    yearAssumed: (year: number) => `no se indicó el año; supusimos ${year}`,
    foundAnswers: 'Encontramos algo. Revíselo arriba.',
    pasteTitle: 'O pegue el texto de la carta',
    pasteLabel: 'Texto de la carta',
    findAnswers: 'Buscar respuestas',
    copyTip:
      'Muchos teléfonos pueden copiar el texto de una foto: abra la foto, mantenga presionadas las palabras, elija Copiar y luego pegue el texto aquí.',
  },
  timeline: {
    late: (n: number) =>
      `El plazo de su propietario venció hace ${n === 1 ? '1 día' : `${n} días`}.`,
    passed: (n: number) =>
      `El plazo venció hace ${n === 1 ? '1 día' : `${n} días`}.`,
    dueToday: 'Hoy vence el plazo de su propietario.',
    left: (n: number) =>
      `A su propietario le ${n === 1 ? 'queda 1 día' : `quedan ${n} días`}.`,
    today: 'Hoy',
    ifDueToday:
      'Si este plazo se aplica, hoy vence el plazo de su propietario.',
    ifLeft: (n: number) =>
      `Si este plazo se aplica, a su propietario le ${n === 1 ? 'queda 1 día' : `quedan ${n} días`}.`,
  },
  log: {
    title: 'Lleve un registro',
    intro: 'Cada vez que pase algo, anote:',
    fields: [
      'Fecha',
      'Hora',
      'Qué pasó, en sus propias palabras',
      'Quién estaba presente',
      'Pruebas que guardó (fotos, mensajes, cartas)',
      'Qué hizo usted después',
    ],
    keep: 'Guárdelo donde solo usted pueda abrirlo, y guarde una segunda copia.',
    sheetTitle: 'Mi registro',
    copy: 'Copiar registro en blanco',
    copied:
      'Copiado. Péguelo en sus notas o en un correo electrónico para usted.',
    copyFailed:
      'No pudimos copiarlo automáticamente. El registro está seleccionado: presione Ctrl+C (Cmd+C en Mac).',
    see: 'Ver el registro en blanco',
    textLabel: 'Registro en blanco para copiar',
  },

  prompts: {
    title: 'Siga adelante con un chat de IA',
    warningTitle: 'Antes de usar un chat de IA',
    urgent:
      '¿Recibió un aviso de desalojo o documentos de la corte, o le impidieron entrar a su vivienda? No empiece aquí.',
    urgentLink: 'Obtenga ayuda hoy mismo.',
    warnings: [
      'Un chat de IA no es un abogado. Puede equivocarse aunque suene muy seguro. Compare lo que le diga con esta guía o pregunte a un consejero de inquilinos.',
      'Al pegar texto, usted envía sus palabras a la empresa de IA que elija, y esta puede guardarlas. No cuente con que el chat sea privado ni con que esté protegido como una conversación con un abogado.',
      'No incluya nombres, direcciones, números de teléfono, números de cuenta ni nada que le haya dicho un abogado. Describa las cartas con sus propias palabras en lugar de pegarlas o subirlas.',
      'Las traducciones hechas con IA pueden tener errores, sobre todo en los términos legales.',
    ],
    courts: 'Los tribunales de California dan consejos parecidos (en inglés):',
    timelineTitle: 'Ponga sus pruebas en orden',
    timelineText:
      'Copie este mensaje en un chat de IA que ya use. Le preguntará qué pasó y hará una lista por fecha con las pruebas que tiene, lista para mostrarla a un consejero de inquilinos.',
    timelineTells: [
      'Que solo ponga en orden lo que le pasó y no responda preguntas legales.',
    ],
    prepareTitle: {
      counselor: 'Prepárese para hablar con un consejero',
      'small-claims':
        'Prepárese para el Tribunal de Reclamos Menores (Small Claims Court)',
      'rent-board': 'Prepárese para hablar con la Junta de Rentas (Rent Board)',
    },
    prepareText:
      'Copie este mensaje en un chat de IA que ya use. Le hará preguntas sobre su situación y luego le dará un resumen corto, las pruebas que debe llevar y las preguntas que puede hacer.',
    prepareTells: [
      'Que reúna los datos de su caso y convierta los temas legales en preguntas, sin decirle si ganaría.',
      'Que, sobre la ley, use solo esta guía y nunca calcule una fecha límite.',
    ],
    tellsTitle: 'Lo que este mensaje le indica a la IA:',
    tells: [
      'Que nunca le sugiera retener la renta ni ignorar un aviso.',
      'Que no le pida su nombre ni su dirección.',
      'Que, si usted menciona un desalojo, que le impidieron entrar a su vivienda o documentos de la corte, se detenga y le indique dónde obtener ayuda legal.',
    ],
    noInfo:
      'Estos mensajes no contienen ninguna información suya. Son iguales para todas las personas que usan esta guía.',
    englishNote:
      'Los mensajes están en inglés. Le piden a la IA que responda en español.',
    copy: 'Copiar mensaje',
    copied: 'Copiado. Péguelo en su chat de IA.',
    copyFailed:
      'No pudimos copiarlo automáticamente. El mensaje está seleccionado: presione Ctrl+C (Cmd+C en Mac).',
    see: 'Ver el mensaje',
    textLabel: 'Mensaje para copiar',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'No pudimos encontrar esa página ni esa guía.',
    link: 'Ver todos los problemas',
  },
  error: {
    title: 'Algo salió mal',
    text: 'Esta página dejó de funcionar. Sus respuestas nunca salieron de este dispositivo. Vuelva a la página de inicio para continuar.',
    link: 'Ir a la página principal',
  },
  feedback: {
    button: 'Enviar comentarios',
    title: 'Enviar comentarios',
    label: '¿Qué salió mal o qué podríamos mejorar?',
    placeholder: 'Un error, algo confuso, una página que no funciona…',
    privacyGitHub:
      'Esto abre un reporte público en GitHub que cualquiera puede leer, y necesita una cuenta gratuita de GitHub. No incluya su nombre, su dirección ni detalles de su situación.',
    includeInfo:
      'Incluir información de la página (dirección, idioma, navegador) para ayudarnos a corregir problemas',
    showInfo: 'Ver qué se incluye',
    submit: 'Continuar en GitHub',
    privacy:
      'Lo publicaremos en GitHub, donde cualquiera puede leerlo. No necesita una cuenta. No incluya su nombre, su dirección ni detalles de su situación.',
    send: 'Enviar',
    sending: 'Enviando…',
    checking: 'Verificando…',
    thanks: '¡Gracias! Recibimos sus comentarios.',
    seeIssue: 'Verlo en GitHub',
    failed: 'No pudimos enviarlo. Vuelva a intentarlo en un minuto.',
    tooMany:
      'Son muchos mensajes seguidos. Espere un minuto y vuelva a intentarlo.',
    useGitHub:
      'O publíquelo usted mismo en GitHub (necesita una cuenta de GitHub)',
    close: 'Cerrar',
  },
};
