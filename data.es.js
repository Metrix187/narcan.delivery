// narcan.delivery Spanish translation layer
//
// Two globals, both optional overlays on the English data in data.js:
//
//   window.NALOXONE_ES        per-state Spanish text, keyed by abbreviation.
//                             Every field is optional; anything missing falls
//                             back to the English value at build time. A state
//                             only gets an /es/states/<slug>/ page once it has
//                             an entry here.
//   window.NALOXONE_ES_LABELS the Spanish UI chrome (card titles, pills, etc.).
//
// To add a state: copy a block below, change the abbreviation, and translate.
// Per-state fields (all optional):
//   naloxone_legal_status, gs_scope, pharmacy_mechanism, medicaid_notes,
//   typical_cost, how, barriers,
//   community_services / mail_services  (arrays, matched to the English orgs
//                                        by position; org names stay as-is).
// Keep the plain-voice style: no em dashes, no shouty caps.

window.NALOXONE_ES = {
  "CA": {
    "naloxone_legal_status": "Protocolo de suministro por farmacéuticos",
    "gs_scope": "HSC 11376.5: quien llama y la persona con la sobredosis tienen inmunidad ante cargos por estar bajo la influencia y por posesión o parafernalia para uso personal. No cubre la venta ni manejar bajo la influencia (DUI). Dar naloxona está protegido por separado (Civil Code 1714.22).",
    "pharmacy_mechanism": "Los farmacéuticos la entregan bajo el protocolo.",
    "medicaid_notes": "Medi-Cal la cubre (copago de $0).",
    "typical_cost": "CalRx: $17.50 por paquete doble más envío; sin receta en tiendas, alrededor de $45 a $65",
    "how": "Pídela en una farmacia (pide que te la suministren bajo el protocolo) o en el departamento de salud de tu condado.",
    "barriers": "Aquí el costo casi nunca es el obstáculo: CalRx envía un paquete doble por $17.50 más envío. NEXT Distro no hace envíos dentro de San Francisco.",
    "community_services": ["Naloxona gratis al por mayor para organizaciones que califiquen", "Distribución local y capacitación"]
  },
  "AZ": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis de cargos por posesión, consumo y parafernalia de drogas (A.R.S. 13-3423). No cubre la venta ni otros delitos.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "AHCCCS (Medicaid de Arizona) la cubre sin copago.",
    "typical_cost": "Sin receta, alrededor de $45 a $65",
    "how": "Entra a cualquier farmacia y pídela. No necesitas receta.",
    "barriers": "El costo puede ser un problema si no tienes seguro; usa los programas comunitarios.",
    "community_services": ["Proporciona naloxona gratis a organizaciones comunitarias", "Naloxona gratis por correo para residentes de Arizona que no viven cerca de un sitio de alcance de SPW, más alcance en persona en 7 condados"]
  },
  "TX": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Débil: es una defensa (no inmunidad) para la primera persona que llama, por posesión de pequeñas cantidades, y no puede usarse de nuevo dentro de 18 meses. Administrar naloxona tiene una protección aparte.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "More Narcan Please cerró en febrero de 2024. Ahora Naloxone Texas (naloxonetexas.com) la envía gratis por correo y tiene 10 centros regionales; también puedes conseguirla en una farmacia bajo la orden permanente.",
    "barriers": "La inmunidad es débil y el costo puede ser una barrera.",
    "community_services": ["Distribución comunitaria", "Naloxona gratis y capacitación, pedidos por correo y 10 centros regionales"]
  },
  "FL": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la víctima del arresto por posesión o parafernalia, y de violaciones de la libertad condicional o la libertad bajo palabra (probation y parole); no cubre posesión de más de 10 gramos de ciertas drogas, distribución ni cargos por muerte por sobredosis.",
    "pharmacy_mechanism": "Los farmacéuticos la entregan a cualquier persona.",
    "medicaid_notes": "Cubierta.",
    "typical_cost": "Sin receta, alrededor de $45 a $50",
    "how": "Pídela en una farmacia bajo la orden permanente, o usa el localizador iSaveFL.",
    "barriers": "El costo puede ser un problema si no tienes seguro; usa el programa estatal.",
    "community_services": ["Herramienta de localización estatal"]
  },
  "NY": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien ayuda y a la persona con la sobredosis de cargos por posesión.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta; N-CAP te descuenta hasta $40 del copago en la farmacia (no necesitas inscribirte).",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en una farmacia o en un Registered OEND Program.",
    "barriers": "El costo; usa un programa OEND o Medicaid.",
    "community_services": ["Kits y capacitación gratis"]
  },
  "NM": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis del arresto y de cargos por posesión de drogas y parafernalia, y por violar la libertad vigilada, la libertad condicional o una orden de restricción, si la evidencia surgió de la llamada de ayuda. No cubre la venta.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta, sin copago.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Pídela gratis por correo al NMDOH, o consíguela en cualquier farmacia.",
    "barriers": "El acceso en zonas rurales es difícil; el NMDOH envía dos cajas gratis a cualquier dirección.",
    "community_services": ["Capacitación virtual gratis; pide la naloxona al inscribirte y te la envían por correo cuando termines", "Máquinas de naloxona gratis en Albuquerque, Carlsbad, Espanola, Farmington, Hobbs, Las Cruces, Las Vegas, Ruidoso, Santa Fe y Taos"]
  },
  "IL": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Inmunidad real ante el arresto, no solo una defensa en el juicio. Protege a quien llama y a la persona con la sobredosis por posesión, parafernalia y entrega de cantidades pequeñas. No aplica si la policía ya tenía motivos para detenerte o registrarte antes de la llamada.",
    "pharmacy_mechanism": "Cualquier farmacia puede entregarla bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en una farmacia, en las máquinas gratis de 6 estaciones de la CTA, en las camionetas de CRA (Chicago, entre semana) o por correo con Live4Lali.",
    "barriers": "La ley de inmunidad tiene límites de cantidad.",
    "community_services": ["Naloxona gratis y alcance comunitario"]
  },
  "CO": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis de cargos por posesión de drogas o parafernalia si se quedan en el lugar y cooperan. También protege a cualquiera que dé naloxona de buena fe, aunque esté vencida.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta, sin copago.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Pídela en una farmacia bajo la orden permanente, o en el Harm Reduction Action Center.",
    "barriers": "El acceso en zonas rurales es limitado; usa los programas por correo.",
    "community_services": ["Naloxona en las bibliotecas de Denver, en la unidad móvil Wellness Winnie y en los sitios de acceso a jeringas", "Acceso a jeringas y naloxona", "Máquina expendedora gratis las 24 horas, los 7 días, afuera del Pavilion K en el campus principal de Denver Health; usa el código que aparece en la máquina", "Máquinas expendedoras gratis las 24 horas, los 7 días, afuera de 3 estaciones de policía de Denver, sin identificación"]
  },
  "NJ": {
    "naloxone_legal_status": "Orden permanente / Naloxone365",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis del arresto y de cargos por uso, posesión y parafernalia de drogas descubiertos a raíz de la llamada, y de perder la libertad condicional o vigilada solo por eso. No cubre la venta ni otros delitos.",
    "pharmacy_mechanism": "Orden permanente y el programa Naloxone365.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Gratis (Naloxone365)",
    "how": "Consíguela gratis en una farmacia de Naloxone365 o con la NJHRC.",
    "barriers": "Hay excelente acceso gracias a Naloxone365.",
    "community_services": ["Línea de ayuda y suministro por correo"]
  },
  "GA": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la víctima de cargos por posesión de pequeñas cantidades y parafernalia; no cubre el tráfico. Quien llama debe quedarse y ayudar hasta que llegue el personal médico.",
    "pharmacy_mechanism": "Los farmacéuticos la entregan a cualquier persona.",
    "medicaid_notes": "Cubierta.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Pídela en una farmacia, búscala en el mapa de naloxona de GA Overdose Prevention (tiene quioscos abiertos las 24 horas, los 7 días) o usa su formulario de solicitud.",
    "barriers": "El acceso en zonas rurales es limitado; usa los programas por correo.",
    "community_services": ["Kits gratis por correo, más un mapa en vivo con 121 o más puntos de recogida en todo el estado, de los cuales 40 o más abren las 24 horas, los 7 días", "Narcan gratis enviado a cualquier condado de Georgia, más alcance comunitario"]
  },
  "NC": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis de cargos por posesión de pequeñas cantidades y parafernalia, pero solo si quien llama cree ser el primero en llamar al 911 y da su nombre. No aplica durante un arresto o registro con orden judicial.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela con NCHRC o en una farmacia.",
    "barriers": "El acceso en zonas rurales es limitado, pero NCHRC llega a muchos lugares.",
    "community_services": ["Kits gratis"]
  },
  "NV": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Inmunidad por posesión o uso.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en las máquinas expendedoras de Trac-B (Las Vegas) o en la farmacia.",
    "barriers": "El aislamiento en zonas rurales; ahí hace falta el pedido por correo.",
    "community_services": ["Máquinas expendedoras de reducción de daños"]
  },
  "WA": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "RCW 69.50.315: protege a quien llama y a la víctima del enjuiciamiento por posesión simple; no cubre distribución, y las pruebas se pueden usar para otros cargos.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta ~$45; gratis por correo de People's Harm Reduction Alliance",
    "how": "People's Harm Reduction Alliance la envía gratis por correo (phra.org/naloxone), puedes conseguirla en una farmacia sin receta, o busca un sitio gratis en el buscador de naloxona del estado.",
    "barriers": "El programa gratuito por correo (PHRA) es sólido.",
    "community_services": ["Mapa de sitios con naloxona gratis"]
  },
  "PA": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Inmunidad limitada frente a cargos y procesamiento por posesión de drogas para uso personal, parafernalia y algunas violaciones de libertad condicional o libertad bajo palabra, cuando alguien reporta de buena fe una sobredosis, cree razonablemente que está ocurriendo, se queda con la víctima y coopera con los socorristas. La inmunidad de la víctima depende de que quien llama cumpla esos requisitos.",
    "pharmacy_mechanism": "Orden permanente estatal y venta sin receta. Las farmacias la entregan bajo la orden permanente o la venden sin receta, y la orden permanente se puede usar para que tu seguro la cubra.",
    "medicaid_notes": "Cubierta. PA Medical Assistance (pago por servicio y atención administrada) la paga sin autorización previa y sin límite de cantidad cuando se factura bajo la orden permanente.",
    "typical_cost": "Sin receta, alrededor de $40 a $50 en efectivo por una caja de dos dosis; a menudo alrededor de $44 con un descuento tipo GoodRx.",
    "how": "Ve a una farmacia participante y usa la orden permanente estatal o cómprala sin receta; pide un kit gratis por el Mail-to-Home Naloxone Program estatal, que opera con Prevention Point Pittsburgh y NEXT Distro; o consigue naloxona sin costo en tu Overdose Prevention Program local y con otros socios comunitarios.",
    "barriers": "Las reglas de inmunidad tienen condiciones y pueden ser confusas (dependen de cómo actúe quien llama y solo cubren algunos delitos), no todas las farmacias la tienen o la promocionan, y la gente puede enfrentar estigma o no saber bien cuándo la protege la ley.",
    "community_services": ["Kits enviados a domicilio"]
  },
  "MA": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la víctima de cargos por posesión y de violaciones de libertad condicional, de condiciones previas al juicio o de libertad bajo palabra; no cubre el tráfico ni la distribución.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "MassHealth la cubre con copago de $0.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en la farmacia sin receta, o gratis por correo con You Can o NEXT Distro.",
    "barriers": "Los copagos de los seguros privados; el correo gratis (You Can o NEXT Distro) te los evita.",
    "community_services": ["Naloxona gratis del estado para que grupos comunitarios la repartan (no para pedidos individuales)", "Mapa estatal de programas locales de naloxona, con horarios y contactos"]
  },
  "VA": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Quien llama de buena fe, la persona con la sobredosis y quien da cuidados mientras otra persona busca ayuda no pueden ser arrestados ni enjuiciados por posesión, parafernalia o embriaguez en público que se descubran por eso. Debes quedarte hasta que responda la policía e identificarte ante el agente. Tampoco se puede revocar por eso la fianza ni la libertad condicional (probation o parole). No aplica durante un registro o arresto legal, ni a delitos que la ley no menciona, como la distribución.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "REVIVE! ofrece capacitación y naloxona gratis a través de los departamentos de salud locales y las CSB (encuentra la tuya en la página de REVIVE en dbhds.virginia.gov). También sirve cualquier farmacia, y nextdistro.org/virginia la envía gratis por correo.",
    "barriers": "El suroeste rural de Virginia tiene programas dedicados.",
    "community_services": ["Distribución comunitaria", "Alcance en el suroeste de VA", "Cajas expendedoras de naloxona y distribución en la calle (Roanoke, Martinsville y el condado de Henry)"]
  },
  "CT": {
    "naloxone_legal_status": "Protocolo de prescripción por farmacéuticos",
    "gs_scope": "Protege del arresto por drogas o parafernalia a quien llama, a la persona con la sobredosis y a quien pide ayuda para sí mismo, cuando buscan ayuda de buena fe. No cubre cargos no relacionados ni una orden de arresto o de registro vigente.",
    "pharmacy_mechanism": "Los farmacéuticos certificados pueden recetarla.",
    "medicaid_notes": "Cubierta (HUSKY).",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Gratis en un sitio de la lista de LiveLOUD, en la Connecticut Harm Reduction Alliance o con tu organización regional de salud conductual (RBHAO). También sin receta en la mayoría de las farmacias.",
    "barriers": "Usa el mapa del DCP (Departamento de Protección al Consumidor) para encontrar farmacéuticos certificados.",
    "community_services": ["Lista de lugares en todo Connecticut que dan naloxona gratis; llama antes para confirmar el horario y si tienen", "Naloxona gratis y servicios de jeringas en Hartford y New Haven, más alcance móvil", "Naloxona gratis y capacitación, por región"]
  },
  "MD": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis de cargos por posesión o parafernalia y de violaciones de libertad condicional; no cubre delitos graves.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid, con copago de $1.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en una farmacia o por correo con NEXT Distro.",
    "barriers": "Hay diferencias entre zonas urbanas y rurales; puedes pedirla por correo.",
    "community_services": ["Kits gratis"]
  },
  "OR": {
    "naloxone_legal_status": "Prescripción por farmacéuticos",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis.",
    "pharmacy_mechanism": "Los farmacéuticos pueden recetarla.",
    "medicaid_notes": "Cubierta (gratis con OHP).",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Pídela gratis por correo en justincaseoregon.org (no necesitas identificación ni seguro), o consíguela en una farmacia (gratis con OHP) o en el departamento de salud de tu condado.",
    "barriers": "El costo si no tienes seguro; Just in Case Oregon la envía gratis a cualquier lugar del estado.",
    "community_services": ["Naloxona y suministros gratis para organizaciones elegibles (no para personas)", "Distribución gratuita"]
  },
  "IN": {
    "naloxone_legal_status": "Aaron's Law / orden permanente",
    "gs_scope": "Solo protege a quien da la naloxona, no a la persona con la sobredosis. Debes haberla obtenido legalmente, llamar al 911, dar tu nombre, quedarte en el lugar y cooperar con la policía.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo Aaron's Law y la orden permanente.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Usa el localizador OptIN.in.gov o busca una NaloxBox.",
    "barriers": "El acceso rural es limitado; revisa las ubicaciones de las NaloxBoxes.",
    "community_services": ["Localizador estatal de proveedores", "Naloxona gratis en NaloxBoxes públicas abiertas 24/7, máquinas expendedoras y un formulario para pedirla por correo; trabaja con IDOH para abastecer a los departamentos de salud locales en todo el estado"]
  },
  "TN": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Quien llama y la persona con la sobredosis tienen inmunidad ante cargos por posesión simple; inmunidad civil por administrar naloxona. No se requiere capacitación.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "TennCare cubre hasta 2 productos de naloxona al mes, con un copago máximo de $5.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en una farmacia (sin receta) o con un Regional Overdose Prevention Specialist (ROPS). NEXT Distro la envía gratis por correo a través de Hellbender Harm Reduction.",
    "barriers": "El acceso en zonas rurales es el principal vacío; los ROPS, las farmacias y el pedido por correo ayudan.",
    "community_services": ["Capacitación y distribución gratis de naloxona a través de los Regional Overdose Prevention Specialists", "NARCAN gratis por correo (es quien hace los envíos de NEXT Distro en Tennessee)"]
  },
  "OK": {
    "naloxone_legal_status": "Autoridad de prescripción del farmacéutico",
    "gs_scope": "Solo protege a quien ayuda (no a la persona con la sobredosis).",
    "pharmacy_mechanism": "Los farmacéuticos tienen autoridad para recetarla y entregarla.",
    "medicaid_notes": "Cubierta.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Las máquinas expendedoras de naloxona del estado ya no existen (se cancelaron a finales de 2024); ahora unas pocas comunidades tienen las suyas. Pide Narcan gratis por correo en https://okimready.org (ya no envían tiras reactivas) o en https://nextdistro.org/oklahoma. Los envíos de OK I'm Ready tienen retraso ahora mismo, así que si la necesitas pronto usa sus puntos de recogida o una farmacia.",
    "barriers": "La ley del Buen Samaritano no protege a la víctima; el pedido por correo es el principal canal gratuito, pero los envíos de OK I'm Ready tienen retraso sin fecha de reanudación.",
    "community_services": ["Naloxona gratis por correo (los envíos tienen retraso desde diciembre de 2026), más una lista de puntos de recogida (ya no envían tiras reactivas de fentanilo, pero se venden sin receta)", "Servicios de prevención estatales"]
  },
  "KS": {
    "naloxone_legal_status": "Protocolo farmacéutico estatal",
    "gs_scope": "Protege a quien llama, a quien ayuda y a la persona con la sobredosis del enjuiciamiento por posesión y por parafernalia de uso personal, si cooperan. Quienes llaman o ayudan también deben dar su nombre completo y quedarse hasta que lleguen la ambulancia y la policía. No cubre cantidades para la venta, violaciones de la libertad condicional o vigilada, ni la ayuda que se pide durante una orden judicial o un registro legal.",
    "pharmacy_mechanism": "Los farmacéuticos la entregan bajo el protocolo estatal.",
    "medicaid_notes": "Cubierta por Medicaid, sin copago.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "DCCCA envía kits y tiras reactivas gratis por correo (dccca.org/naloxone), o ve a cualquier farmacia. DCCCA también abastece máquinas expendedoras gratuitas en 8 ciudades.",
    "barriers": "Poca gente conoce la ley de inmunidad de 2024, y no cubre las violaciones de la libertad condicional o vigilada.",
    "community_services": ["Kits gratis por correo"]
  },
  "UT": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Limitada: es una defensa afirmativa ante ciertos cargos por posesión o parafernalia cuando alguien reporta una sobredosis, se queda y coopera; no es inmunidad general ante el arresto ni ante todos los cargos.",
    "pharmacy_mechanism": "Orden permanente estatal más venta sin receta. Los farmacéuticos la entregan bajo la orden permanente, y Narcan también se vende sin receta.",
    "medicaid_notes": "Cubierta. Medicaid de Utah cubre todos los antagonistas de opioides bajo la orden permanente, sin autorización previa.",
    "typical_cost": "Sin receta, alrededor de $45 (varía de $35 a $50)",
    "how": "Consíguela en una farmacia (bajo la orden permanente o sin receta), o recoge un kit gratis en los sitios que aparecen en Stop the Opidemic y UtahNaloxone.org (departamentos de salud, bibliotecas y socios comunitarios).",
    "barriers": "Pocas farmacias en zonas rurales; costo de bolsillo para quienes no tienen seguro; no todas las farmacias la tienen en existencia; y hay confusión sobre las protecciones legales y sobre si se consigue sin receta o con receta.",
    "community_services": ["Capacitación y pedidos"]
  },
  "WI": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Wis. Stat. 961.443: inmunidad ante el enjuiciamiento por posesión o parafernalia para quien llama para buscar ayuda, pero no para la persona que tuvo la sobredosis, y no cubre la revocación de la libertad condicional (probation o parole).",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Una caja Nalox-ZONE abierta 24/7 (más de 600 en 60 condados) suele ser lo más rápido; una farmacia participante también sirve.",
    "barriers": "Revisa la lista de farmacias inscritas.",
    "community_services": ["Naloxona gratis para que la distribuyan los departamentos de salud de condados y tribus, los servicios de emergencias médicas (EMS), las fuerzas del orden y las organizaciones comunitarias", "Cajas públicas de naloxona gratis abiertas 24/7, más de 600 en 60 condados"]
  },
  "MI": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la víctima de cargos por posesión de drogas, solo en cantidades de uso personal.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en tu oficina local de MDHHS (kits gratis), en cualquier farmacia o con NEXT Distro.",
    "barriers": "El acceso en zonas rurales es difícil; el pedido por correo es clave.",
    "community_services": ["Kits gratis en horario de oficina, hasta agotar existencias", "Envíos gratis al por mayor para organizaciones"]
  },
  "OH": {
    "naloxone_legal_status": "Sin receta (protocolo de farmacia)",
    "gs_scope": "Protege de cargos menores por posesión a quien busca ayuda, a quien ayuda y a la víctima. Solo se puede usar dos veces, y debes hacerte una evaluación y recibir una derivación a tratamiento dentro de 30 días.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo un protocolo, sin receta.",
    "medicaid_notes": "Cubierta.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en un sitio de Project DAWN o en una farmacia.",
    "barriers": "Project DAWN está muy extendido.",
    "community_services": ["Distribución gratuita estatal"]
  },
  "MN": {
    "naloxone_legal_status": "Protocolo estatal",
    "gs_scope": "Steve's Law: protege a quien llama de ciertos cargos por poseer, compartir o usar drogas, y a la persona con la sobredosis de ciertos cargos por posesión y parafernalia. Quien llama debe dar su nombre y datos de contacto, quedarse hasta que llegue la ayuda y cooperar. La persona con la sobredosis no tiene que cumplir esas condiciones. No cubre otros delitos.",
    "pharmacy_mechanism": "Los farmacéuticos la entregan bajo el protocolo.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Busca un lugar cerca de ti en https://knowthedangers.com/naloxone-finder/ o pídela en una farmacia.",
    "barriers": "En el norte rural cuesta más conseguirla; usa el pedido por correo.",
    "community_services": ["Mapa con apoyo estatal de lugares donde conseguir naloxona, muchos de ellos gratis", "Kits gratis en Duluth", "Alcance culturalmente específico"]
  },
  "SC": {
    "naloxone_legal_status": "Protocolo conjunto",
    "gs_scope": "Quien llama solo está protegido si razonablemente es el primero en llamar (debe dar su nombre y quedarse); la víctima tiene su propia inmunidad, por separado.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo el protocolo conjunto.",
    "medicaid_notes": "Cubierta.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela con un Community Distributor o en una farmacia.",
    "barriers": "Solo se protege a la primera persona que llama, así que se recomienda acudir a los distribuidores comunitarios.",
    "community_services": ["Kits gratis a través de organizaciones distribuidoras comunitarias en todo el estado"]
  },
  "NE": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Inmunidad para quien llama y la víctima ante cargos por posesión de drogas (limitada: solo esos delitos, no homicidio ni otros). Quien llama debe quedarse en el lugar y cooperar.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Gratis en farmacias participantes (StopODNE); sin receta, alrededor de $45 en otros lugares",
    "how": "Usa el localizador de StopODNE.com para encontrar NARCAN gratis en farmacias participantes. ¿No puedes ir a una? Te envían una caja gratis por correo a cualquier dirección de Nebraska (7 a 10 días hábiles).",
    "barriers": "En zonas rurales poca gente conoce el programa; usa el mapa de StopODNE o pídela por correo.",
    "community_services": ["Localizador de farmacias gratuitas"]
  },
  "ID": {
    "naloxone_legal_status": "Autoridad de prescripción del farmacéutico",
    "gs_scope": "A quien llama y a la persona con la sobredosis no los pueden acusar ni enjuiciar por posesión, uso o parafernalia que se descubran a raíz de la llamada. La ley no menciona el arresto, la libertad vigilada ni la libertad condicional, y los demás cargos siguen en pie.",
    "pharmacy_mechanism": "Los farmacéuticos tienen autoridad para recetarla, así que puedes obtenerla directamente en la farmacia.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en una farmacia, por correo con NEXT Distro, con Central District Health (sin cita o por correo, solo en el suroeste de Idaho) o con Panhandle Health District (sin cita, en el norte de Idaho).",
    "barriers": "IHRP cerró en 2024; el correo de NEXT Distro, CDH (suroeste de Idaho) o Panhandle Health (norte de Idaho) cubren el vacío.",
    "community_services": ["Naloxona gratis en los puntos sin cita \"Barney Box\" y pedido gratis por correo (cubre los condados de Ada, Boise, Elmore y Valley)", "Narcan gratis en clínicas, farmacias y dos máquinas expendedoras en el norte de Idaho (condados de Kootenai, Shoshone, Bonner, Boundary y Benewah)"]
  },
  "RI": {
    "naloxone_legal_status": "Acuerdo de práctica colaborativa",
    "gs_scope": "Protección integral.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo un acuerdo de práctica colaborativa.",
    "medicaid_notes": "Totalmente cubierta.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en una farmacia, o pídela gratis por correo a Prevent Overdose RI o al programa de URI.",
    "barriers": "Es un estado con excelente acceso.",
    "community_services": ["Centros sin cita (Providence, Pawtucket, Kennedy Plaza) con naloxona gratis, intercambio de jeringas y tiras reactivas de fentanilo"]
  },
  "AL": {
    "naloxone_legal_status": "Receta / orden permanente / sin receta",
    "gs_scope": "Solo protege a quien llama, no a la persona con la sobredosis: le da inmunidad ante cargos menores (misdemeanor) por drogas, pero no por manejar bajo la influencia (DUI). Aplica si llamas de buena fe creyendo que eres el primero en hacerlo, das tu nombre real y te quedas hasta que llegue la ayuda.",
    "pharmacy_mechanism": "Orden permanente estatal.",
    "medicaid_notes": "Medicaid la cubre. El copago es de $0.65 a $3.90, y $0 si eres menor de 18 años, estás embarazada o vives en un hogar de ancianos.",
    "typical_cost": "Sin receta, alrededor de $45 a $65",
    "how": "Lo más rápido: ve a una farmacia (orden permanente o sin receta) o al Jefferson County Health Dept.",
    "barriers": "El acceso en zonas rurales es limitado, y el costo puede ser un problema si no tienes seguro. Usa los programas por correo.",
    "community_services": ["Kits de naloxona y tiras reactivas de fentanilo gratis", "Naloxona gratis por correo después de una breve capacitación en línea; coordinación estatal", "Kits de naloxona gratis en un quiosco al que puedes llegar sin cita, sin necesidad de identificación ni receta (3060 Mobile Highway, Montgomery)", "Kits de naloxona gratis en un quiosco al que puedes llegar sin cita, sin necesidad de identificación ni receta (6501 US Highway 231, Wetumpka)"]
  },
  "AK": {
    "naloxone_legal_status": "Prescripción independiente del farmacéutico",
    "gs_scope": "Quien llama de buena fe está protegido de ciertos cargos por drogas si se queda hasta que llegue la ayuda y coopera, lo que incluye identificarse. La persona con la sobredosis que busca ayuda médica también está protegida, sin esas condiciones. Solo cubre los delitos de drogas que menciona la ley.",
    "pharmacy_mechanism": "Los farmacéuticos pueden recetarla por su propia cuenta.",
    "medicaid_notes": "Medicaid la cubre. El copago para adultos es de $0.50 si el medicamento cuesta $50 o menos, y de $3.50 si cuesta más; los niños no pagan copago.",
    "typical_cost": "Sin receta, alrededor de $45 a $65",
    "how": "Pídela en una farmacia o con un socio de Project HOPE.",
    "barriers": "Los pueblos remotos no tienen farmacias, así que ahí dependes de los programas por correo o comunitarios.",
    "community_services": ["Kits gratis mediante los Overdose Response Programs", "Narcan gratis más tiras reactivas de fentanilo y xilacina, sin identificación ni papeleo; hay máquinas en Seward, Juneau y otras comunidades de Alaska"]
  },
  "AR": {
    "naloxone_legal_status": "Protocolo estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis si buscan ayuda de buena fe: les da inmunidad ante el arresto y ante cargos por posesión simple.",
    "pharmacy_mechanism": "Los farmacéuticos pueden iniciar el tratamiento con naloxona bajo el protocolo.",
    "medicaid_notes": "Medicaid la cubre.",
    "typical_cost": "Sin receta, alrededor de $45 a $65",
    "how": "Pídela en una farmacia bajo el protocolo, o en el departamento de salud de tu condado.",
    "barriers": "El acceso en zonas rurales es limitado; usa NEXT Distro.",
    "community_services": ["Localizador de naloxona y ayuda para responder a una sobredosis a través de la app ReviveAR"]
  },
  "DE": {
    "naloxone_legal_status": "Orden permanente y acceso comunitario",
    "gs_scope": "Protege a quien llama y a la víctima del arresto o el enjuiciamiento por posesión, parafernalia y otros delitos de drogas menores (no delitos graves de clase A, B o C). Quien llama debe reportar de buena fe y decir al personal médico qué se consumió.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta, sin copago.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Usa una máquina expendedora gratis (24 horas, los 7 días), ve a una farmacia o pídela al programa estatal por correo (gratis).",
    "barriers": "El programa por correo requiere una capacitación (un video en línea).",
    "community_services": ["Naloxona en eventos de capacitación comunitaria, en las Bridge Clinics y en días de distribución en todo el estado; pedidos gratis por correo gracias a una alianza con NEXT Distro.", "Naloxona y tiras reactivas de fentanilo gratis las 24 horas, los 7 días, en Wilmington, Newark, Dover, Milford y Georgetown; ingresa el código postal que aparece en la máquina"]
  },
  "HI": {
    "naloxone_legal_status": "Autoridad de prescripción del farmacéutico",
    "gs_scope": "Protege tanto a quien llama como a la persona con la sobredosis de cargos por posesión de drogas y parafernalia, y de violaciones de libertad vigilada o condicional. No cubre la venta ni otros cargos.",
    "pharmacy_mechanism": "Los farmacéuticos tienen autoridad para recetarla, así que puedes obtenerla directamente en la farmacia.",
    "medicaid_notes": "Cubierta por Medicaid (QUEST).",
    "typical_cost": "Sin receta, alrededor de $45 a $50",
    "how": "Consíguela en una farmacia, en alguna de las cerca de 30 máquinas expendedoras en todo el estado, o con HHHRC (recogida en Oahu, Maui y la Isla de Hawái; envío por correo a Kauai, Lanai y Molokai).",
    "barriers": "El correo solo llega a Kauai, Lanai y Molokai. En las demás islas usa una máquina expendedora o un punto de recogida.",
    "community_services": ["Kits gratis", "Distribución en Maui", "Distribución en la Isla de Hawái", "Máquinas expendedoras, eventos semanales y centros de distribución en toda la Isla de Hawái (Hilo, Kohala, Kamuela)"]
  },
  "IA": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a la primera persona que reporta y a la persona con la sobredosis de cargos por posesión, parafernalia y compartir drogas sin fines de lucro, si las pruebas se hallaron por la llamada. Quien reporta debe dar su nombre y datos de contacto, quedarse y cooperar. Cada persona puede usarla una sola vez. No cubre otros delitos.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "El programa estatal de correo TeleNaloxone terminó en septiembre de 2024. Desde junio de 2026, las farmacias participantes entregan Narcan gratis pagado por HHS (vía Narcan Direct). Encuéntralas, junto con organizaciones comunitarias y máquinas expendedoras, en https://www.naloxoneiowa.org",
    "barriers": "Ya no hay programa estatal de correo, y la inmunidad del Buen Samaritano es de un solo uso.",
    "community_services": ["Lista estatal de sitios comunitarios con naloxona gratis"]
  },
  "KY": {
    "naloxone_legal_status": "Protocolo de farmacia",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis de cargos por posesión o parafernalia y, desde 2024, de los cargos de homicidio (manslaughter) y tráfico por dar o vender fentanilo que causa una muerte, si quien llama se queda hasta que llegue la ayuda. No cubre otros delitos. Llamar durante la ejecución de una orden judicial o un registro legal no cuenta como buena fe.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo el protocolo de farmacia.",
    "medicaid_notes": "Cubierta por Medicaid; hasta 2 kits cada 30 días.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Usa el localizador findnaloxone.ky.gov o ve a una farmacia.",
    "barriers": "El acceso rural es limitado; usa NEXT Distro.",
    "community_services": ["Localizador estatal"]
  },
  "LA": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis de cargos por posesión o parafernalia, de violaciones de las condiciones previas al juicio, de libertad vigilada y de libertad condicional, y del decomiso civil de bienes relacionado con el incidente. No cubre otros delitos.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid; gratis o a bajo costo.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en una farmacia o por correo con NEXT Distro/Trystereo.",
    "barriers": "Medicaid y los programas gratuitos reducen el costo al mínimo.",
    "community_services": ["Centro estatal de respuesta a opioides"]
  },
  "ME": {
    "naloxone_legal_status": "Autoridad de prescripción del farmacéutico",
    "gs_scope": "Amplia: cubre la mayoría de los delitos cuando buscas ayuda, no solo los cargos de drogas (excluye los delitos violentos y sexuales, los delitos contra menores y OUI, manejar bajo la influencia). Dile al 911 que sospechas una sobredosis.",
    "pharmacy_mechanism": "Los farmacéuticos pueden recetarla; una orden permanente cubre a los miembros de MaineCare.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela con Maine Access Points o en una farmacia.",
    "barriers": "La geografía es rural; usa la red por niveles de MAP.",
    "community_services": ["Kits y capacitación gratis"]
  },
  "MS": {
    "naloxone_legal_status": "Orden permanente (participación voluntaria de las farmacias)",
    "gs_scope": "Limitada: cubre a quien llama y a la persona con la sobredosis solo por posesión de pequeñas cantidades y por parafernalia. No cubre cantidades mayores, la distribución ni el tráfico.",
    "pharmacy_mechanism": "Hay una orden permanente, pero la participación de las farmacias es voluntaria.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Usa NEXT Distro o MS Harm Reduction, o pídela gratis por correo al MSDH (llenas un formulario y ves un video corto). Si el formulario del MSDH no carga, usa NEXT Distro.",
    "barriers": "Es común que las farmacias se nieguen; el pedido por correo es confiable.",
    "community_services": ["Alcance, educación y reparto gratis de naloxona", "Localizador de naloxona gratis a través de los centros regionales de salud mental"]
  },
  "MO": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis de cargos por posesión y parafernalia cuando buscan ayuda. No cubre la distribución ni las órdenes de arresto pendientes.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Pídela gratis por correo a MoNetwork o consíguela en cualquier farmacia. El formulario de GetMissouriNaloxone.com está cerrado hasta el 4 de enero de 2027.",
    "barriers": "Hay estigma en las zonas rurales; se recomienda el pedido por correo.",
    "community_services": ["Reducción de daños y naloxona por correo en todo el estado"]
  },
  "MT": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama de buena fe y a la persona con la sobredosis de cargos por posesión y parafernalia cuando la evidencia surgió de la sobredosis o de la llamada de ayuda. Tampoco se puede revocar por eso la libertad condicional (probation o parole) ni la libertad antes del juicio. No cubre la distribución ni otros delitos.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela con Open Aid Alliance, por correo o en persona.",
    "barriers": "Las grandes distancias; el pedido por correo es esencial.",
    "community_services": ["Servicios de reducción de daños"]
  },
  "NH": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis del arresto o el enjuiciamiento por posesión de drogas encontradas a raíz de la llamada. Solo posesión, no venta.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Llama al 2-1-1 o visita un centro Doorway.",
    "barriers": "Hay que viajar hasta los centros; el pedido por correo es el respaldo.",
    "community_services": ["Centros regionales de acceso"]
  },
  "ND": {
    "naloxone_legal_status": "Autoridad de prescripción del farmacéutico",
    "gs_scope": "Protege a quien llama y a la persona con la sobredosis de cargos por posesión, parafernalia y por compartir drogas, si quien llama se queda hasta que llegue la ayuda y coopera. No aplica durante un arresto o registro con orden judicial.",
    "pharmacy_mechanism": "Los farmacéuticos tienen autoridad para recetarla y entregarla.",
    "medicaid_notes": "Cubierta.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Llama a ND HHS para pedirla por correo, o consíguela en una farmacia.",
    "barriers": "La población rural es muy dispersa, así que el pedido por correo es clave.",
    "community_services": ["Kits gratis a pedido", "Capacitación gratis"]
  },
  "SD": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Quien llama (si se queda y coopera) y la persona con la sobredosis (sin importar quién llamó) tienen inmunidad ante cargos por posesión y uso, pero solo por pruebas encontradas a raíz de la llamada, y solo una vez por persona, para siempre (SDCL 34-20A-110, 34-20A-111 y 34-20A-113).",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en una farmacia, pídela por correo a NEXT Distro, o llama a la SD Opioid Resource Hotline (1-800-920-4343, o manda la palabra OPIOID por mensaje de texto al 898211).",
    "barriers": "La inmunidad es de una sola vez por persona; es mejor pedirla por correo.",
    "community_services": ["Kits gratis para organizaciones", "Naloxona gratis, tiras reactivas y apoyo entre pares para sobrevivientes de sobredosis (9 condados del este de Dakota del Sur)"]
  },
  "VT": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "18 V.S.A. 4254: protege a quien llama y a la víctima del arresto y del enjuiciamiento por posesión de drogas y violaciones relacionadas.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente estatal.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Pide un kit gratis (no hace falta capacitación) a VADIC en vthelplink.org, completa la capacitación del UVM Community First Responder para recibir un kit por correo, o pregunta en cualquier farmacia.",
    "barriers": "Las leyes fuertes facilitan el acceso.",
    "community_services": ["Distribución gratuita"]
  },
  "WV": {
    "naloxone_legal_status": "Orden permanente estatal",
    "gs_scope": "Quien llama, se queda y se identifica tiene inmunidad ante cargos por posesión menor, consumo de alcohol siendo menor de edad e intoxicación en público. La persona con la sobredosis recibe la misma protección, pero tiene que completar un programa de tratamiento aprobado por el tribunal.",
    "pharmacy_mechanism": "Las farmacias la entregan bajo la orden permanente.",
    "medicaid_notes": "Cubierta; el copago es de $3 o menos al mes.",
    "typical_cost": "Sin receta, alrededor de $45",
    "how": "Consíguela en un programa de reducción de daños o en una farmacia.",
    "barriers": "Hay barreras en las farmacias; usa los sitios comunitarios.",
    "community_services": ["Página de recursos sobre naloxona (según la organización, su propio mapa de ubicaciones está desactualizado, así que pregúntale a un farmacéutico local o usa un programa por correo)", "Naloxona gratis o de bajo costo que se entrega junto con otros medicamentos en farmacias asociadas, más capacitación gratis en línea sobre naloxona"]
  },
  "WY": {
    "naloxone_legal_status": "Autoridad de prescripción del farmacéutico",
    "gs_scope": "SF0074 (2025): Wyoming fue el último estado en adoptar la inmunidad. Quienes llaman de buena fe y se quedan están protegidos, hasta por 2 incidentes cada 12 meses (el segundo requiere aceptar tratamiento).",
    "pharmacy_mechanism": "Los farmacéuticos pueden recetarla por su propia autoridad.",
    "medicaid_notes": "Cubierta por Medicaid.",
    "typical_cost": "Sin receta ~$45",
    "how": "Cualquier farmacia vende NARCAN sin receta, o pide gratis por correo a NEXT Distro naloxona inyectable (o NARCAN vencido). Las empresas y organizaciones pueden obtener NARCAN gratis suministrado por el estado a través del WDH (página de respuesta a sobredosis de opioides en health.wyo.gov).",
    "barriers": "Wyoming es rural, así que el correo y las farmacias importan; la ley del Buen Samaritano de 2025 hace que llamar al 911 sea más seguro.",
    "community_services": ["NARCAN gratis para organizaciones y capacitación en respuesta a sobredosis"]
  }
};

