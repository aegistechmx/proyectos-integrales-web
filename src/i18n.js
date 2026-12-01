/* Contenido bilingüe y datos del sitio (compartido por inicio y servicios). */
import {
  DraftingCompass, Cable, ShieldCheck,
  Building2, Hotel, Factory, HardHat, Activity
} from "lucide-react";

export const SERVICES = [
  {
    icon: DraftingCompass,
    number: "01",
    title: { es: "Ingeniería eléctrica", en: "Electrical Engineering" },
    lead: {
      es: "Diseño y cálculo para tomar decisiones con fundamento técnico.",
      en: "Design and calculation for technically grounded decisions."
    },
    items: {
      es: [
        "Proyectos eléctricos de media y baja tensión",
        "Diseño de infraestructura eléctrica y distribución",
        "Ingeniería de subestaciones y sistemas de transformación",
        "Cálculo de sistemas de puesta a tierra y protección contra descargas atmosféricas",
        "Memorias técnicas, diagramas unifilares e ingeniería As-Built",
        "Estudios de calidad de la energía",
        "Estudios de iluminación comercial e industrial",
        "Proyectos fotovoltaicos"
      ],
      en: [
        "Medium- and low-voltage electrical projects",
        "Electrical infrastructure and distribution design",
        "Substation and power transformation systems engineering",
        "Grounding systems and lightning protection design and calculation",
        "Technical reports, single-line diagrams and As-Built engineering",
        "Power quality studies",
        "Commercial and industrial lighting studies",
        "Photovoltaic projects"
      ]
    }
  },
  {
    icon: Cable,
    number: "02",
    title: { es: "Construcción eléctrica", en: "Electrical Construction" },
    lead: {
      es: "Ingeniería que se materializa en instalaciones.",
      en: "Engineering made into working installations."
    },
    items: {
      es: [
        "Construcción de instalaciones eléctricas de media y baja tensión",
        "Infraestructura para distribución eléctrica",
        "Suministro e instalación de subestaciones y transformadores",
        "Instalación de sistemas de puesta a tierra",
        "Sistemas de protección contra descargas atmosféricas",
        "Sistemas de regulación de voltaje y respaldo de energía"
      ],
      en: [
        "Construction of medium- and low-voltage electrical installations",
        "Electrical distribution infrastructure",
        "Supply and installation of substations and transformers",
        "Grounding system installation",
        "Lightning protection systems",
        "Voltage regulation and backup power systems"
      ]
    }
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: { es: "Mantenimiento eléctrico", en: "Electrical Maintenance" },
    lead: {
      es: "Conservación de infraestructura y atención a la continuidad operativa.",
      en: "Infrastructure upkeep focused on operational continuity."
    },
    items: {
      es: [
        "Mantenimiento de subestaciones y equipos eléctricos",
        "Mantenimiento de instalaciones de media y baja tensión",
        "Mantenimiento de sistemas de regulación de voltaje",
        "Sistemas de emergencia y respaldo de energía",
        "Programas de mantenimiento preventivo, predictivo y correctivo"
      ],
      en: [
        "Substation and electrical equipment maintenance",
        "Medium- and low-voltage installation maintenance",
        "Voltage regulation system maintenance",
        "Emergency and backup power systems",
        "Preventive, predictive and corrective maintenance programs"
      ]
    }
  }
];

