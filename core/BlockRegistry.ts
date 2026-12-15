import { defineAsyncComponent } from 'vue';
import { ELEMENTS_REGISTRY } from '../components/pre_elements/ElementsRegistry';
import { DEFAULT_EXECUTIVE_EDUCATION } from '../components/block-beta/courses/executive-education/shared/types';
import { DEFAULT_MBA_LISTING } from '../components/block-beta/courses/mba-listing/shared/types';
import { DEFAULT_PROGRAM_SPECIALTIES } from '../components/block-beta/courses/program-specialties/shared/types';
import { DEFAULT_INTERNATIONAL_ROUTES } from '../components/block-beta/courses/international-routes/shared/types';
import { DEFAULT_FACULTY_SHOWCASE } from '../components/block-beta/courses/faculty-showcase/shared/types';
import { DEFAULT_SALES_ADVISORS } from '../components/block-beta/info/sales-advisors/shared/types';
import { DEFAULT_NEWSLETTER_SECTION } from '../components/block-beta/formularios/newsletter/shared/types';
import { DEFAULT_PROGRAM_OVERVIEW } from '../components/block-beta/courses/program-overview/shared/types';
import { DEFAULT_EDITORIAL_SECTION } from '../components/block-beta/info/editorial-section/shared/types';
import { DEFAULT_EMPLOYABILITY_SECTION } from '../components/block-beta/info/employability-section/shared/types';
import { DEFAULT_INSTITUTIONS_GRID } from '../components/block-beta/info/institutions-grid/shared/types';
import { DEFAULT_STACKED_IMAGES_SECTION } from '../components/block-beta/info/stacked-images/shared/types';
import { DEFAULT_PROGRAM_BANNERS_GRID } from '../components/block-beta/courses/program-banners-grid/shared/types';
import { DEFAULT_PARTNERS_STRIP } from '../components/block-beta/awards/partners-strip/shared/types';
import { DEFAULT_PROGRAM_PORTFOLIO } from '../components/block-beta/courses/program-portfolio/shared/types';
import { DEFAULT_PROGRAM_SPECIALIZED_GRID } from '../components/block-beta/courses/program-specialized-grid/shared/types';
import { DEFAULT_PARTNER_CARDS_GRID } from '../components/block-beta/awards/partner-cards-grid/shared/types';
import { DEFAULT_PROGRAM_TARGET_AUDIENCE } from '../components/block-beta/courses/program-target-audience/shared/types';
import { DEFAULT_PROGRAM_DIPLOMAS } from '../components/block-beta/courses/program-diplomas/shared/types';
import { DEFAULT_PROGRAM_INVESTMENT } from '../components/block-beta/courses/program-investment/shared/types';
import { DEFAULT_BENEFITS_MOSAIC } from '../components/block-beta/courses/benefits-mosaic/shared/types';
import { DEFAULT_PROGRAM_SKILL_UPS } from '../components/block-beta/courses/program-skill-ups/shared/types';
import { DEFAULT_PROGRAM_ADMISSION } from '../components/block-beta/courses/program-admission/shared/types';
import { DEFAULT_FACULTY_HIGHLIGHT_CARD } from '../components/block-beta/courses/faculty-highlight-card/shared/types';