window.NALOXONE_ES_LABELS = {
  "lang": "es",
  "interactive": false,
  "changeStateHref": "/es/",
  "changeState": "← Cambiar de estado",
  "naloxoneIn": "Naloxona en",
  "gsYes": "Ley del Buen Samaritano: sí",
  "gsLimited": "Ley del Buen Samaritano: limitada",
  "verified": "Verificado ",
  "needsReview": "Revisión pendiente · ",
  "dateLocale": "es-ES",
  "fastest": "Tu opción más rápida",
  "pharmacy": "En la farmacia",
  "howDispensed": "Cómo se entrega",
  "medicaid": "Medicaid",
  "typicalCost": "Costo típico",
  "notListed": "No disponible",
  "mailTitle": "Gratis por correo",
  "communityTitle": "Programas locales",
  "fallbackTitle": "Si un enlace deja de funcionar",
  "fallbackBody": "Los programas y los sitios web cambian. Estas líneas telefónicas gratuitas funcionan en todo el país y pueden indicarte dónde hay naloxona cerca de ti, sin necesidad de internet.",
  "samhsaName": "Línea Nacional de SAMHSA",
  "samhsaDesc": "Gratis, confidencial, 24/7, en español e inglés. Encuentra naloxona y tratamiento en cualquier estado.",
  "crisisName": "Línea 988 de Prevención del Suicidio y Crisis",
  "crisisDesc": "Llama o envía un mensaje de texto, 24/7.",
  "emergencyName": "Si alguien tiene una sobredosis ahora",
  "emergencyDesc": "Servicios de emergencia.",
  "legalTitle": "Qué cubre realmente la ley del Buen Samaritano",
  "noGs": "No hay protecciones específicas del Buen Samaritano documentadas para este estado.",
  "barriersTitle": "Barreras conocidas y soluciones",
  "neighborsTitle": "¿Cerca de una frontera?",
  "neighborsBody": "El acceso y las leyes cambian al cruzar la línea estatal. Si vives cerca de uno de estos, revísalo también.",
  "sourcesSummary": "Fuentes y cómo se verificó",
  "shareLabel": "Copiar el enlace de este estado",
  "howToUse": "Cómo usarla →",
  "howToUseHref": "/es/#pasos",
  "visitWebsite": "Visitar el sitio ↗",
  "newTab": "(se abre en una pestaña nueva)",
  "jsonLdName": "Cómo conseguir naloxona en",
  "home": "Inicio"
};