export const PROJECTS = [
  {
    number: "01",
    name: "One&Only Mandarina Private Homes",
    image: "/proyecto-mandarina.jpg",
    location: { es: "El Monteón · Riviera Nayarit", en: "El Monteón · Riviera Nayarit" },
    category: "residencial",
    scope: {
      es: "Ingeniería de diseño eléctrico en media y baja tensión para villas residenciales.",
      en: "Medium- and low-voltage electrical design engineering for residential villas."
    },
    capacity: {
      es: ["54 villas privadas"],
      en: ["54 private villas"]
    }
  },
  {
    number: "02",
    name: "El Banco Estate · Lotes 01 y 02",
    image: "/proyecto-banco.jpg",
    location: { es: "Riviera Nayarit", en: "Riviera Nayarit" },
    category: "residencial",
    scope: {
      es: "Ingeniería de diseño eléctrico en media y baja tensión.",
      en: "Medium- and low-voltage electrical design engineering."
    },
    capacity: {
      es: ["Superficie: 3,000 m²", "Servicio normal: 300 kVA", "Servicio de emergencia: 272 kVA"],
      en: ["Area: 3,000 m²", "Normal service: 300 kVA", "Emergency service: 272 kVA"]
    }
  },
  {
    number: "03",
    name: "Torre Designo by Pininfarina",
    image: "/proyecto-designo.jpg",
    location: { es: "Huixquilucan · Estado de México", en: "Huixquilucan · State of Mexico" },
    category: "comercial",
    scope: {
      es: "Ingeniería eléctrica As-Built en media y baja tensión, para revisión ante UVIE.",
      en: "As-Built electrical engineering in medium and low voltage, for UVIE review."
    },
    capacity: {
      es: ["20 niveles + 5 sótanos", "Altura: 113 m", "Servicio normal: 800 kVA", "Servicio de emergencia: 375 kVA"],
      en: ["20 floors + 5 basements", "Height: 113 m", "Normal service: 800 kVA", "Emergency service: 375 kVA"]
    }
  },
  {
    number: "04",
    name: "Edificio Reforma 397",
    image: "/proyecto-reforma.jpg",
    location: { es: "Ciudad de México", en: "Mexico City" },
    category: "comercial",
    scope: {
      es: "Ingeniería e infraestructura eléctrica en media tensión; catálogo de precios unitarios.",
      en: "Medium-voltage electrical engineering and infrastructure; unit price catalog."
    },
    capacity: {
      es: ["40 niveles + 11 sótanos", "Altura: 220 m", "Superficie: 103,906 m²", "Servicio normal: 9.00 MVA", "Servicio de emergencia: 5.00 MVA"],
      en: ["40 floors + 11 basements", "Height: 220 m", "Area: 103,906 m²", "Normal service: 9.00 MVA", "Emergency service: 5.00 MVA"]
    }
  },
  {
    number: "05",
    name: "Fraccionamiento Vista Destiladeras",
    image: "/proyecto-destiladeras.jpg",
    location: { es: "Riviera Nayarit", en: "Riviera Nayarit" },
    category: "residencial",
    scope: {
      es: "Ingeniería de diseño e infraestructura eléctrica en media y baja tensión.",
      en: "Medium- and low-voltage electrical design and infrastructure engineering."
    },
    capacity: {
      es: ["89 lotes", "Superficie: 66,000 m²", "Servicio normal: 850 kVA"],
      en: ["89 lots", "Area: 66,000 m²", "Normal service: 850 kVA"]
    }
  },
  {
    number: "06",
    name: "Casa Noosa",
    image: "/proyecto-noosa.jpg",
    location: { es: "Punta de Mita · Nayarit", en: "Punta de Mita · Nayarit" },
    category: "residencial",
    scope: {
      es: "Ingeniería de diseño eléctrico en media y baja tensión.",
      en: "Medium- and low-voltage electrical design engineering."
    },
    capacity: {
      es: ["Superficie: 1,700 m²", "Seis habitaciones", "Servicio normal: 150 kVA", "Servicio de emergencia: 136 kVA"],
      en: ["Area: 1,700 m²", "Six bedrooms", "Normal service: 150 kVA", "Emergency service: 136 kVA"]
    }
  },
  {
    number: "07",
    name: "Montage Hotel Resort & Residences Santa María Bay",
    location: { es: "Los Cabos · Baja California Sur", en: "Los Cabos · Baja California Sur" },
    category: "comercial",
    scope: {
      es: "Ingeniería de diseño eléctrico en media y baja tensión para complejo turístico de lujo.",
      en: "Medium- and low-voltage electrical design engineering for a luxury resort complex."
    },
    capacity: {
      es: ["Superficie: 157,827 m²", "122 suites y 52 residencias", "Apertura: 2018"],
      en: ["Area: 157,827 m²", "122 suites and 52 residences", "Opened: 2018"]
    }
  },
  {
    number: "08",
    name: "Campus Punta Mita",
    location: { es: "Punta de Mita · Nayarit", en: "Punta de Mita · Nayarit" },
    category: "comercial",
    scope: {
      es: "Ingeniería de diseño eléctrico en media y baja tensión para complejo educativo.",
      en: "Medium- and low-voltage electrical design engineering for an educational complex."
    },
    capacity: {
      es: ["Superficie: 11,136.57 m²", "Servicio normal: 500 kVA", "Entregado: 25-05-2022"],
      en: ["Area: 11,136.57 m²", "Normal service: 500 kVA", "Delivered: 25-05-2022"]
    }
  }
];