export const BLOCK_REGISTRY: Record<string, any> = {

    /* ---------------------------------------------------------------------
       BETA — bloques portados de los componentes de webunificada.

       Se marcan con `beta: true` y su `group` no coincide con ninguno de
       `baseGroups`, así que quedan fuera del catálogo clásico: el panel
       izquierdo los lista aparte, en su propia pestaña.
       --------------------------------------------------------------------- */
    HeroLeadForm: {
        label: '📋 Formulario de Conversión (Leads)',
        icon: 'las la-envelope-open-text',
        group: 'Formularios',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/formularios/lead-form/Block.vue')),
        initialData: {
            themeColor: '#e31140',
            button_text: 'Enviar Solicitud',
            campaign_id: null,
            show_phone: true,
            show_consult: false,
            show_courses: true,
            showFloatingRedirect: true,
            courses_list: [],
        },
    },

    CourseCatalogGrid: {
        label: '🎓 Catálogo Dinámico de Cursos / Talleres / Programas',
        icon: 'las la-chalkboard-teacher',
        group: 'Programs',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/course-catalog/Block.vue')),
        initialData: {
            showBackLink: true,
            backLabel: 'Regresar',
            backUrl: '',
            backTarget: '',
            eyebrow: '',
            title: 'Explora nuestros cursos y talleres',
            subtitle: '',
            headingLevel: 2,
            layoutMode: 'sidebar-grid',
            columns: 2,
            backgroundToken: '',
            searchPlaceholder: 'Buscar curso por nombre',
            academic_unit_id: null,
            unit_slug: '',
            course_type: '',
            course_types: [],
            category_slug: '',
            perPage: 10,
            showSearchFilter: true,
            showCategoryFilter: true,
            showModalityFilter: true,
            showStartDateFilter: true,
            primaryCtaLabel: 'Conoce más',
            syllabusCtaLabel: 'Ver temario',
            showBottomAlert: false,
            bottomAlertVariant: 'info',
            bottomAlertTitle: 'Importante:',
            bottomAlertText: 'Los cupos son limitados. La matrícula para cursos presenciales estará disponible hasta dos días antes del inicio de clases.',
            items: [],
        },
    },

    CertificationPrograms: {
        label: '🎓 Certificaciones y CFA (Acordeón + PowerPay)',
        icon: 'las la-certificate',
        group: 'Programs',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/certification-programs/Block.vue')),
        initialData: {
            eyebrow: '',
            title: 'Certificaciones disponibles:',
            programs: [
                {
                    id: 'cert-prog-1',
                    number: '01',
                    title: 'Certificación en analítica empresarial: Power BI, MS Excel y R',
                    defaultOpen: true,
                    description: 'La visualización de los datos es indispensable para simplificar el análisis de la información. El análisis de datos es el proceso de inspeccionar, limpiar, transformar y modelar datos con el objetivo de descubrir información útil para la resolución de problemas y la toma de decisiones.',
                    methodologyTitle: 'Metodología',
                    methodologyText: 'Para el logro de los objetivos, el programa utiliza una metodología de aprendizaje activo orientada a resultados y al desarrollo integrado de las competencias especializadas.',
                    calendarLabel: 'Ver calendario de clases',
                    calendarUrl: '',
                    calendarTarget: '',
                    calendarVariant: 'link',
                    secondaryActionLabel: '',
                    secondaryActionUrl: '',
                    secondaryActionTarget: '',
                    bulletSections: [
                        {
                            id: 'cert-sec-1',
                            title: 'Objetivos de aprendizaje',
                            items: [
                                'Identificar la importancia del empleo y uso de herramientas avanzadas de Excel para el análisis de datos.',
                                'Aprender a hacer gestión por indicadores y modelos de datos.',
                                'Saber cómo desarrollar proyectos de minería de datos.',
                                'Aplicar métodos predictivos y descriptivos de minería de datos.',
                            ],
                        },
                        {
                            id: 'cert-sec-2',
                            title: 'Cursos y Talleres',
                            items: [
                                'MS EXCEL II para la gestión empresarial',
                                'EXCEL Avanzado con MS POWER BI',
                                'Analítica y exploración de datos con R',
                            ],
                        },
                    ],
                    infoTitle: 'Información general',
                    infoRows: [
                        { id: 'ci-1', label: 'Fecha:', value: 'Del 15 de enero al 12 de marzo 2027', valueStyle: 'auto' },
                        { id: 'ci-2', label: 'Horario', value: 'Miércoles, Jueves, Viernes y Sábados, de 7 p.m. a 10:30 p.m.', valueStyle: 'auto' },
                        { id: 'ci-3', label: 'Duración:', value: '84 horas lectivas', valueStyle: 'auto' },
                        { id: 'ci-4', label: 'Modalidad:', value: 'Virtual', valueStyle: 'auto' },
                        { id: 'ci-5', label: 'Pre-requisitos:', value: 'Conocimientos de Estadística y Probabilidad, así como de MS Excel básico.', valueStyle: 'auto' },
                        { id: 'ci-6', label: 'Certificación:', value: 'Certificación a nombre de Universidad ESAN, al aprobar los 3 o 4 cursos de cada programa.', valueStyle: 'auto' },
                        { id: 'ci-7', label: 'Inversión:', value: 'S/. 1,335.00', valueStyle: 'auto' },
                    ],
                },
                {
                    id: 'cert-prog-2',
                    number: '02',
                    title: 'MS Office Expert',
                    defaultOpen: false,
                    description: 'Certificación orientada al dominio integral de herramientas de ofimática corporativa y análisis de productividad.',
                    methodologyTitle: 'Metodología',
                    methodologyText: 'Entrenamiento práctico basado en casos reales de oficina y evaluación continua.',
                    calendarLabel: 'Ver calendario de clases',
                    calendarUrl: '',
                    calendarTarget: '',
                    calendarVariant: 'link',
                    secondaryActionLabel: '',
                    secondaryActionUrl: '',
                    secondaryActionTarget: '',
                    bulletSections: [],
                    infoTitle: 'Información general',
                    infoRows: [
                        { id: 'ci2-1', label: 'Modalidad:', value: 'Virtual', valueStyle: 'auto' },
                    ],
                },
            ],
            showPaymentMethods: true,
            paymentLabel: 'Formas de pago:',
            paymentText: 'Realiza tu pago con Power Pay en 3 cuotas sin intereses',
            paymentLogo: '',
            paymentLogoAlt: 'PowerPay',
            footnotes: '** Descuento por pago anticipado.\n** Vacantes sujeto a disponibilidad.\n**Una vez confirmado el inicio del curso, no proceden las devoluciones.\n**Los pagos realizados a través de Power Pay no están sujetos a devolución.\n**El inicio del curso está sujeto al cumplimiento del número mínimo de matriculados.',
        },
    },

    CourseAbout: {
        label: '📖 Acerca del curso (objetivos y diferenciales)',
        icon: 'las la-book-open',
        group: 'Programs',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/course-about/Block.vue')),
        initialData: {
            title: 'Acerca del curso',
            description:
                'Descripción general del curso, sus alcances prácticos y el respaldo académico de la unidad ESAN correspondiente.\n\nOfrecido por **ESAN** con enfoque aplicado a proyectos reales.',
            objectivesTitle: 'Objetivos del Curso',
            objectivesIntro: 'Al final de este curso, esperamos que cada estudiante logre lo siguiente:',
            objectives: [
                { id: 'obj-1', text: 'Adquirir conocimientos fundamentales y aplicados del curso.' },
                { id: 'obj-2', text: 'Desarrollar proyectos prácticos y automatizar tareas clave.' },
                { id: 'obj-3', text: 'Dominar las herramientas esenciales presentadas en clase.' },
                { id: 'obj-4', text: 'Construir una base sólida para futuros aprendizajes especializados.' },
            ],
            highlights: [
                { id: 'hl-1', pictogram: 'faculty-group', text: 'Reconocida plana docente' },
                { id: 'hl-2', pictogram: 'virtual-classroom', text: 'Moderna infraestructura' },
                { id: 'hl-3', pictogram: 'business-hierarchy', text: 'Enfoque empresarial' },
                { id: 'hl-4', pictogram: 'idea-exchange', text: 'Metodología' },
            ],
        },
    },

    CourseFaculty: {
        label: '👨‍🏫 Docente / Plana docente del curso',
        icon: 'las la-chalkboard',
        group: 'Programs',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/course-faculty/Block.vue')),
        initialData: {
            title: 'Docente',
            teachers: [
                {
                    id: 'teacher-1',
                    name: 'Jorge Valerio Araoz',
                    bio: 'Estudios de Maestría en Ingeniería Mecatrónica en la Pontificia Universidad Católica del Perú y Automática e Instrumentación en la Universidad Nacional de Ingeniería.',
                    image: '/storage/media/autores/0bjF6j.jpg',
                    imageAlt: 'Jorge Valerio Araoz',
                    imageFocusX: 50,
                    imageFocusY: 30,
                    profileUrl: '',
                    profileTarget: '',
                },
            ],
        },
    },

    CourseGeneralInfo: {
        label: '📋 Datos generales del curso (tabla y notas)',
        icon: 'las la-list-alt',
        group: 'Programs',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/course-general-info/Block.vue')),
        initialData: {
            title: 'Datos Generales',
            rows: [
                { id: 'info-1', label: 'Fecha de inicio', value: '31 de octubre de 2026', valueStyle: 'auto' },
                { id: 'info-2', label: 'Horario', value: 'Sábados de 9:00 am. a 12:30 pm.', valueStyle: 'auto' },
                { id: 'info-3', label: 'Duración', value: '08 clases - 24 horas académicas', valueStyle: 'auto' },
                { id: 'info-4', label: 'Inversión*', value: 'S/ 720.00*', valueStyle: 'auto' },
                {
                    id: 'info-5',
                    label: 'Certificado',
                    value:
                        'Los participantes que cumplan con el 80% de asistencia al curso y obtengan una nota mínima aprobatoria de once (11) recibirán el certificado de suficiencia y constancia de notas emitido por Universidad Esan.',
                    valueStyle: 'auto',
                },
            ],
            footnotes:
                '*ESAN otorga DESCUENTOS a alumnos, ex alumnos, graduados, participantes grupales y corporativos.\n**Una vez confirmado el inicio del curso por medio de un correo, no se podrá solicitar devoluciones, retiros o traslados.',
        },
    },

    ProgramOverview: {
        label: '📊 Sobre el Programa (tabla, mosaico y logos)',
        icon: 'las la-list-alt',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-overview/Block.vue')),
        initialData: DEFAULT_PROGRAM_OVERVIEW,
    },

    InfoEditorialSection: {
        label: '📝 Texto Editorial (Título y Párrafo)',
        icon: 'las la-align-left',
        group: 'Info',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/info/editorial-section/Block.vue')),
        initialData: DEFAULT_EDITORIAL_SECTION,
    },

    EmployabilitySection: {
        label: '🤝 Empleabilidad / Alianzas (2 columnas)',
        icon: 'las la-handshake',
        group: 'Info',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/info/employability-section/Block.vue')),
        initialData: DEFAULT_EMPLOYABILITY_SECTION,
    },

    InstitutionsGrid: {
        label: '🏛️ Instituciones / Convenios (2 columnas)',
        icon: 'las la-university',
        group: 'Info',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/info/institutions-grid/Block.vue')),
        initialData: DEFAULT_INSTITUTIONS_GRID,
    },

    StackedImagesSection: {
        label: '🗺️ Imágenes Apiladas / Infografías',
        icon: 'las la-images',
        group: 'Info',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/info/stacked-images/Block.vue')),
        initialData: DEFAULT_STACKED_IMAGES_SECTION,
    },

    ProgramBannersGrid: {
        label: '💼 Programas Ejecutivos (tarjetas con foto)',
        icon: 'las la-briefcase',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-banners-grid/Block.vue')),
        initialData: DEFAULT_PROGRAM_BANNERS_GRID,
    },

    ProgramPortfolio: {
        label: '🗂️ Portafolio de Programas (Sectores y Áreas)',
        icon: 'las la-th-large',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-portfolio/Block.vue')),
        initialData: DEFAULT_PROGRAM_PORTFOLIO,
    },

    ProgramSpecializedGrid: {
        label: '🎓 Programas Especializados (tarjetas 2 col)',
        icon: 'las la-graduation-cap',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-specialized-grid/Block.vue')),
        initialData: DEFAULT_PROGRAM_SPECIALIZED_GRID,
    },

    PartnersStrip: {
        label: '🤝 Membresías y Partners (logos)',
        icon: 'las la-award',
        group: 'Awards',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/awards/partners-strip/Block.vue')),
        initialData: DEFAULT_PARTNERS_STRIP,
    },

    PartnerCardsGrid: {
        label: '🌍 Partners Internacionales (tarjetas 3 col)',
        icon: 'las la-globe',
        group: 'Awards',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/awards/partner-cards-grid/Block.vue')),
        initialData: DEFAULT_PARTNER_CARDS_GRID,
    },

    ProgramTargetAudience: {
        label: '🎯 Dirigido a e Información del programa',
        icon: 'las la-bullseye',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-target-audience/Block.vue')),
        initialData: DEFAULT_PROGRAM_TARGET_AUDIENCE,
    },

    ProgramDiplomas: {
        label: '📜 Diplomas y Certificaciones',
        icon: 'las la-certificate',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-diplomas/Block.vue')),
        initialData: DEFAULT_PROGRAM_DIPLOMAS,
    },

    ProgramInvestment: {
        label: '💰 Inversión y Admisión',
        icon: 'las la-hand-holding-usd',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-investment/Block.vue')),
        initialData: DEFAULT_PROGRAM_INVESTMENT,
    },

    BenefitsMosaic: {
        label: '🧩 Mosaico de Beneficios',
        icon: 'las la-th-large',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/benefits-mosaic/Block.vue')),
        initialData: DEFAULT_BENEFITS_MOSAIC,
    },

    ProgramSkillUps: {
        label: '⭐ Skill Ups y Beneficios (filas detalladas)',
        icon: 'las la-star',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-skill-ups/Block.vue')),
        initialData: DEFAULT_PROGRAM_SKILL_UPS,
    },

    ProgramAdmission: {
        label: '📋 Admisión y Requisitos (filas)',
        icon: 'las la-clipboard-check',
        group: 'Programs',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-admission/Block.vue')),
        initialData: DEFAULT_PROGRAM_ADMISSION,
    },

    FacultyHighlightCard: {
        label: '👨‍🏫 Docente Destacado (tarjeta oscura)',
        icon: 'las la-chalkboard-teacher',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/faculty-highlight-card/Block.vue')),
        initialData: DEFAULT_FACULTY_HIGHLIGHT_CARD,
    },

    NewsletterSection: {
        label: '📩 Suscripción a Newsletter',
        icon: 'las la-newspaper',
        group: 'Formularios',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/formularios/newsletter/Block.vue')),
        initialData: DEFAULT_NEWSLETTER_SECTION,
    },

    SalesAdvisors: {
        label: '📞 Asesores por Región / Sede',
        icon: 'las la-headset',
        group: 'Info',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/info/sales-advisors/Block.vue')),
        initialData: DEFAULT_SALES_ADVISORS,
    },

    FacultyShowcase: {
        label: '👨‍🏫 Plana Docente Destacada',
        icon: 'las la-chalkboard-teacher',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/faculty-showcase/Block.vue')),
        initialData: DEFAULT_FACULTY_SHOWCASE,
    },

    InternationalRoutes: {
        label: '🗺️ Rutas Internacionales (timeline)',
        icon: 'las la-route',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/international-routes/Block.vue')),
        initialData: DEFAULT_INTERNATIONAL_ROUTES,
    },

    ProgramSpecialties: {
        label: '🎯 Especialidades del Programa (grilla)',
        icon: 'las la-th-large',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/program-specialties/Block.vue')),
        initialData: DEFAULT_PROGRAM_SPECIALTIES,
    },

    MbaListing: {
        label: '🎓 Listado de MBAs (con pestañas)',
        icon: 'las la-graduation-cap',
        group: 'Programs',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/mba-listing/Block.vue')),
        initialData: DEFAULT_MBA_LISTING,
    },

    ExecutiveEducation: {
        label: '💼 Programas de Educación Ejecutiva',
        icon: 'las la-briefcase',
        group: 'Programs',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/executive-education/Block.vue')),
        initialData: DEFAULT_EXECUTIVE_EDUCATION,
    },

    CourseRelated: {
        label: '🔁 Cursos relacionados (carrusel)',
        icon: 'las la-layer-group',
        group: 'Programs',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/courses/course-related/Block.vue')),
        initialData: {
            title: 'Cursos relacionados',
            sourceMode: 'api',
            columns: 2,
            limit: 6,
            academic_unit_id: null,
            unit_slug: '',
            course_type: '',
            course_types: [],
            category_slug: '',
            primaryCtaLabel: 'Conoce más',
            syllabusCtaLabel: 'Ver temario',
            items: [
                {
                    id: 'rel-1',
                    title: 'MS Excel I, para la gestión empresarial',
                    image: '',
                    imageAlt: 'MS Excel I, para la gestión empresarial',
                    imageFocusX: 50,
                    imageFocusY: 50,
                    start_date: '2026-10-02',
                    modality: 'Presencial',
                    schedule_text: 'Sábados de 9:00 am. a 12:15 pm.',
                    duration_label: '8 clases - 24 horas académicas',
                    url: '/universidad/extended-learning/cursos/',
                    target: '',
                    syllabus_path: '',
                },
                {
                    id: 'rel-2',
                    title: 'Experto en MS Project',
                    image: '',
                    imageAlt: 'Experto en MS Project',
                    imageFocusX: 50,
                    imageFocusY: 50,
                    start_date: '2026-10-02',
                    modality: 'Presencial',
                    schedule_text: 'Sábados de 9:00 am. a 12:15 pm.',
                    duration_label: '8 clases - 24 horas académicas',
                    url: '/universidad/extended-learning/cursos/',
                    target: '',
                    syllabus_path: '',
                },
                {
                    id: 'rel-3',
                    title: 'Python - Nivel I',
                    image: '',
                    imageAlt: 'Python - Nivel I',
                    imageFocusX: 50,
                    imageFocusY: 50,
                    start_date: '2026-10-16',
                    modality: 'Virtual síncrona',
                    schedule_text: 'Martes y jueves de 7:00 pm. a 10:00 pm.',
                    duration_label: '8 clases - 24 horas académicas',
                    url: '/universidad/extended-learning/cursos/python-nivel-i/',
                    target: '',
                    syllabus_path: '',
                },
            ],
        },
    },

    Breadcrumb: {
        label: 'Ruta de navegación (Breadcrumb)',
        icon: 'las la-angle-double-right',
        group: 'Navigation',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/navigation/breadcrumb/Block.vue')),
        initialData: {
            mode: 'dynamic',
            academic_unit_id: null,
            includeCurrentPage: false,
            explicitIncludeCurrent: false,
            currentPage: '',
            isBoxed: true,
            items: [
                { label: 'Inicio', href: '/' },
            ],
        },
    },

    AudienceSwitcher: {
        label: 'Selector de Audiencia / Banners laterales',
        icon: 'las la-columns',
        group: 'Navigation',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/navigation/audience-switcher/Block.vue')),
        initialData: {
            title: '¿En qué momento estás?',
            cards: [
                {
                    id: 'as-1',
                    title: 'Terminé el colegio',
                    desc: 'Conoce la carreras de pregrado para empezar tu vida universitaria.',
                    image: '/storage/media/main/2026/09/1790349849_banner-image-wide.webp',
                    imageAlt: 'Estudiantes de pregrado ESAN',
                    href: '#pregrado',
                    target: '_self',
                },
                {
                    id: 'as-2',
                    title: 'Ya trabajo',
                    desc: 'Conoce las carreras universitarias para adultos con experiencia laboral.',
                    image: '/storage/media/main/2026/09/1790349853_banner-image-wide-1.webp',
                    imageAlt: 'Estudiantes DPA ESAN',
                    href: '#dpa',
                    target: '_self',
                },
            ],
        },
    },

    EventsFeatured: {
        label: 'Eventos destacados',
        icon: 'las la-calendar',
        group: 'Events',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/events/events-featured/Block.vue')),
        initialData: {
            desc: 'Descubre todos los eventos de los que puedes ser parte.',
            title: 'Eventos',
            linkLabel: 'Ver todos los eventos',
            linkUrl: '',
            cardCount: 4,
            cards: [
                {
                    id: 'ev-1', date: '2026-03-12', day: '', month: '',
                    title: 'Conferencia de liderazgo y gestión pública',
                    href: '',
                    image: '', imageAlt: '', tag: '', badges: ['Conferencia', 'Presencial'],
                },
                {
                    id: 'ev-2', date: '2026-03-18', day: '', month: '',
                    title: 'Taller de transformación digital para directivos',
                    href: '',
                    image: '', imageAlt: '', tag: '', badges: ['Taller', 'Híbrido'],
                },
                {
                    id: 'ev-3', date: '2026-03-25', day: '', month: '',
                    title: 'Encuentro de egresados y networking profesional',
                    href: '',
                    image: '', imageAlt: '', tag: '', badges: ['Encuentro', 'Virtual'],
                },
                {
                    id: 'ev-4', date: '2026-04-02', day: '', month: '',
                    title: 'Seminario de innovación y emprendimiento',
                    href: '',
                    image: '', imageAlt: '', tag: '', badges: ['Conferencia', 'Presencial'],
                },
            ],
        },
    },

    PostsFeatured: {
        label: 'Publicaciones destacadas',
        icon: 'las la-newspaper',
        group: 'Events',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/events/posts-featured/Block.vue')),
        initialData: {
            desc: '',
            title: 'Conexión ESAN',
            linkLabel: 'Ver todas las publicaciones',
            linkUrl: '',
            cardCount: 4,
            cards: [
                {
                    id: 'po-1', image: '', imageAlt: '',
                    title: 'ESAN acompaña logro de escolar peruano premiado en mundial de robótica',
                    date: '2026-07-09', badges: ['Actualidad'], ctaLabel: 'Leer artículo', href: '',
                },
                {
                    id: 'po-2', image: '', imageAlt: '',
                    title: 'Tendencias que están redefiniendo la gestión directiva',
                    date: '2026-07-02', badges: ['Actualidad'], ctaLabel: 'Leer artículo', href: '',
                },
                {
                    id: 'po-3', image: '', imageAlt: '',
                    title: 'Decisiones financieras en escenarios de incertidumbre',
                    date: '2026-06-24', badges: ['Actualidad'], ctaLabel: 'Leer artículo', href: '',
                },
                {
                    id: 'po-4', image: '', imageAlt: '',
                    title: 'El rol de las empresas en la agenda ambiental',
                    date: '2026-06-18', badges: ['Actualidad'], ctaLabel: 'Leer artículo', href: '',
                },
            ],
        },
    },

    SectionEcosystem: {
        label: 'Sección ecosistema',
        icon: 'las la-sitemap',
        group: 'Ecosystem',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/ecosystem/section-ecosystem/Block.vue')),
        initialData: {
            title: 'Descubre nuestro Ecosistema Académico',
            desc: 'En ESAN innovamos con nuestra oferta académica para responder a la transformación social, económica, laboral y tecnológica.',
            features: [
                {
                    id: 'eco-f1', color: 'mba',
                    title: 'ESAN Graduate School of Business',
                    desc: 'MBAs, Maestrías, Doctorados y programas especializados, Institutos, Business Law',
                    image: '', imageAlt: '', href: '',
                },
                {
                    id: 'eco-f2', color: 'government',
                    title: 'ESAN School of Government',
                    desc: 'Programas y servicios para la administración pública',
                    image: '', imageAlt: '', href: '',
                },
            ],
            featuresTitleLevel: 2,
            bar: {
                title: 'ESAN University',
                desc: 'Carreras de pregrado, postgrado y para gente que trabaja (DPA)',
                href: '',
            },
            faculties: [
                {
                    id: 'eco-1', color: 'blue', title: 'ESAN Management',
                    desc: 'Carreras de ciencias administrativas', image: '', imageAlt: '', href: '',
                },
                {
                    id: 'eco-2', color: 'wine', title: 'ESAN Economics',
                    desc: 'Carreras de ciencias económicas', image: '', imageAlt: '', href: '',
                },
                {
                    id: 'eco-3', color: 'green', title: 'ESAN Engineering',
                    desc: 'Carreras de ingeniería', image: '', imageAlt: '', href: '',
                },
                {
                    id: 'eco-4', color: 'yellow', title: 'ESAN Law',
                    desc: 'Carreras de derecho', image: '', imageAlt: '', href: '',
                },
                {
                    id: 'eco-5', color: 'cyan', title: 'ESAN Communications',
                    desc: 'Carreras en comunicación', image: '', imageAlt: '', href: '',
                },
                {
                    id: 'eco-6', color: 'orange', title: 'ESAN Psychology',
                    desc: 'Carreras de ciencias sociales', image: '', imageAlt: '', href: '',
                },
            ],
            facultiesTitleLevel: 3,
        },
    },

    EcosystemEsan: {
    label: 'Ecosystem ESAN',
    icon: 'las la-sitemap',
    group: 'Ecosystem',
    beta: true,
    isBoxed: true,
    component: defineAsyncComponent(() => import('../components/block-beta/ecosystem/ecosystem-esan/Block.vue')),
    initialData: {
        eyebrow: 'PREGRADO',
        title: 'En ESAN University conviertes tu talento en oportunidades',
        desc: 'Encuentra la carrera que se adapte a tu vocación',
        columns: 3,
        items: [
            {
                id: 'management',
                title: 'ESAN Management',
                desc: 'Carreras de ciencias administrativas',
                image: '',
                imageAlt: '',
                href: '',
                colorToken: '--ds-color-univ-management',

                links: [
                {
                    id: 'management-1',
                    label: 'Administración',
                    href: '',
                },
                {
                    id: 'management-2',
                    label: 'Administración y Finanzas',
                    href: '',
                },
                {
                    id: 'management-3',
                    label: 'Administración y Marketing',
                    href: '',
                },
                {
                    id: 'management-4',
                    label: 'Administración y Negocios Internacionales',
                    href: '',
                },
                {
                    id: 'management-5',
                    label: 'Contabilidad',
                    href: '',
                },
                ],
            },

            {
                id: 'engineering',
                title: 'ESAN Engineering',
                desc: 'Carreras de ingeniería',
                image: '',
                imageAlt: '',
                href: '',
                colorToken: '--ds-color-univ-engineering',

                links: [
                {
                    id: 'engineering-1',
                    label: 'Ingeniería Industrial y Comercial',
                    href: '',
                },
                {
                    id: 'engineering-2',
                    label: 'Ingeniería de Software',
                    href: '',
                },
                {
                    id: 'engineering-3',
                    label: 'Ingeniería de Tecnología de Información y Sistemas',
                    href: '',
                },
                {
                    id: 'engineering-4',
                    label: 'Ingeniería en Ciencias de Datos',
                    href: '',
                },
                {
                    id: 'engineering-5',
                    label: 'Ingeniería en Inteligencia Artificial',
                    href: '',
                },
                ],
            },

            {
                id: 'economics',
                title: 'ESAN Economics',
                desc: 'Carreras de ciencias económicas',
                image: '',
                imageAlt: '',
                href: '',
                colorToken: '--ds-color-univ-economics',

                links: [
                {
                    id: 'economics-1',
                    label: 'Economía',
                    href: '',
                },
                {
                    id: 'economics-2',
                    label: 'Economía y Negocios Internacionales',
                    href: '',
                },
                {
                    id: 'economics-3',
                    label: 'Economía y Finanzas',
                    href: '',
                },
                ],
            },
            {
                id: 'law',
                title: 'ESAN Law',
                desc: 'Carreras de derecho',
                image: '',
                imageAlt: '',
                href: '',
                colorToken: '--ds-color-univ-law',

                links: [
                {
                    id: 'law-1',
                    label: 'Derecho',
                    href: '',
                },
                ],
            },

            {
                id: 'communications',
                title: 'ESAN Communications',
                desc: 'Carreras de comunicación empresarial',
                image: '',
                imageAlt: '',
                href: '',
                colorToken: '--ds-color-univ-communications',

                links: [
                {
                    id: 'communications-1',
                    label: 'Comunicación Empresarial y Marketing Digital',
                    href: '',
                },
                ],
            },

            {
                id: 'psychology',
                title: 'ESAN Psychology',
                desc: 'Carreras de ciencias sociales',
                image: '',
                imageAlt: '',
                href: '',
                colorToken: '--ds-color-univ-psychology',

                links: [
                {
                    id: 'psychology-1',
                    label: 'Psicología',
                    href: '',
                },
                ],
            },
            ],
        },
    },

    

    HeroSlider: {
        label: 'Portada (carrusel)',
        icon: 'las la-images',
        group: 'Heros',
        beta: true,
        // La foto sangra a todo el ancho: no va dentro de una caja.
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/hero/hero-slider/Block.vue')),
        initialData: {
            // Fuente del único <h1> SEO: ESAN, título/antetítulo activo o ninguno.
            seoHeadingSource: 'title',
            seoHeadingText: 'ESAN',
            // Ancho del contenido: 'wide' (864px según Figma), 'standard' (50%) o 'full' (100%).
            contentWidth: 'wide',
            // Color de la franja (token de la paleta institucional). El rojo
            // corporativo es el de siempre.
            panelColorToken: '--ds-color-esan-corp',
            // Intensidad del velo oscuro sobre la foto, en % (100 = el de siempre, 0 = sin velo).
            overlayOpacity: 100,
            // 'carousel' (varias diapositivas con flechas) o 'single' (solo la primera).
            mode: 'carousel',
            slides: [
                {
                    id: 'hero-1',
                    eyebrow: 'Domina las áreas y sectores clave del mercado',
                    title: 'Descubre +20 Maestrías Especializadas',
                    desc: 'Programas Incompany, consultoría y consejería diseñados para enfrentar los desafíos estratégicos de tu empresa.',
                    image: '',
                    imageAlt: '',
                    primary: { label: 'Habla con un asesor', url: '' },
                    secondary: { label: '', url: '' },
                },
                {
                    id: 'hero-2',
                    eyebrow: 'Admisión 2026 - Examen virtual en plataforma',
                    title: 'Postula a ESAN y sé dueño de tus sueños',
                    desc: 'Cierre de inscripciones: 18 de junio. Cupos limitados',
                    image: '',
                    imageAlt: '',
                    primary: { label: 'Habla con un asesor', url: '' },
                    secondary: { label: '', url: '' },
                },
                {
                    id: 'hero-3',
                    eyebrow: 'ESAN University',
                    title: 'Examen de Admisión Virtual - Sábado 29 de Agosto',
                    desc: 'Cierre de inscripciones: 18 de junio. Cupos limitados',
                    image: '',
                    imageAlt: '',
                    primary: { label: 'Postula ahora', url: '' },
                    secondary: { label: 'Habla con un asesor', url: '' },
                },
            ],
        },
    },

    SubHero: {
        label: 'Portada (pregrado)',
        icon: 'las la-images',
        group: 'Heros',
        beta: true,
        // La foto sangra a todo el ancho: no va dentro de una caja.
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/hero/sub-hero/Block.vue')),
        initialData: {
            eyebrow: 'ESAN UNIVERSITY',
            showEyebrowDot: true,
            title: 'Explora nuestras 17 carreras universitarias',
            desc: '',
            image: '',
            imageAlt: '',
        },
    },

    StoriesFeatured: {
        label: 'Historias destacadas (video)',
        icon: 'las la-play-circle',
        group: 'Testimonials',
        beta: true,
        // La franja de color sangra a todo el ancho: no va dentro de una caja.
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/testimonials/stories-featured/Block.vue')),
        initialData: {
            title: 'Historias que trascienden',
            subtitle: 'Conoce las historias reales y el impacto de quienes eligieron a ESAN',
            linkLabel: 'Conoce más historias',
            linkUrl: '',
            cardCount: 4,
            backgroundMode: 'band',
            panelColorToken: '',
            cards: [
                {
                    id: 'st-1', name: 'Gabriela Berriel',
                    role: 'Estudiante pregrado · Administración y Finanzas',
                    image: '', imageAlt: '', videoUrl: '', href: '', ctaLabel: 'Ver historia',
                },
                {
                    id: 'st-2', name: 'Alberto Echevarría',
                    role: 'Egresado · Administración y Marketing',
                    image: '', imageAlt: '', videoUrl: '', href: '', ctaLabel: 'Ver historia',
                },
                {
                    id: 'st-3', name: 'Esther Diez Berriel',
                    role: 'Alumna de postgrado · Maestría Gerencia en Gestión Pública',
                    image: '', imageAlt: '', videoUrl: '', href: '', ctaLabel: 'Ver historia',
                },
                {
                    id: 'st-4', name: 'Luis García Echevarría',
                    role: 'Ejecutivo · PADE Internacional en Business Admin.',
                    image: '', imageAlt: '', videoUrl: '', href: '', ctaLabel: 'Ver historia',
                },
            ],
        },
    },

    InfoMapamundi: {
        label: 'Mapamundi (presencia internacional)',
        icon: 'las la-globe-americas',
        group: 'Info',
        beta: true,
        // La franja roja de abajo sangra a todo el ancho: no va dentro de una caja.
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/info/mapamundi/Block.vue')),
        initialData: {
            eyebrow: 'Internacionalización',
            title: 'ESAN Global Experience',
            subtitle: 'Una plataforma global para cada etapa de tu desarrollo profesional',
            // Los logos de cada tarjeta son fijos (los pone el bloque): aquí van la etiqueta y la lista.
            left: {
                tag: 'Pregrado',
                items: [
                    { id: 'mm-l1', icon: 'globe', text: 'Internacionalización desde los primeros ciclos: Global Weeks, Summer & Winter Programs' },
                    { id: 'mm-l2', icon: 'handshake', text: '+130 Intercambios internacionales' },
                    { id: 'mm-l3', icon: 'graduation-cap', text: '+11 oportunidades de Doble Grado' },
                    { id: 'mm-l4', icon: 'alumni', text: '+300 alumnos han realizado programas de intercambio' },
                ],
            },
            right: {
                tag: 'Postgrado',
                items: [
                    { id: 'mm-r1', icon: 'graduate-doc', text: '+20 Programas de Educación Ejecutiva con componente global' },
                    { id: 'mm-r2', icon: 'graduation-cap', text: '+20 programas de Maestría con oportunidades internacionales' },
                    { id: 'mm-r3', icon: 'globe', text: '+70 alternativas de intercambio para MBA' },
                    { id: 'mm-r4', icon: 'alumni', text: '+8 opciones de Doble Grado en MBA' },
                ],
            },
            button: { label: 'Descubre ESAN Internacional', url: '' },
        },
    },

    InfoInternationalMapamundi: {
        label: 'Mapamundi internacional',
        icon: 'las la-globe-americas',
        group: 'Info',
        beta: true,
        // El fondo y la franja roja llegan a los bordes de la ventana.
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/info/international-mapamundi/Block.vue')),
        initialData: {
            eyebrow: 'Internacionalización',
            title: 'ESAN Global Experience',
            subtitle: 'Una plataforma global para cada etapa de tu desarrollo profesional',
            image: '',
            imageAlt: 'Pasaporte abierto con sellos de universidades y programas internacionales',
            left: {
                headerColorToken: '--ds-color-esan-corp',
                tag: 'Pregrado',
                items: [
                    { id: 'imm-1', icon: 'globe', text: 'Internacionalización desde los primeros ciclos: Global Weeks, Summer & Winter Programs' },
                    { id: 'imm-2', icon: 'handshake', text: '+130 Intercambios internacionales' },
                    { id: 'imm-3', icon: 'graduation-cap', text: '+11 oportunidades de Doble Grado' },
                    { id: 'imm-4', icon: 'alumni', text: '+300 alumnos han realizado programas de intercambio' },
                ],
            },
            button: { label: 'Descubre ESAN Internacional', url: '', target: '' },
        },
    },

    Admission: {
        label: 'Admisión',
        icon: 'las la-user-graduate',
        group: 'Info',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/info/admission/Block.vue')),
        initialData: {
            eyebrow: 'Admisión 2027-I',
            title: 'Postula en 4 pasos',
            description: 'El examen regular es para estudiantes de quinto de secundaria. Las clases empiezan en marzo de 2027.',
            schedule: [
                { id: 'admission-date-1', label: 'Examen de admisión regular', value: '26 de septiembre de 2026' },
                { id: 'admission-date-2', label: 'Inscripción', value: '28 de septiembre de 2026' },
                { id: 'admission-date-3', label: 'Inscripción extemporánea', value: '16 de octubre de 2026' },
                { id: 'admission-date-4', label: 'Publicación de resultados', value: '26 de octubre de 2026' },
                { id: 'admission-date-5', label: 'Inicio de clases', value: 'Marzo de 2027 - I' },
            ],
            stepsTitle: 'Pasos para postular',
            steps: [
                { id: 'admission-step-1', title: 'Preinscríbete', description: 'Completa el formulario con tus datos y la carrera que te interesa.', linkLabel: 'Preinscríbete aquí', linkUrl: '', linkTarget: '' },
                { id: 'admission-step-2', title: 'Completa tu ficha', description: 'Recibirás por correo tu usuario y contraseña del portal del postulante.', linkLabel: '', linkUrl: '', linkTarget: '' },
                { id: 'admission-step-3', title: 'Envía tus documentos', description: 'En PDF o JPG, al correo de admisión.', linkLabel: '', linkUrl: '', linkTarget: '' },
                { id: 'admission-step-4', title: 'Paga tu derecho de postulación', description: 'Te enviamos las cuentas bancarias después del paso 3.', linkLabel: '', linkUrl: '', linkTarget: '' },
            ],
            modalitiesTitle: 'Elige tu modalidad',
            modalities: [
                { id: 'admission-modality-1', label: 'Examen de Admisión Regular', url: '', target: '' },
                { id: 'admission-modality-2', label: 'Reconocimiento al Rendimiento Escolar (REE)', url: '', target: '' },
                { id: 'admission-modality-3', label: 'PRE Universidad ESAN', url: '', target: '' },
                { id: 'admission-modality-4', label: 'Bachillerato Internacional', url: '', target: '' },
                { id: 'admission-modality-5', label: 'Convenios con Colegios', url: '', target: '' },
                { id: 'admission-modality-6', label: 'Traslado Externo', url: '', target: '' },
                { id: 'admission-modality-7', label: 'Otras modalidades', url: '', target: '' },
            ],
            cardsTitle: '',
            cards: [
                {
                    id: 'admission-card-1',
                    eyebrow: 'Modalidad de titulación',
                    title: 'Curso de Actualización para titulación',
                    description: 'Para bachilleres de ESAN que quieren obtener su título profesional.',
                    image: '',
                    imageAlt: '',
                    imageFocusX: 50,
                    imageFocusY: 50,
                    backgroundToken: '--ds-color-esan-corp',
                    buttonLabel: 'Conoce el curso',
                    buttonUrl: '',
                    buttonTarget: '',
                },
                {
                    id: 'admission-card-2',
                    eyebrow: 'Sistema de aprendizaje',
                    title: 'Sistema de aprendizaje ESAN - SAE',
                    description: 'Suma certificaciones y especializaciones durante la carrera, con mentorías personalizadas y la Global Week.',
                    image: '',
                    imageAlt: '',
                    imageFocusX: 50,
                    imageFocusY: 50,
                    backgroundToken: '--ds-color-univ-management',
                    buttonLabel: 'Conoce SAE',
                    buttonUrl: '',
                    buttonTarget: '',
                },
            ],
        },
    },

    InfoFrequentlyAskedQuestions: {
        label: 'Preguntas frecuentes',
        icon: 'las la-question-circle',
        group: 'Info',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/info/frequently-asked-questions/Block.vue')),
        initialData: {
            title: 'Preguntas Frecuentes',
            items: [
                { id: 'faq-info-1', question: '¿Cuánto cuesta estudiar Administración?', answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. La inversión depende de la escala asignada y de las condiciones vigentes para cada ciclo académico.' },
                { id: 'faq-info-2', question: '¿Cómo se asigna mi escala de pago?', answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. La escala se determina durante el proceso de admisión y se comunica al postulante antes del inicio de clases.' },
                { id: 'faq-info-3', question: '¿Qué necesito para postular por examen regular?', answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Revisa los requisitos y documentos solicitados para completar tu inscripción dentro de las fechas establecidas.' },
                { id: 'faq-info-4', question: '¿Cómo es el examen de admisión?', answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. La evaluación considera conocimientos y habilidades necesarias para iniciar tu formación universitaria.' },
                { id: 'faq-info-5', question: '¿Qué es el Ciclo 0 y puedo convalidarlo?', answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consulta las condiciones de convalidación y las asignaturas disponibles con el equipo de admisión.' },
            ],
        },
    },

    InfoValuesCards: {
        label: 'Tarjetas de valor (con filtros)',
        icon: 'las la-layer-group',
        group: 'Info',
        beta: true,
        // La franja gris sangra a todo el ancho: no va dentro de una caja.
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/info/values-cards/Block.vue')),
        initialData: {
            items: [
                {
                    id: 'vc-1', icon: 'globe', tabLabel: 'Internacionalización',
                    eyebrow: 'Experiencia internacional',
                    title: 'Amplía tu visión del mundo y accede a oportunidades en el extranjero',
                    desc: 'Vive experiencias académicas internacionales y desarrolla una perspectiva global para tu carrera.',
                    bullets: [
                        'Programa de Doble Grado',
                        'Programas de Intercambio',
                        'Programas cortos en el extranjero',
                        'Global Week',
                        'Becas Internacionales',
                    ],
                    linkLabel: 'Explora nuestros programas', linkUrl: '',
                    image: '', imageAlt: '', videoUrl: '', duration: '02:15',
                },
                {
                    id: 'vc-2', icon: 'handshake', tabLabel: 'Conexión empresarial',
                    eyebrow: 'Cerca de las empresas',
                    title: 'Aprende de la mano de las empresas que lideran el mercado',
                    desc: 'Proyectos, prácticas y mentorías con las organizaciones que definen la agenda del país.',
                    bullets: [
                        'Proyectos con empresas reales',
                        'Mentorías con directivos',
                        'Ferias y rondas de empleabilidad',
                    ],
                    linkLabel: 'Conoce nuestras alianzas', linkUrl: '',
                    image: '', imageAlt: '', videoUrl: '', duration: '',
                },
                {
                    id: 'vc-3', icon: 'cpu', tabLabel: 'Tecnología e Innovación',
                    eyebrow: 'Innovación aplicada',
                    title: 'Domina las herramientas que están transformando tu profesión',
                    desc: 'Laboratorios, analítica de datos e inteligencia artificial aplicada a tu campo.',
                    bullets: [
                        'Laboratorios de innovación',
                        'Analítica de datos e IA',
                        'Retos de transformación digital',
                    ],
                    linkLabel: 'Descubre nuestros laboratorios', linkUrl: '',
                    image: '', imageAlt: '', videoUrl: '', duration: '',
                },
                {
                    id: 'vc-4', icon: 'briefcase', tabLabel: 'Empleabilidad',
                    eyebrow: 'Tu carrera profesional',
                    title: 'Da el salto al mercado laboral con acompañamiento desde el primer ciclo',
                    desc: 'Orientación, prácticas y una red de egresados que abre puertas.',
                    bullets: [
                        'Bolsa de trabajo exclusiva',
                        'Asesoría de carrera',
                        'Red de egresados',
                    ],
                    linkLabel: 'Conoce el centro de carrera', linkUrl: '',
                    image: '', imageAlt: '', videoUrl: '', duration: '',
                },
                {
                    id: 'vc-5', icon: 'leaf', tabLabel: 'Sostenibilidad',
                    eyebrow: 'Impacto positivo',
                    title: 'Lidera proyectos que dejan huella en la sociedad y el ambiente',
                    desc: 'Formación e investigación con criterios de sostenibilidad en cada disciplina.',
                    bullets: [
                        'Proyectos de impacto social',
                        'Investigación en sostenibilidad',
                        'Voluntariado universitario',
                    ],
                    linkLabel: 'Explora nuestras iniciativas', linkUrl: '',
                    image: '', imageAlt: '', videoUrl: '', duration: '',
                },
                {
                    id: 'vc-6', icon: 'award', tabLabel: 'Excelencia académica',
                    eyebrow: 'Calidad reconocida',
                    title: 'Estudia en una escuela acreditada y con reconocimiento internacional',
                    desc: 'Docentes con trayectoria y programas evaluados por acreditadoras internacionales.',
                    bullets: [
                        'Acreditaciones internacionales',
                        'Plana docente con experiencia',
                        'Investigación de alto impacto',
                    ],
                    linkLabel: 'Conoce nuestras acreditaciones', linkUrl: '',
                    image: '', imageAlt: '', videoUrl: '', duration: '',
                },
            ],
        },
    },

    InfoKeyFacts: {
        label: 'Datos clave (hasta 4)',
        icon: 'las la-th-list',
        group: 'Info',
        beta: true,
        // La franja de color sangra a todo el ancho: no va dentro de una caja.
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/info/key-facts/Block.vue')),
        initialData: {
            items: [
                { id: 'kf-1', label: 'Duración:', value: '10 semestres académicos' },
                { id: 'kf-2', label: 'Plan:', value: '48 cursos, 200 créditos' },
                { id: 'kf-3', label: 'Modalidad', value: 'Presencial' },
                { id: 'kf-4', label: 'Próximo inicio:', value: 'Marzo de 2027' },
            ],
            colorToken: '--ds-color-univ-management',
        },
    },

    InfoDetailsBand: {
        label: 'Franja de detalles / público objetivo',
        icon: 'las la-bullseye',
        group: 'Info',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/info/details-band/Block.vue')),
        initialData: {
            eyebrow: '',
            title: '¿A quién va dirigido Extended Learning?',
            colorToken: '--ds-color-esan-corp',
            contentWidth: 'full',
            items: [
                {
                    id: 'db-1',
                    icon: 'graduation-cap',
                    title: 'A futuros profesionales',
                    desc: 'Estudiantes de últimos ciclos y egresados recientes que buscan herramientas prácticas para destacarse desde el primer empleo.',
                },
                {
                    id: 'db-2',
                    icon: 'briefcase',
                    title: 'A profesionales en ejercicio',
                    desc: 'Especialistas y líderes de área que desean actualizar sus conocimientos y aplicar metodologías vigentes en proyectos reales.',
                },
            ],
        },
    },

    WhyChooseBand: {
        label: 'Por qué elegirnos (con pictogramas)',
        icon: 'las la-check-double',
        group: 'Info',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/info/why-choose/Block.vue')),
        initialData: {
            eyebrow: '',
            title: 'Por qué elegir estos cursos',
            desc: 'Aprenderás con casos reales, cerca de las empresas y con un programa de habilidades blandas para impulsar tu crecimiento.',
            colorToken: '--ds-color-blue-dark-700',
            backgroundImage: '',
            useDefaultBlueprint: true,
            overlayOpacity: 30,
            image: '',
            imageAlt: 'Comunidad universitaria ESAN',
            imageFocusX: 50,
            imageFocusY: 50,
            hideImageOnTablet: true,
            items: [
                {
                    id: 'wc-1',
                    pictogram: 'elearning',
                    title: 'Aprendizaje flexible',
                    desc: 'Contenidos diseñados para avanzar a tu ritmo desde cualquier lugar.',
                },
                {
                    id: 'wc-2',
                    pictogram: 'certificate-ribbon',
                    title: 'Certificación ESAN',
                    desc: 'Acredita tus competencias con el respaldo de una universidad líder.',
                },
                {
                    id: 'wc-3',
                    pictogram: 'practical-learning',
                    title: 'Enfoque práctico',
                    desc: 'Metodologías aplicables desde el primer día en tu entorno laboral.',
                },
                {
                    id: 'wc-4',
                    pictogram: 'brain-areas',
                    title: 'Múltiples áreas clave',
                    desc: 'Especialización en gestión, tecnología, finanzas, liderazgo e innovación.',
                },
            ],
        },
    },

    AcademicOffer: {
        label: 'Nuestra oferta académica (categorías)',
        icon: 'las la-th-large',
        group: 'Ecosystem',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/ecosystem/academic-offer/Block.vue')),
        initialData: {
            eyebrow: '',
            title: 'Nuestra oferta académica',
            desc: 'Elige el formato que mejor se adapte a tu etapa profesional y objetivos de aprendizaje.',
            backgroundColor: '#F1F5F9',
            items: [
                {
                    id: 'ao-1',
                    variant: 'featured',
                    title: 'Cursos y Talleres',
                    desc: 'Programas cortos y focalizados para adquirir habilidades de aplicación inmediata.',
                    image: '',
                    imageAlt: 'Cursos y Talleres Extended Learning',
                    href: '',
                    target: '',
                    colorToken: '--ds-color-esan-corp',
                    links: [
                        { id: 'aol-1', label: 'Gestión y Negocios', href: '', target: '' },
                        { id: 'aol-2', label: 'Analítica de Datos e IA', href: '', target: '' },
                        { id: 'aol-3', label: 'Liderazgo y Habilidades Blandas', href: '', target: '' },
                    ],
                },
                {
                    id: 'ao-2',
                    variant: 'compact',
                    title: 'Diplomaturas de Especialización',
                    desc: 'Profundiza en un área estratégica con metodología aplicada.',
                    image: '',
                    imageAlt: 'Diplomaturas de Especialización',
                    href: '',
                    target: '',
                    colorToken: '--ds-color-univ-management',
                    links: [],
                },
                {
                    id: 'ao-3',
                    variant: 'compact',
                    title: 'Programas de Alta Especialización',
                    desc: 'Actualización intensiva guiada por expertos de la industria.',
                    image: '',
                    imageAlt: 'Programas de Alta Especialización',
                    href: '',
                    target: '',
                    colorToken: '--ds-color-univ-engineering',
                    links: [],
                },
                {
                    id: 'ao-4',
                    variant: 'compact',
                    title: 'Certificados Internacionales',
                    desc: 'Credenciales académicas con visión global y networking activo.',
                    image: '',
                    imageAlt: 'Certificados Internacionales',
                    href: '',
                    target: '',
                    colorToken: '--ds-color-univ-economics',
                    links: [],
                },
            ],
        },
    },

    AboutCareer: {
        label: 'Acerca de la carrera',
        icon: 'las la-graduation-cap',
        group: 'About',
        beta: true,
        // Sección blanca con su propio ancho máximo, igual que las de `events`.
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/about/career/Block.vue')),
        initialData: {
            title: 'Acerca de la carrera',
            subtitle: 'Formación integral para liderar equipos interdisciplinarios',
            description: 'Nuestra carrera de Administración te ofrece una formación integral y dinámica, con un enfoque estratégico para liderar equipos interdisciplinarios. Aprenderás gestión empresarial, finanzas y marketing, orientado a desarrollar habilidades gerenciales y un espíritu innovador para enfrentar desafíos globales.',
            image: '',
            imageAlt: '',
            imageFocusX: 50,
            imageFocusY: 50,
            videoUrl: '',
            duration: '02:14',
            details: [
                { id: 'ac-d1', label: 'Grado', value: 'Bachiller en Administración' },
                { id: 'ac-d2', label: 'Título', value: 'Licenciado en Administración' },
            ],
            links: [
                { id: 'ac-l1', icon: 'award', label: 'Conoce las certificaciones', url: '', target: '' },
                { id: 'ac-l2', icon: 'briefcase', label: 'Conoce las áreas de especialización', url: '', target: '' },
            ],
        },
    },

    AwardsFeatured: {
        label: 'Reconocimientos (logos)',
        icon: 'las la-award',
        group: 'Awards',
        beta: true,
        // Contenedor full-width para el fondo con contenido interno centrado a 1280px
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/awards/awards-featured/Block.vue')),
        initialData: {
            backgroundColor: 'transparent',
            marginTopToken: '',
            eyebrow: 'CIFRAS QUE RESPALDAN',
            title: '<p>Indicadores de <span style="color: #E3173E;">excelencia ESAN</span></p>',
            desc: 'El prestigio se construye con resultados, reconocimiento internacional y el impacto de nuestros egresados.',
            linkLabel: 'Ver más reconocimientos',
            linkUrl: '',
            // Las cuatro casillas de la maqueta (el tope), vacías para que se suba cada logo.
            awards: [
                { id: 'aw-1', image: '', imageAlt: '' },
                { id: 'aw-2', image: '', imageAlt: '' },
                { id: 'aw-3', image: '', imageAlt: '' },
                { id: 'aw-4', image: '', imageAlt: '' },
            ],
        },
    },

    AwardsFeaturedV2: {
        label: 'Reconocimientos (logos) V2',
        icon: 'las la-award',
        group: 'Awards',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/awards/awards-featured-v2/Block.vue')),
        initialData: {
            eyebrow: 'CIFRAS QUE RESPALDAN',
            title: '<p>Indicadores de <span style="color: #E3173E;">excelencia ESAN</span></p>',
            desc: 'El prestigio se construye con resultados, reconocimiento internacional y el impacto de nuestros egresados.',
            linkLabel: 'Ver más reconocimientos',
            linkUrl: '',
            backgroundColorToken: '--ds-color-univ-management',
            mobileContrastOverlay: true,
            bottomText: '',
            awards: [
                { id: 'awv2-1', image: '', imageAlt: '' },
                { id: 'awv2-2', image: '', imageAlt: '' },
                { id: 'awv2-3', image: '', imageAlt: '' },
                { id: 'awv2-4', image: '', imageAlt: '' },
            ],
        },
    },

    CardsImageGrid: {
        label: 'Tarjetas con imagen (grilla)',
        icon: 'las la-th-large',
        group: 'Cards',
        beta: true,
        // Sección blanca con su propio ancho máximo, igual que las de `events`.
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/image-grid/Block.vue')),
        initialData: {
            eyebrow: 'Comunidad y vida ESAN',
            title: 'Más que una institución académica',
            desc: '',
            linkLabel: '',
            linkUrl: '',
            // Las seis tarjetas de la maqueta, sin foto para que se suba cada una.
            cards: [
                { id: 'ig-1', image: '', imageAlt: '', title: 'Vida universitaria', desc: 'Descripción de la categoría del banner', href: '' },
                { id: 'ig-2', image: '', imageAlt: '', title: 'Deportes', desc: 'Descripción de la categoría del banner', href: '' },
                { id: 'ig-3', image: '', imageAlt: '', title: 'Cultura', desc: 'Descripción de la categoría del banner', href: '' },
                { id: 'ig-4', image: '', imageAlt: '', title: 'Networking', desc: 'Descripción de la categoría del banner', href: '' },
                { id: 'ig-5', image: '', imageAlt: '', title: 'Eventos', desc: 'Descripción de la categoría del banner', href: '' },
                { id: 'ig-6', image: '', imageAlt: '', title: 'Alumni', desc: 'Descripción de la categoría del banner', href: '' },
            ],
        },
    },

    CardsAdmisionPregrado: {
        label: 'Admisión de pregrado',
        icon: 'las la-graduation-cap',
        group: 'Cards',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/admision-pregrado/Block.vue')),
        initialData: {
            title: 'Modalidades de Admisión Pregrado',
            desc: 'Te ofrecemos distintas opciones para el momento de postular con nosotros.',
            linkLabel: 'Conoce todas las modalidades',
            linkUrl: '',
            cardCount: 4,
            cards: [
                {
                    id: 'ap-1',
                    image: '',
                    imageAlt: '',
                    title: 'Examen de Admisión Regular',
                    desc: '',
                    href: '',
                },
                {
                    id: 'ap-2',
                    image: '',
                    imageAlt: '',
                    title: 'Reconocimiento al Rendimiento Escolar (REE)',
                    desc: '',
                    href: '',
                },
                {
                    id: 'ap-3',
                    image: '',
                    imageAlt: '',
                    title: 'PRE universidad ESAN',
                    desc: '',
                    href: '',
                },
                {
                    id: 'ap-4',
                    image: '',
                    imageAlt: '',
                    title: 'Bachillerato Internacional',
                    desc: '',
                    href: '',
                },
            ],
        },
    },

    CardsVersion2: {
        label: 'Tarjetas compactas (versión 2)',
        icon: 'las la-th-large',
        group: 'Cards',
        beta: true,
        // Fondo suave que sangra a todo el ancho con contenedor centrado.
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/cards-version-2/Block.vue')),
        initialData: {
            backgroundColor: '#F1F5F9',
            eyebrow: '+ PREGRADO',
            eyebrowColorToken: '--ds-color-univ-management',
            title: 'Carreras universitarias en ciencias administrativas',
            desc: '',
            cards: [
                { id: 'cv2-1', icon: 'graduation-cap', title: 'Titulo', desc: 'Descripcion corta', href: '' },
                { id: 'cv2-2', icon: 'graduation-cap', title: 'Administración y Finanzas', desc: '', href: '' },
                { id: 'cv2-3', icon: 'graduation-cap', title: 'Administración y Marketing', desc: '', href: '' },
                { id: 'cv2-4', icon: 'graduation-cap', title: 'Administración y Negocios Internacionales', desc: '', href: '' },
                { id: 'cv2-5', icon: 'graduation-cap', title: 'Contabilidad', desc: '', href: '' },
            ],
        },
    },

    CardsReasonVersion3: {
        label: 'Tarjetas de razones (versión 3)',
        icon: 'las la-th-large',
        group: 'Cards',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/cards-reason-version-3/Block.vue')),
        initialData: {
            eyebrow: '',
            title: '¿Por qué elegir a ESAN?',
            desc: '',
            cards: [
                { id: 'cr3-1', number: '1º', label: 'Ranking Merco Empresas 2025 - Sector Educación', href: '' },
                { id: 'cr3-2', number: '3º', label: 'Preferencia Carreras Universitarias 2025*', href: '' },
                { id: 'cr3-3', number: '11', label: 'Dobles Grados Internacionales', href: '' },
                { id: 'cr3-4', number: '+130', label: 'Convenios internacionales', href: '' },
            ],
        },
    },

    CardsPillars: {
        label: 'Tarjetas de pilares',
        icon: 'las la-th-large',
        group: 'Cards',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/cards-pillars/Block.vue')),
        initialData: {
            title: 'Nuestros pilares',
            cards: [
                { id: 'pillar-1', icon: 'graduation-cap', title: 'Enfoque de negocios y emprendimientos sostenibles' },
                { id: 'pillar-2', icon: 'graduation-cap', title: 'Experiencia internacional' },
                { id: 'pillar-3', icon: 'graduation-cap', title: 'Conexión empresarial' },
                { id: 'pillar-4', icon: 'graduation-cap', title: 'Innovación y cultura digital' },
                { id: 'pillar-5', icon: 'graduation-cap', title: 'Lifelong skills & Lifelong learning' },
            ],
        },
    },

    CardsDpa: {
        label: 'Programas DPA / Carreras',
        icon: 'las la-user-graduate',
        group: 'Ecosystem',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/cards-dpa/Block.vue')),
        initialData: {
            logoImage: '',
            logoAlt: 'ESAN DPA - Carreras para gente que trabaja',
            logoHeight: 44,
            title: 'Carreras para gente que trabaja',
            desc: 'Diseñado para adultos con experiencia laboral que buscan obtener su título universitario. Estudia a distancia, semipresencial o presencial, con horarios flexibles, y convalida cursos de tus estudios anteriores.',
            linkLabel: 'Descubre más de ESAN DPA',
            linkUrl: '',
            linkTarget: '_self',
            bgType: 'overlay',
            backgroundImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop',
            backgroundColor: '#0B1B3D',
            gradientStart: 'rgba(11, 27, 61, 0.94)',
            gradientEnd: 'rgba(22, 44, 94, 0.88)',
            overlayOpacity: 90,
            cards: [
                {
                    id: 'dpa-1',
                    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
                    imageAlt: 'ESAN Management',
                    title: 'ESAN Management',
                    desc: 'Carreras de ciencias administrativas',
                    url: '',
                    target: '_self',
                },
                {
                    id: 'dpa-2',
                    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800&auto=format&fit=crop',
                    imageAlt: 'ESAN Engineering',
                    title: 'ESAN Engineering',
                    desc: 'Carreras de ingeniería',
                    url: '',
                    target: '_self',
                },
                {
                    id: 'dpa-3',
                    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop',
                    imageAlt: 'ESAN Psychology',
                    title: 'ESAN Psychology',
                    desc: 'Carreras de ciencias sociales',
                    url: '',
                    target: '_self',
                },
                {
                    id: 'dpa-4',
                    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop',
                    imageAlt: 'ESAN Law',
                    title: 'ESAN Law',
                    desc: 'Carreras de derecho',
                    url: '',
                    target: '_self',
                },
            ],
        },
    },

    CardInternational: {
        label: 'Tarjeta de Internacionalización',
        icon: 'las la-globe-americas',
        group: 'Cards',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/card-international/Block.vue')),
        initialData: {
            title: 'Internacionalización',
            desc: 'Tenemos <strong>más de 130 convenios internacionales</strong> y tres tipos de programa. Al volver, convalidas los cursos que aprobaste.',
            image: '/storage/media/pregrado/2026/10/img_hero_esan_internacional_001.webp',
            imageAlt: 'Estudiantes de intercambio internacional ESAN',
            backgroundColor: '#E3173E',
            items: [
                {
                    id: 'item-1',
                    icon: 'pin-globe',
                    text: 'Internacionalización desde los primeros ciclos: Global Weeks, Summer & Winter Programs',
                },
                {
                    id: 'item-2',
                    icon: 'handshake',
                    text: '+130 Intercambios internacionales',
                },
                {
                    id: 'item-3',
                    icon: 'grad-cap',
                    text: '+11 oportunidades de Doble Grado',
                },
                {
                    id: 'item-4',
                    icon: 'alumni-group',
                    text: '+300 alumnos han realizado programas de intercambio',
                },
            ],
            buttonText: 'Ver más de Internacionalización',
            buttonLink: '#',
            buttonTarget: '_self',
        },
    },

    CardsInternationalSectionV2: {
        label: 'Sección internacional (versión 2)',
        icon: 'las la-globe-americas',
        group: 'Cards',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/international-section-v2/Block.vue')),
        initialData: {
            backgroundToken: '--ds-color-university',
            eyebrow: 'Internacionalización',
            title: 'Estudia un año de tu carrera en otro país',
            description: 'Tenemos <strong>más de 130 convenios internacionales</strong> y tres tipos de programa. Al volver, convalidas los cursos que aprobaste.',
            image: '',
            imageAlt: '',
            rows: [
                { id: 'international-row-1', title: 'Doble grado', text: 'Dos semestres en <strong>International American University</strong>, en Estados Unidos. Terminas con el bachiller de ESAN y un Bachelor of Business Administration.' },
                { id: 'international-row-2', title: 'Intercambio', text: 'Uno o dos semestres en una universidad extranjera, desde el quinto ciclo y con créditos aprobados.' },
                { id: 'international-row-3', title: 'Programas cortos y Global Week', text: 'Cursos de 3 a 4 semanas en inglés, en verano o invierno, con profesores de otros países.' },
            ],
            buttonText: 'Conoce los programas internacionales',
            buttonLink: '',
            buttonTarget: '',
        },
    },

    GraduateProfile: {
        label: 'Perfil del egresado',
        icon: 'las la-user-graduate',
        group: 'Cards',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cards/graduate-profile/Block.vue')),
        initialData: {
            title: 'Perfil del egresado',
            cards: [
                {
                    id: 'graduate-profile-card-1',
                    title: 'Lo que vas a lograr',
                    intro: 'Al terminar la carrera, podrás:',
                    items: [
                        { id: 'graduate-profile-item-1', text: 'Liderar equipos diversos, gestionar proyectos con liderazgo transformador y comunicar ideas con claridad, resolviendo problemas y negociando con eficacia en entornos multiculturales.' },
                        { id: 'graduate-profile-item-2', text: 'Tomar decisiones estratégicas a partir de técnicas estadísticas y de los fundamentos teóricos y prácticos de la contabilidad financiera y de gestión, apoyado en la tecnología y la innovación empresarial.' },
                    ],
                },
                {
                    id: 'graduate-profile-card-2',
                    title: 'Dónde vas a trabajar',
                    intro: 'Podrás desempeñarte en:',
                    items: [
                        { id: 'graduate-profile-item-3', text: 'Roles directivos y de asesoramiento en diversos sectores empresariales, como gerente de operaciones, consultor empresarial y analista de procesos.' },
                        { id: 'graduate-profile-item-4', text: 'El sector público o entidades sin fines de lucro.' },
                        { id: 'graduate-profile-item-5', text: 'La docencia y la investigación en gestión empresarial.' },
                    ],
                },
            ],
        },
    },

    EcosystemDpa: {
        label: 'Elige tu carrera (DPA)',
        icon: 'las la-sitemap',
        group: 'Ecosystem',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/ecosystem/ecosystem-dpa/Block.vue')),
        initialData: {
            eyebrow: '',
            title: 'Elige tu carrera',
            desc: '8 carreras de 10 semestres, con título a nombre de la Nación. Entra a cada una para ver su plan de estudios y sus modalidades.',
            backgroundColor: '#F1F5F9',
            items: [
                {
                    id: 'edpa-1',
                    title: 'ESAN Management',
                    desc: 'Carreras de ciencias administrativas',
                    image: '',
                    imageAlt: 'ESAN Management',
                    href: '',
                    target: '',
                    colorToken: '--ds-color-univ-dpa',
                    links: [
                        { id: 'edpa-1-l1', label: 'Administración con mención en Dirección de Empresas', href: '', target: '' },
                        { id: 'edpa-1-l2', label: 'Marketing y Dirección Comercial', href: '', target: '' },
                        { id: 'edpa-1-l3', label: 'Negocios Internacionales', href: '', target: '' },
                        { id: 'edpa-1-l4', label: 'Contabilidad y Finanzas', href: '', target: '' },
                    ],
                },
                {
                    id: 'edpa-2',
                    title: 'ESAN Engineering',
                    desc: 'Carreras de ingeniería',
                    image: '',
                    imageAlt: 'ESAN Engineering',
                    href: '',
                    target: '',
                    colorToken: '--ds-color-univ-dpa',
                    links: [
                        { id: 'edpa-2-l1', label: 'Ingeniería de Sistemas', href: '', target: '' },
                        { id: 'edpa-2-l2', label: 'Ingeniería Industrial', href: '', target: '' },
                    ],
                },
                {
                    id: 'edpa-3',
                    title: 'ESAN Law',
                    desc: 'Carreras de derecho',
                    image: '',
                    imageAlt: 'ESAN Law',
                    href: '',
                    target: '',
                    colorToken: '--ds-color-univ-dpa',
                    links: [
                        { id: 'edpa-3-l1', label: 'Derecho', href: '', target: '' },
                    ],
                },
                {
                    id: 'edpa-4',
                    title: 'ESAN Psychology',
                    desc: 'Carreras de ciencias sociales',
                    image: '',
                    imageAlt: 'ESAN Psychology',
                    href: '',
                    target: '',
                    colorToken: '--ds-color-univ-dpa',
                    links: [
                        { id: 'edpa-4-l1', label: 'Psicología', href: '', target: '' },
                    ],
                },
            ],
        },
    },

    EcosystemAboutDpa: {
        label: '¿Qué es ESAN DPA?',
        icon: 'las la-play-circle',
        group: 'Ecosystem',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/ecosystem/about-dpa/Block.vue')),
        initialData: {
            eyebrow: '',
            title: '¿Qué es ESAN DPA?',
            description: 'Desde 2013, ESAN DPA forma a adultos con experiencia laboral que quieren obtener su título universitario. Es la misma exigencia académica de la Universidad ESAN, con horarios pensados para quien trabaja. Las clases parten de lo que ya sabes: la metodología se basa en la andragogía, la enseñanza para adultos.',
            primaryButton: {
                label: 'Ver modalidades de ingreso',
                url: '',
                target: '',
            },
            secondaryButton: {
                label: 'Ver proceso de inscripción',
                url: '',
                target: '',
            },
            image: '',
            imageAlt: '¿Qué es ESAN DPA?',
            imageFocusX: 50,
            imageFocusY: 50,
            videoUrl: '',
            duration: '02:14',
            backgroundColor: '#FFFFFF',
        },
    },

    StudyModalitiesDpa: {
        label: 'Modalidades de estudios (DPA)',
        icon: 'las la-laptop-house',
        group: 'Ecosystem',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/ecosystem/study-modalities/Block.vue')),
        initialData: {
            title: 'Modalidades de estudios',
            subtitle: 'Llevas tus clases desde el campus, desde casa o el lugar que escojas.',
            badges: [
                { id: 'smd-1', label: 'PRESENCIAL' },
                { id: 'smd-2', label: 'SEMIPRESENCIAL' },
                { id: 'smd-3', label: 'A DISTANCIA' },
            ],
            image: '',
            imageAlt: 'Modalidades de estudios ESAN DPA',
            backgroundImage: '',
            backgroundOverlayOpacity: 20,
            panelColorToken: '--ds-color-univ-dpa',
        },
    },

    InfoConveniosDpa: {
        label: 'Convenios internacionales (DPA)',
        icon: 'las la-globe-americas',
        group: 'Info',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/info/convenios-internacionales/Block.vue')),
        initialData: {
            eyebrow: 'internacionalización',
            title: 'Convenios académicos internacionales',
            cards: [
                {
                    id: 'conv-1',
                    image: '',
                    imageAlt: 'Campus de Florida Gulf Coast University',
                    logo: '',
                    logoAlt: 'logo de Florida Gulf Coast',
                    logoHeight: 96,
                    desc: 'Cursa electivos convalidables dentro de la malla del DPA y continúa la Maestría en Administración (MBA) en Florida Gulf Coast University (FGCU).',
                },
                {
                    id: 'conv-2',
                    image: '',
                    imageAlt: 'Campus de International American University',
                    logo: '',
                    logoAlt: 'logo de International American University',
                    logoHeight: 59,
                    desc: 'Obtén un doble grado internacional a través de nuestro convenio con International American University: Bachelor in Business Administration (BBA). Consulta las carreras que aplican.',
                },
            ],
            button: {
                label: 'Descubre ESAN Internacional',
                url: '',
                target: '',
            },
        },
    },

    CtaBandImage: {
        label: 'CTA con imagen',
        icon: 'las la-image',
        group: 'CtaBrands',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cta/ctaband-image/Block.vue')),
        initialData: {
            eyebrow: 'Educación Ejecutiva',
            title: 'Lleva la gestión de tu empresa al siguiente nivel',
            desc: 'Programas para gerentes y directivos en actividad, diseñados junto a las principales empresas del país.',
            image: '',
            imageAlt: '',
            buttonCount: 2,
            primary: { label: 'Ver programas ejecutivos', url: '' },
            secondary: { label: 'Habla con un asesor', url: '' },
        },
    },

    CtaBanner: {
        label: 'CTA Banner con imagen',
        icon: 'las la-image',
        group: 'CtaBrands',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/cta/cta-banner/Block.vue')),
        initialData: {
            eyebrow: '',
            eyebrowAsH2: false,
            title: 'Expande tus habilidades con Extended Learning',
            desc: 'Aprende con programas prácticos, diseñados para impulsar tu camino y adaptarse a tus objetivos.',
            buttonLabel: 'Inscríbete ahora',
            buttonNegative: false,
            buttonUrl: '',
            buttonTarget: '',
            panelColorToken: '--ds-color-univ-management',
            image: '',
            imageAlt: '',
            imageFocusX: 50,
            imageFocusY: 50,
        },
    },

    CtaBandFullImage: {
        label: 'CTA con imagen de fondo',
        icon: 'las la-images',
        group: 'CtaBrands',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cta/ctaband-full-image/Block.vue')),
        initialData: {
            eyebrow: 'Admisión 2026',
            title: 'Título del CTA band hasta 2 líneas de contenido',
            desc: 'Texto de apoyo del CTA band hasta 2 líneas de contenido, para acompañar al título.',
            image: '',
            imageAlt: '',
            buttonCount: 2,
            primary: { label: 'Botón primario', url: '' },
            secondary: { label: 'Botón secundario', url: '' },
        },
    },

    CtaBandSolid: {
        label: 'CTA sólido de marca',
        icon: 'las la-bullhorn',
        group: 'CtaBrands',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cta/ctaband-solid/Block.vue')),
        initialData: {
            eyebrow: 'Admisión 2026',
            title: '¿Listo para dar el siguiente paso?',
            desc: 'Inicia tu postulación hoy y asegura tu vacante en el proceso de admisión 2026.',
            buttonCount: 1,
            primary: { label: 'Postula ahora', url: '' },
            secondary: { label: '', url: '' },
        },
    },

    CtaBandCompact: {
        label: 'CTA compacto',
        icon: 'las la-info-circle',
        group: 'CtaBrands',
        beta: true,
        // Pensado para insertarse dentro de una columna de contenido.
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/cta/ctaband-compact/Block.vue')),
        initialData: {
            icon: 'help-circle',
            title: '¿Tienes dudas sobre el proceso de admisión?',
            desc: 'Nuestros asesores académicos te acompañan en cada paso.',
            linkLabel: 'Habla con un asesor',
            linkUrl: '',
        },
    },

    CtaBandContact: {
        label: 'CTA Band de contacto',
        icon: 'las la-address-card',
        group: 'CtaBrands',
        beta: true,
        isBoxed: false,
        component: defineAsyncComponent(() => import('../components/block-beta/cta/ctaband-contact/Block.vue')),
        initialData: {
            title: 'Habla con la Oficina de Admisión',
            description: 'Atención presencial en el campus de lunes a viernes, de 10:00 a. m. a 6:45 p. m. Por teléfono y correo, también los sábados, de 9:00 a. m. a 12:45 p. m.',
            contacts: [
                { id: 'contact-whatsapp', icon: 'phone', label: 'WhatsApp', url: 'https://wa.me/51942027445' },
                { id: 'contact-phone', icon: 'phone', label: '+51 942 027 445', url: 'tel:+51942027445' },
                { id: 'contact-email', icon: 'mail', label: 'admisión@esan.edu.pe', url: 'mailto:admision@esan.edu.pe' },
            ],
            buttonLabel: 'Preinscríbete',
            buttonUrl: '',
            buttonTarget: '',
        },
    },

    FaqAccordion: {
        label: 'Preguntas frecuentes (Acordeón)',
        icon: 'las la-question-circle',
        group: 'Faq',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/faq/faq-accordion/Block.vue')),
        initialData: {
            eyebrow: '',
            title: 'Preguntas Frecuentes',
            desc: '',
            showSearch: true,
            searchPlaceholder: 'Busca tu pregunta (ej. becas, carreras, virtual, acreditación)...',
            items: [
                {
                    id: 'faq-1',
                    question: '¿Cuánto cuesta estudiar Administración?',
                    answer: 'El costo de la carrera varía según la escala de pago asignada en el proceso de admisión. Contamos con diversas escalas y facilidades de financiamiento.',
                    defaultOpen: false,
                },
                {
                    id: 'faq-2',
                    question: '¿Cómo se asigna mi escala de pago?',
                    answer: 'La escala se determina mediante una evaluación socioeconómica familiar al momento de postular.',
                    defaultOpen: false,
                },
                {
                    id: 'faq-3',
                    question: '¿Qué necesito para postular por examen regular?',
                    answer: 'Haber culminado o estar cursando el quinto de secundaria, copia de DNI y completar la ficha de inscripción en línea.',
                    defaultOpen: false,
                },
                {
                    id: 'faq-4',
                    question: '¿Cómo es el examen de admisión?',
                    answer: 'Evalúa aptitud académica (razonamiento verbal y matemático) y conocimientos generales.',
                    defaultOpen: false,
                },
                {
                    id: 'faq-5',
                    question: 'Horarios de clase',
                    answer: 'Las clases se dictan en turnos regulares de lunes a viernes, con acceso a laboratorios y biblioteca.',
                    defaultOpen: false,
                },
                {
                    id: 'faq-6',
                    question: '¿Qué es el Ciclo 0 y puedo convalidarlo?',
                    answer: 'Es un ciclo de nivelación y pre-formación en Comunicaciones y Matemática que puedes convalidar mediante examen de suficiencia.',
                    defaultOpen: false,
                },
            ],
        },
    },

    MallaCurricular: {
        label: 'Malla curricular (Ciclos)',
        icon: 'las la-graduation-cap',
        group: 'Curriculum',
        beta: true,
        isBoxed: true,
        component: defineAsyncComponent(() => import('../components/block-beta/curriculum/malla-curricular/Block.vue')),
        initialData: {
            eyebrow: 'Diez ciclos y 200 créditos',
            title: 'Malla curricular',
            desc: 'Diez ciclos organizados en cinco años, con un ciclo cero de nivelación en Comunicaciones y Matemática que puedes convalidar por examen.',
            showAlert: true,
            alertText: 'El plan de estudios puede tener cambios y modificaciones.',
            showModalities: false,
            showDownload: false,
            downloadLabel: 'Descargar malla curricular',
            downloadUrl: '#',
            downloadTarget: '_blank',
            downloadIcon: 'download',
            downloadAlign: 'left',
            bulletColorToken: '--ds-color-esan-corp',
            modalities: [
                { label: 'Presencial', url: '#' },
                { label: 'Semipresencial', url: '#' },
                { label: 'A distancia', url: '#' },
            ],
            years: [
                {
                    id: 'year-1',
                    number: '01',
                    title: 'Primer año',
                    defaultOpen: true,
                    cycles: [
                        {
                            id: 'cycle-0',
                            name: 'Ciclo 0 (pre-formación)',
                            note: 'Los cursos de Pre-Formación pueden ser convalidados por examen.',
                            courses: [
                                { id: 'c-0-1', name: 'Comunicaciones' },
                                { id: 'c-0-2', name: 'Herramientas Digitales' },
                                { id: 'c-0-3', name: 'Matemáticas' },
                            ],
                        },
                        {
                            id: 'cycle-1',
                            name: 'Ciclo 1',
                            courses: [
                                { id: 'c-1-1', name: 'Gestión empresarial, finanzas y marketing' },
                                { id: 'c-1-2', name: 'Análisis de Datos I' },
                                { id: 'c-1-3', name: 'Comunicación y Literatura I' },
                                { id: 'c-1-4', name: 'Filosofía y Ética' },
                                { id: 'c-1-5', name: 'Pensamiento Crítico' },
                                { id: 'c-1-6', name: 'Pre Cálculo' },
                                { id: 'c-1-7', name: '<strong>Taller: Desarrollo de Competencias Personales I</strong>' },
                            ],
                        },
                        {
                            id: 'cycle-2',
                            name: 'Ciclo 2',
                            courses: [
                                { id: 'c-2-1', name: 'Cálculo I' },
                                { id: 'c-2-2', name: 'Comportamiento Humano en las Organizaciones' },
                                { id: 'c-2-3', name: 'Comunicación y Literatura II' },
                                { id: 'c-2-4', name: 'Contabilidad General' },
                                { id: 'c-2-5', name: 'Estadística y Probabilidades' },
                                { id: 'c-2-6', name: 'Fundamentos de Marketing' },
                                { id: 'c-2-7', name: '<strong>Taller: Desarrollo de Competencias Profesionales I</strong>' },
                                { id: 'c-2-8', name: '<strong>Mérito de Complemento Curricular I</strong>' },
                            ],
                        },
                    ],
                },
                {
                    id: 'year-2',
                    number: '02',
                    title: 'Segundo año',
                    defaultOpen: false,
                    cycles: [
                        {
                            id: 'cycle-3',
                            name: 'Ciclo 3',
                            courses: [
                                { id: 'c-3-1', name: 'Microeconomía' },
                                { id: 'c-3-2', name: 'Costos y Presupuestos' },
                                { id: 'c-3-3', name: 'Fundamentos de Finanzas' },
                                { id: 'c-3-4', name: 'Métodos Cuantitativos para los Negocios' },
                                { id: 'c-3-5', name: 'Derecho Empresarial' },
                            ],
                        },
                        {
                            id: 'cycle-4',
                            name: 'Ciclo 4',
                            courses: [
                                { id: 'c-4-1', name: 'Macroeconomía' },
                                { id: 'c-4-2', name: 'Gestión del Talento Humano' },
                                { id: 'c-4-3', name: 'Finanzas Corporativas' },
                                { id: 'c-4-4', name: 'Investigación de Mercados' },
                                { id: 'c-4-5', name: 'Operaciones y Logística' },
                            ],
                        },
                    ],
                },
                {
                    id: 'year-3',
                    number: '03',
                    title: 'Tercer año',
                    defaultOpen: false,
                    cycles: [
                        {
                            id: 'cycle-5',
                            name: 'Ciclo 5',
                            courses: [
                                { id: 'c-5-1', name: 'Estrategia Empresarial' },
                                { id: 'c-5-2', name: 'Marketing Estratégico' },
                                { id: 'c-5-3', name: 'Gestión de Procesos' },
                                { id: 'c-5-4', name: 'Econometría Aplicada' },
                            ],
                        },
                        {
                            id: 'cycle-6',
                            name: 'Ciclo 6',
                            courses: [
                                { id: 'c-6-1', name: 'Comercio y Negocios Internacionales' },
                                { id: 'c-6-2', name: 'Evaluación Privada de Proyectos' },
                                { id: 'c-6-3', name: 'Sistemas Integrados de Información (ERP)' },
                                { id: 'c-6-4', name: 'Liderazgo y Negociación' },
                            ],
                        },
                    ],
                },
                {
                    id: 'year-4',
                    number: '04',
                    title: 'Cuarto año',
                    defaultOpen: false,
                    cycles: [
                        {
                            id: 'cycle-7',
                            name: 'Ciclo 7',
                            courses: [
                                { id: 'c-7-1', name: 'Innovación y Modelos de Negocio' },
                                { id: 'c-7-2', name: 'Dirección Comercial' },
                                { id: 'c-7-3', name: 'Finanzas Internacionales' },
                                { id: 'c-7-4', name: 'Curso Electivo I' },
                            ],
                        },
                        {
                            id: 'cycle-8',
                            name: 'Ciclo 8',
                            courses: [
                                { id: 'c-8-1', name: 'Supply Chain Management' },
                                { id: 'c-8-2', name: 'Business Analytics' },
                                { id: 'c-8-3', name: 'Gestión del Cambio Organizacional' },
                                { id: 'c-8-4', name: 'Curso Electivo II' },
                            ],
                        },
                    ],
                },
                {
                    id: 'year-5',
                    number: '05',
                    title: 'Quinto año',
                    defaultOpen: false,
                    cycles: [
                        {
                            id: 'cycle-9',
                            name: 'Ciclo 9',
                            courses: [
                                { id: 'c-9-1', name: 'Seminario de Tesis I' },
                                { id: 'c-9-2', name: 'Gerencia Estratégica Global' },
                                { id: 'c-9-3', name: 'Ética y Responsabilidad Social Empresarial' },
                                { id: 'c-9-4', name: 'Curso Electivo III' },
                            ],
                        },
                        {
                            id: 'cycle-10',
                            name: 'Ciclo 10',
                            courses: [
                                { id: 'c-10-1', name: 'Seminario de Tesis II' },
                                { id: 'c-10-2', name: 'Simulación de Negocios (Capstone)' },
                                { id: 'c-10-3', name: 'Gobierno Corporativo' },
                                { id: 'c-10-4', name: 'Curso Electivo IV' },
                            ],
                        },
                    ],
                },
            ],
        },
    },


};

/* -------------------------------------------------------------------------- */
/* BETA — catálogo propio                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Categorías de los bloques beta.
 *
 * Son independientes de `baseGroups` a propósito: ningún id coincide con los
 * del catálogo clásico, así que los bloques beta nunca aparecen mezclados con
 * él. El panel izquierdo los agrupa por estas categorías en su propia pestaña.
 */
const betaBaseGroups = [
    // 'Formularios' no coincide con ningún id de baseGroups: no se cuela en el catálogo clásico.
    { id: 'Formularios', label: 'Formularios', color: 'outline-primary', icon: 'las la-wpforms' },
    { id: 'CtaBrands', label: 'CTA & Brands', color: 'outline-danger', icon: 'las la-bullhorn' },
    { id: 'Events', label: 'Events', color: 'outline-primary', icon: 'las la-calendar' },
    // 'Testimonials' y no 'Testimonios': el id de baseGroups no debe repetirse
    // aquí, o los bloques beta acabarían mezclados con el catálogo clásico.
    { id: 'Testimonials', label: 'Testimonials', color: 'outline-warning', icon: 'las la-quote-right' },
    // 'Heros' y no 'Hero': ese id ya es el de la categoría clásica de portadas.
    // Repetirlo colaría este bloque también en el catálogo viejo, porque
    // blockGroups filtra por id sin descartar los beta.
    { id: 'Heros', label: 'Heros', color: 'outline-info', icon: 'las la-images' },
    { id: 'Ecosystem', label: 'Ecosystem', color: 'outline-success', icon: 'las la-sitemap' },
    // 'Info' no coincide con ningún id de baseGroups: no se cuela en el catálogo clásico.
    { id: 'Info', label: 'Info', color: 'outline-secondary', icon: 'las la-info-circle' },
    // 'Awards' no coincide con ningún id de baseGroups: no se cuela en el catálogo clásico.
    { id: 'Awards', label: 'Awards', color: 'outline-dark', icon: 'las la-award' },
    // 'Cards' no coincide con ningún id de baseGroups: no se cuela en el catálogo clásico.
    { id: 'Cards', label: 'Cards', color: 'outline-success', icon: 'las la-th-large' },
    { id: 'Navigation', label: 'Navegación', color: 'outline-primary', icon: 'las la-compass' },
    // 'About' no coincide con ningún id de baseGroups: no se cuela en el catálogo clásico.
    { id: 'About', label: 'About', color: 'outline-info', icon: 'las la-id-card' },
    { id: 'Faq', label: 'FAQ', color: 'outline-secondary', icon: 'las la-question-circle' },
    { id: 'Curriculum', label: 'Malla / Carrera', color: 'outline-success', icon: 'las la-graduation-cap' },
];

/** Claves de los bloques marcados como beta, sin agrupar. */
export const betaBlockKeys = Object.keys(BLOCK_REGISTRY).filter(
    key => BLOCK_REGISTRY[key].beta === true
);

/** Bloques beta agrupados por categoría, en el mismo formato que blockGroups. */
export const betaBlockGroups = betaBaseGroups.map(group => ({
    ...group,
    keys: betaBlockKeys.filter(key => BLOCK_REGISTRY[key].group === group.id),
}));

/**
 * Bloques beta sin categoría reconocida.
 *
 * Existe para que un bloque nuevo no desaparezca del panel por olvidar darle
 * una categoría o por escribirla mal: se muestra aparte en lugar de perderse.
 */
export const betaUngroupedKeys = betaBlockKeys.filter(
    key => !betaBaseGroups.some(group => group.id === BLOCK_REGISTRY[key].group)
);

export const BlockComponents = Object.keys(BLOCK_REGISTRY).reduce((acc, key) => {
    acc[key] = BLOCK_REGISTRY[key].component;
    return acc;
}, {} as Record<string, any>);

export const BlockLabels = Object.keys(BLOCK_REGISTRY).reduce((acc, key) => {
    acc[key] = BLOCK_REGISTRY[key].label;
    return acc;
}, {} as Record<string, string>);

export const blockIcons = Object.keys(BLOCK_REGISTRY).reduce((acc, key) => {
    acc[key] = BLOCK_REGISTRY[key].icon;
    return acc;
}, {} as Record<string, string>);

//Resolvedores limpios de lógica pública
// resolveBlock también resuelve components/pre_elements (ELEMENTS_REGISTRY) como
// fallback: así el mismo mecanismo de "agregar bloque" (addBlock en
// usePageBuilder.ts) sirve para insertar un elemento en el canvas para verlo
// en contexto real. No tienen entrada en editorRegistry.ts a propósito: al no
// existir editor para su type, resolveEditor(type) devuelve null y el panel
// de edición simplemente no muestra nada para ellos — sin necesitar una
// bandera "sin editor" aparte, es el mismo comportamiento que ya tienen otros
// bloques de este registry con su editor comentado.
export const resolveBlock = (type: string) => BlockComponents[type] || ELEMENTS_REGISTRY[type]?.component || null;
export const getInitialData = (type: string) => JSON.parse(JSON.stringify(BLOCK_REGISTRY[type]?.initialData || {}));