export const SECTORS = [
  {
    icon: Building2,
    number: "01",
    title: { es: "Desarrollos inmobiliarios", en: "Real Estate Developments" },
    description: {
      es: "Ingeniería eléctrica para desarrollos residenciales, conjuntos habitacionales, villas y proyectos de usos mixtos.",
      en: "Electrical engineering for residential developments, housing complexes, villas and mixed-use projects."
    }
  },
  {
    icon: HardHat,
    number: "02",
    title: { es: "Constructoras y desarrolladores", en: "Builders and Developers" },
    description: {
      es: "Colaboración técnica en infraestructura eléctrica, desde el diseño y cálculo hasta la integración de soluciones para su ejecución.",
      en: "Technical collaboration on electrical infrastructure, from design and calculation to integrating solutions for execution."
    }
  },
  {
    icon: Hotel,
    number: "03",
    title: { es: "Hoteles y desarrollos turísticos", en: "Hotels and Tourism Developments" },
    description: {
      es: "Soluciones eléctricas para hoteles y complejos turísticos, considerando distribución, transformación y respaldo de energía.",
      en: "Electrical solutions for hotels and resort complexes, covering distribution, transformation and backup power."
    }
  },
  {
    icon: Factory,
    number: "04",
    title: { es: "Industria y comercio", en: "Industry and Commerce" },
    description: {
      es: "Ingeniería eléctrica para instalaciones industriales y comerciales, atendiendo sus necesidades de capacidad, seguridad y continuidad operativa.",
      en: "Electrical engineering for industrial and commercial facilities, addressing their capacity, safety and operational continuity needs."
    }
  },
  {
    icon: Activity,
    number: "05",
    title: { es: "Hospitales", en: "Hospitals" },
    description: {
      es: "Ingeniería eléctrica para hospitales, con sistemas eléctricos esenciales, respaldo de energía y continuidad operativa en áreas de atención al paciente.",
      en: "Electrical engineering for hospitals, with essential electrical systems, backup power and operational continuity in patient care areas."
    }
  }
];

export const UI = {
  es: {
    docLang: "es-MX",
    docTitle: "Ingeniería eléctrica en Puerto Vallarta | Proyectos Integrales",
    docDescription: "Proyectos Integrales desarrolla soluciones de ingeniería eléctrica en Puerto Vallarta, Jalisco: diseño y cálculo eléctrico, media y baja tensión, puesta a tierra, protección y gestión técnica de proyectos.",
    servicesDocTitle: "Servicios de ingeniería eléctrica | Proyectos Integrales",
    servicesDocDescription: "Servicios de ingeniería eléctrica de Proyectos Integrales: diseño y cálculo eléctrico, construcción de instalaciones de media y baja tensión y mantenimiento eléctrico en Puerto Vallarta, Jalisco.",
    sectorsDocTitle: "Sectores que atendemos | Proyectos Integrales",
    sectorsDocDescription: "Sectores que atiende Proyectos Integrales: desarrollos inmobiliarios, constructoras y desarrolladores, hoteles y desarrollos turísticos, industria y comercio, y hospitales en Puerto Vallarta y Bahía de Banderas.",
    experienciaDocTitle: "Experiencia y proyectos | Proyectos Integrales",
    experienciaDocDescription: "Experiencia de Proyectos Integrales: proyectos de ingeniería eléctrica en Puerto Vallarta, Riviera Nayarit y Ciudad de México, con fotos, alcances y descarga del portafolio.",
    nosotrosDocTitle: "Quiénes somos | Proyectos Integrales",
    nosotrosDocDescription: "Quiénes somos: Proyectos Integrales, ingeniería eléctrica en Puerto Vallarta desde 2013. Experiencia, metodología de trabajo y cifras: proyectos, superficie y potencia instalada.",
    contactoDocTitle: "Contacto | Proyectos Integrales",
    contactoDocDescription: "Contacto de Proyectos Integrales: hablemos de tu próximo proyecto de ingeniería eléctrica en Puerto Vallarta, Jalisco. Escríbenos o llámanos al +52 322 245 6322.",
    ogLocale: "es_MX",
    nav: ["Nosotros", "Servicios", "Experiencia", "Sectores", "Contacto"],
    navHome: "Inicio",
    navAria: "Navegación principal",
    navCta: "Hablemos de tu proyecto",
    brandAria: "Proyectos Integrales, inicio",
    menuOpenLabel: "Abrir menú",
    menuCloseLabel: "Cerrar menú",
    langLabel: "Cambiar idioma",
    heroEyebrow: "COMPRENDER · RESOLVER · INTEGRAR · EJECUTAR",
    heroTitleA: "Ingeniería eléctrica que se convierte en",
    heroTitleB: "soluciones reales.",
    heroLead: "Desarrollamos soluciones eléctricas para proyectos residenciales, comerciales, turísticos e industriales. Integramos diseño, cálculo, suministro, instalación y mantenimiento con criterio técnico y atención personalizada.",
    heroCta: "Revisión técnica gratuita",
    heroOffer: "Una segunda mirada técnica a tus planos, criterios de diseño o memoria de cálculo. Evaluación preliminar, sin costo y sin compromiso.",
    methodStripKicker: "NUESTRO MÉTODO",
    methodFlowStatement: "Cada paso depende del anterior. Todos son uno.",
    heroSecondary: "Conocer nuestra experiencia",
    heroNote: "Puerto Vallarta, Jalisco · Bahía de Banderas, Nayarit",
    heroVisualAria: "Gráfico técnico de ingeniería eléctrica",
    chipLeftSmall: "INFRAESTRUCTURA",
    chipRightSmall: "PRECISIÓN TÉCNICA",
    labelTop: "INGENIERÍA APLICADA",
    focusLabel: "ENFOQUE",
    labelBottom: "ANÁLISIS · DISEÑO · SOLUCIÓN",
    coordinate: ["DISEÑO", "CÁLCULO", "INFRAESTRUCTURA"],
    heroFooterA: "DISEÑO CON FUNDAMENTO",
    heroFooterB: "DECISIONES CON CRITERIO TÉCNICO",
    aboutKicker: "01 / QUIÉNES SOMOS",
    aboutTitleA: "Experiencia para proyectos",
    aboutTitleB: "que exigen precisión.",
    aboutP1: "Proyectos Integrales es una empresa mexicana fundada en 2013, enfocada en el desarrollo de soluciones de ingeniería eléctrica para proyectos residenciales, comerciales, turísticos y de infraestructura. Integramos diseño, cálculo, documentación técnica, construcción y mantenimiento con atención personalizada y enfoque en la seguridad, la calidad y la coordinación del proyecto.",
    aboutP2: "Nuestra experiencia documentada comprende proyectos en Jalisco, Nayarit, Ciudad de México, Estado de México, Michoacán y Baja California Sur, de distintas escalas: desde residencias y conjuntos habitacionales hasta edificios de usos mixtos, complejos turísticos, campus educativos y hospitales. Trabajamos con criterios técnicos y referencias normativas nacionales e internacionales: NOM-001-SEDE-2012, NEC, ANCE, NFPA y ANSI.",
    dataExperience: "PROYECTOS",
    dataExperienceValue: "30",
    dataExperienceSub: "8 destacados + 22 complementarios",
    dataNorm: "SUPERFICIE",
    dataNormSub: "Montage, Los Cabos",
    dataSpecialty: "POTENCIA",
    dataSpecialtyValue: "9.00 MVA",
    dataSpecialtySub: "Reforma 397, CDMX",
    servicesKicker: "02 / SERVICIOS",
    servicesTitleA: "Soluciones eléctricas.",
    servicesTitleB: "De la ingeniería a la ejecución.",
    servicesIntro: "Integramos conocimiento técnico, suministro de materiales y equipos, construcción y mantenimiento para desarrollar infraestructura eléctrica confiable y funcional.",
    consultAria: "Consultar por",
    serviceNote: "Especial atención a infraestructura de media tensión, subestaciones y transformadores.",
    experienceKicker: "03 / EXPERIENCIA",
    experienceTitleA: "Experiencia que respalda",
    experienceTitleB: "cada proyecto.",
    experienceIntro: "Participación en desarrollos de ingeniería eléctrica de alta escala.",
    filterAll: "TODOS LOS PROYECTOS",
    filterResidential: "RESIDENCIAL DE LUJO",
    filterCommercial: "COMERCIAL / MIXTO",
    projectSuffix: "/ PROYECTO",
    experienceFootnote: "Los alcances descritos corresponden a la participación de Proyectos Integrales en cada contrato.",
    portfolioTitle: "Portafolio de proyectos",
    portfolioText: "Conoce nuestros servicios, normas y proyectos en un solo documento.",
    portfolioBtn: "Descargar portafolio (PDF)",
    brandsKicker: "ESTÁNDARES Y FABRICANTES HOMOLOGADOS",
    sectorsKicker: "04 / SECTORES QUE ATENDEMOS",
    sectorsTitleA: "Ingeniería para proyectos",
    sectorsTitleB: "que exigen precisión.",
    sectorsIntro: "Adaptamos cada solución a los requerimientos operativos y de infraestructura de cada sector.",
    philosophyKicker: "1.1 / NUESTRA FILOSOFÍA",
    philosophyTitleA: "Ingeniería en",
    philosophyTitleB: "cada detalle.",
    philosophyCopy: "Cada proyecto exige análisis, precisión y decisiones técnicas fundamentadas.",
    step1Title: "Comprender",
    step1Text: "Definimos las necesidades, condiciones y alcance técnico del proyecto.",
    step2Title: "Resolver, calcular y diseñar",
    step2Text: "Evaluamos alternativas y desarrollamos la solución de ingeniería correspondiente.",
    step3Title: "Integrar",
    step3Text: "Documentamos criterios y coordinamos los aspectos técnicos necesarios para avanzar.",
    step4Title: "Ejecutar y verificar",
    step4Text: "Materializamos la solución y verificamos su cumplimiento conforme a los criterios técnicos y al alcance establecido.",
    contactKicker: "06 / CONTACTO",
    contactTitleA: "Hablemos de tu",
    contactTitleB: "próximo proyecto.",
    contactIntro: "Cuéntanos qué estás desarrollando. Podemos conversar sobre el alcance y los retos técnicos de tu obra.",
    formName: "Nombre",
    formNamePh: "Tu nombre",
    formCompany: "Empresa / Desarrollo",
    formCompanyPh: "Constructora o desarrollo",
    formContact: "Correo o teléfono",
    formContactPh: "Para responderte",
    formMessage: "Cuéntanos de tu proyecto",
    formMessagePh: "Tipo de obra, ubicación, media o baja tensión, fechas…",
    formSubmit: "Enviar solicitud",
    formSending: "Enviando…",
    formNote: "Mensaje enviado. Te responderemos pronto.",
    formError: "No se pudo enviar el mensaje. Inténtalo de nuevo o",
    formErrorMailto: "envíalo por correo.",
    formSubject: "Solicitud de propuesta técnica",
    reviewPrefill: "Hola, quiero la revisión técnica preliminar de mi proyecto como segunda opinión: planos, criterios de diseño o memoria de cálculo.",
    reviewSubject: "Revisión técnica preliminar — segunda opinión",
    reviewScope: "Evaluación preliminar de planos, criterios de diseño o memoria de cálculo. No es una auditoría integral.",
    formBodyLabels: ["Nombre", "Empresa / Desarrollo", "Contacto"],
    contactCell: "Celular",
    contactLocation: "Puerto Vallarta, Jalisco · Bahía de Banderas, Nayarit",
    whatsappAria: "Escríbenos por WhatsApp",
    lightboxClose: "Cerrar foto",
    lightboxPrev: "Foto anterior",
    lightboxNext: "Foto siguiente",
    whatsappText: "Hola%20Proyectos%20Integrales%2C%20quiero%20una%20propuesta%20t%C3%A9cnica%20para%20mi%20proyecto."
  },
  en: {
    docLang: "en",
    docTitle: "Electrical Engineering in Puerto Vallarta | Proyectos Integrales",
    docDescription: "Proyectos Integrales delivers electrical engineering solutions in Puerto Vallarta, Jalisco: electrical design and calculation, medium and low voltage, grounding, protection and technical project management.",
    servicesDocTitle: "Electrical engineering services | Proyectos Integrales",
    servicesDocDescription: "Electrical engineering services by Proyectos Integrales: electrical design and calculation, medium- and low-voltage installation construction and electrical maintenance in Puerto Vallarta, Jalisco.",
    sectorsDocTitle: "Sectors we serve | Proyectos Integrales",
    sectorsDocDescription: "Sectors served by Proyectos Integrales: real estate developments, builders and developers, hotels and tourism developments, industry and commerce, and hospitals in Puerto Vallarta and Bahía de Banderas.",
    experienciaDocTitle: "Experience and projects | Proyectos Integrales",
    experienciaDocDescription: "Proyectos Integrales' experience: electrical engineering projects in Puerto Vallarta, Riviera Nayarit and Mexico City, with photos, scopes and portfolio download.",
    nosotrosDocTitle: "About us | Proyectos Integrales",
    nosotrosDocDescription: "About us: Proyectos Integrales, electrical engineering in Puerto Vallarta since 2013. Experience, work methodology and figures: projects, surface area and installed power.",
    contactoDocTitle: "Contact | Proyectos Integrales",
    contactoDocDescription: "Contact Proyectos Integrales: let's talk about your next electrical engineering project in Puerto Vallarta, Jalisco. Write to us or call +52 322 245 6322.",
    ogLocale: "en_US",
    nav: ["About Us", "Services", "Experience", "Sectors", "Contact"],
    navHome: "Home",
    navAria: "Main navigation",
    navCta: "Let's talk about your project",
    brandAria: "Proyectos Integrales, home",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    langLabel: "Change language",
    heroEyebrow: "UNDERSTAND · SOLVE · INTEGRATE · EXECUTE",
    heroTitleA: "Electrical engineering that becomes",
    heroTitleB: "real solutions.",
    heroLead: "We develop electrical solutions for residential, commercial, tourism and industrial projects. We integrate design, calculation, supply, installation and maintenance with technical judgment and personal attention.",
    heroCta: "Free technical review",
    heroOffer: "A second technical look at your plans, design criteria or calculation memo. A preliminary review, free and with no commitment.",
    methodStripKicker: "OUR METHOD",
    methodFlowStatement: "Each step depends on the one before it. All are one.",
    heroSecondary: "See our experience",
    heroNote: "Puerto Vallarta, Jalisco · Bahía de Banderas, Nayarit",
    heroVisualAria: "Technical electrical engineering graphic",
    chipLeftSmall: "INFRASTRUCTURE",
    chipRightSmall: "TECHNICAL PRECISION",
    labelTop: "APPLIED ENGINEERING",
    focusLabel: "FOCUS",
    labelBottom: "ANALYSIS · DESIGN · SOLUTION",
    coordinate: ["DESIGN", "CALCULATION", "INFRASTRUCTURE"],
    heroFooterA: "DESIGN WITH FOUNDATION",
    heroFooterB: "DECISIONS WITH TECHNICAL JUDGMENT",
    aboutKicker: "01 / WHO WE ARE",
    aboutTitleA: "Experience for projects",
    aboutTitleB: "that demand precision.",
    aboutP1: "Proyectos Integrales is a Mexican company founded in 2013, focused on electrical engineering solutions for residential, commercial, tourism and infrastructure projects. We integrate design, calculation, technical documentation, construction and maintenance with personalized attention and a focus on safety, quality and project coordination.",
    aboutP2: "Our documented experience covers projects in Jalisco, Nayarit, Mexico City, State of Mexico, Michoacán and Baja California Sur, at different scales: from residences and housing developments to mixed-use buildings, tourist complexes, educational campuses and hospitals. We work with technical criteria and national and international normative references: NOM-001-SEDE-2012, NEC, ANCE, NFPA and ANSI.",
    dataExperience: "PROJECTS",
    dataExperienceValue: "30",
    dataExperienceSub: "8 featured + 22 complementary",
    dataNorm: "AREA",
    dataNormSub: "Montage, Los Cabos",
    dataSpecialty: "POWER",
    dataSpecialtyValue: "9.00 MVA",
    dataSpecialtySub: "Reforma 397, Mexico City",
    servicesKicker: "02 / SERVICES",
    servicesTitleA: "Electrical solutions.",
    servicesTitleB: "From engineering to execution.",
    servicesIntro: "We integrate technical expertise, materials and equipment supply, construction and maintenance to deliver reliable, functional electrical infrastructure.",
    consultAria: "Ask about",
    serviceNote: "Special focus on medium-voltage infrastructure, substations and transformers.",
    experienceKicker: "03 / EXPERIENCE",
    experienceTitleA: "Experience that backs",
    experienceTitleB: "every project.",
    experienceIntro: "Participation in large-scale electrical engineering developments.",
    filterAll: "ALL PROJECTS",
    filterResidential: "LUXURY RESIDENTIAL",
    filterCommercial: "COMMERCIAL / MIXED-USE",
    projectSuffix: "/ PROJECT",
    experienceFootnote: "The scopes described correspond to Proyectos Integrales' participation in each contract.",
    portfolioTitle: "Project Portfolio",
    portfolioText: "See our services, standards and projects in a single document.",
    portfolioBtn: "Download portfolio (PDF)",
    brandsKicker: "APPROVED STANDARDS AND MANUFACTURERS",
    sectorsKicker: "04 / SECTORS WE SERVE",
    sectorsTitleA: "Engineering for projects",
    sectorsTitleB: "that demand precision.",
    sectorsIntro: "We adapt every solution to each sector's operational and infrastructure requirements.",
    philosophyKicker: "1.1 / OUR PHILOSOPHY",
    philosophyTitleA: "Engineering in",
    philosophyTitleB: "every detail.",
    philosophyCopy: "Every project demands analysis, precision and technically grounded decisions.",
    step1Title: "Comprehend",
    step1Text: "We define the project's needs, conditions and technical scope.",
    step2Title: "Solve, calculate and design",
    step2Text: "We evaluate alternatives and develop the corresponding engineering solution.",
    step3Title: "Integrate",
    step3Text: "We document criteria and coordinate the technical aspects needed to move forward.",
    step4Title: "Execute and verify",
    step4Text: "We deliver the solution and verify its compliance with the technical criteria and the established scope.",
    contactKicker: "06 / CONTACT",
    contactTitleA: "Let's talk about your",
    contactTitleB: "next project.",
    contactIntro: "Tell us what you are developing. We can discuss the scope and the technical challenges of your project.",
    formName: "Name",
    formNamePh: "Your name",
    formCompany: "Company / Development",
    formCompanyPh: "Builder or development",
    formContact: "Email or phone",
    formContactPh: "So we can reach you",
    formMessage: "Tell us about your project",
    formMessagePh: "Type of project, location, medium or low voltage, dates…",
    formSubmit: "Send request",
    formSending: "Sending…",
    formNote: "Message sent. We'll get back to you soon.",
    formError: "The message could not be sent. Please try again or",
    formErrorMailto: "send it by email.",
    formSubject: "Technical proposal request",
    reviewPrefill: "Hi, I'd like the preliminary technical review of my project as a second opinion: plans, design criteria or calculation memo.",
    reviewSubject: "Preliminary technical review — second opinion",
    reviewScope: "Preliminary review of plans, design criteria or calculation memo. Not a full audit.",
    formBodyLabels: ["Name", "Company / Development", "Contact"],
    contactCell: "Mobile",
    contactLocation: "Puerto Vallarta, Jalisco · Bahía de Banderas, Nayarit",
    whatsappAria: "Message us on WhatsApp",
    lightboxClose: "Close photo",
    lightboxPrev: "Previous photo",
    lightboxNext: "Next photo",
    whatsappText: "Hello%20Proyectos%20Integrales%2C%20I%20would%20like%20a%20technical%20proposal%20for%20my%20project."
  }
};
