import { normalizeLinkTarget, type LinkTarget } from '../../../../../helpers/linkTarget';

export type ProgramSkillUpsBgVariant = 'default' | 'light';
export type ProgramSkillUpsTitleTone = 'secondary' | 'default';
export type ProgramSkillUpsCtaVariant = 'link' | 'primary' | 'secondary';
export type ProgramSkillUpsCtaAlign = 'left' | 'center' | 'right';

export interface ProgramSkillUpItem {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  showImage: boolean;
  image: string;
  imageAlt: string;
  note: string;
  linkLabel: string;
  linkUrl: string;
  linkTarget: LinkTarget | '';
}

export interface ProgramSkillUpsData {
  backgroundVariant: ProgramSkillUpsBgVariant;
  titleTone: ProgramSkillUpsTitleTone;
  showTitleRule: boolean;
  showBottomBorder: boolean;
  eyebrow: string;
  title: string;
  description: string;
  items: ProgramSkillUpItem[];
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: LinkTarget | '';
  ctaVariant: ProgramSkillUpsCtaVariant;
  ctaAlign: ProgramSkillUpsCtaAlign;
  ctaIcon: string;
}

export const MAX_SKILL_UP_ITEMS = 10;

export const createProgramSkillUpItem = (
  overrides: Partial<ProgramSkillUpItem> = {},
): ProgramSkillUpItem => ({
  id: overrides.id || `psu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  title: typeof overrides.title === 'string' ? overrides.title : 'Nuevo beneficio',
  subtitle: typeof overrides.subtitle === 'string' ? overrides.subtitle : '',
  body: typeof overrides.body === 'string' ? overrides.body : '<p>Describe los beneficios y alcances para el participante.</p>',
  showImage: overrides.showImage === true,
  image: typeof overrides.image === 'string' ? overrides.image : '',
  imageAlt: typeof overrides.imageAlt === 'string' ? overrides.imageAlt : '',
  note: typeof overrides.note === 'string' ? overrides.note : '',
  linkLabel: typeof overrides.linkLabel === 'string' ? overrides.linkLabel : '',
  linkUrl: typeof overrides.linkUrl === 'string' ? overrides.linkUrl : '',
  linkTarget: normalizeLinkTarget(overrides.linkTarget),
});

export const DEFAULT_PROGRAM_SKILL_UPS: ProgramSkillUpsData = {
  backgroundVariant: 'default',
  titleTone: 'secondary',
  showTitleRule: true,
  showBottomBorder: true,
  eyebrow: '',
  title: 'Skill Ups: Beneficios del programa',
  description: '',
  items: [
    createProgramSkillUpItem({
      id: 'psu-1',
      title: 'ESAN Alumni Career Services',
      subtitle: 'Cápsulas de Empleabilidad para Líderes Ejecutivos*',
      body: '<p>Los participantes tendrán acceso a cápsulas especializadas de desarrollo profesional, diseñadas por ESAN Alumni Career Services, orientadas a fortalecer su posicionamiento ejecutivo y potenciar su visibilidad en el mercado laboral.</p><p>A través de contenidos prácticos y de alto valor, recibirán recomendaciones estratégicas orientadas a optimizar su perfil profesional y ampliar sus oportunidades de networking.</p><p>Las cápsulas incluyen contenidos sobre:</p><ul><li>Elaboración estratégica del CV ejecutivo</li><li>Optimización del perfil profesional en LinkedIn para mayor visibilidad en el mercado</li><li>Guía de acceso y uso de la Bolsa de Trabajo ESAN</li></ul><p>Además, contará con invitaciones a charlas complementarias de empleabilidad, orientadas a fortalecer el desarrollo de carrera y la conexión con el mercado laboral.</p>',
      showImage: false,
      note: 'Nota:\n*El contenido de las cápsulas solo estará disponible a través de la plataforma académica durante la vigencia del programa.\n*Las charlas complementarias se desarrollarán en un horario distinto al de las clases y en modalidad virtual en tiempo real. No forman parte de los componentes certificables del programa.',
    }),
    createProgramSkillUpItem({
      id: 'psu-2',
      title: 'ESAN Executive Bootcamp',
      subtitle: '',
      body: '<p>Con el objetivo de complementar tu formación académica, se presenta el ESAN Executive Bootcamp, un evento que consta de seminarios dictados por profesores de diferentes universidades del mundo en formato online en tiempo real, en el que se abordarán temas de actual tendencia y que permitirá a los alumnos de nuestros programas PADE y Programas de Alta Especialización expandir su red de contactos. Estos seminarios serán certificados por ESAN.</p>',
      showImage: true,
      image: '',
      imageAlt: 'ESAN Executive Bootcamp',
      note: '',
    }),
    createProgramSkillUpItem({
      id: 'psu-3',
      title: 'ESAN CONNECTIONS**',
      subtitle: '',
      body: '<p>Podrás asistir hasta 2 visitas empresariales locales para conocer modelos de negocio innovadores, estrategias corporativas y mejores prácticas del mercado.</p>',
      showImage: true,
      image: '',
      imageAlt: 'ESAN Connections',
      note: 'Nota:\n**La visita empresarial es opcional y se programará en un horario diferente al del horario habitual de clase.',
    }),
  ],
  ctaLabel: '',
  ctaUrl: '',
  ctaTarget: '',
  ctaVariant: 'link',
  ctaAlign: 'left',
  ctaIcon: 'arrow-right',
};

export const normalizeProgramSkillUpsData = (
  raw?: Partial<ProgramSkillUpsData> | null,
): ProgramSkillUpsData => {
  const source = raw ?? {};
  const rawItems = Array.isArray(source.items)
    ? source.items.slice(0, MAX_SKILL_UP_ITEMS)
    : DEFAULT_PROGRAM_SKILL_UPS.items;

  return {
    backgroundVariant: source.backgroundVariant === 'light' ? 'light' : 'default',
    titleTone: source.titleTone === 'default' ? 'default' : 'secondary',
    showTitleRule: source.showTitleRule !== false,
    showBottomBorder: source.showBottomBorder !== false,
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : '',
    title: typeof source.title === 'string' ? source.title : DEFAULT_PROGRAM_SKILL_UPS.title,
    description: typeof source.description === 'string' ? source.description : '',
    items: rawItems.map((item, idx) =>
      createProgramSkillUpItem({
        ...item,
        id: String(item?.id || `psu-${idx + 1}`),
      }),
    ),
    ctaLabel: typeof source.ctaLabel === 'string' ? source.ctaLabel : '',
    ctaUrl: typeof source.ctaUrl === 'string' ? source.ctaUrl : '',
    ctaTarget: normalizeLinkTarget(source.ctaTarget),
    ctaVariant:
      source.ctaVariant === 'primary' || source.ctaVariant === 'secondary'
        ? source.ctaVariant
        : 'link',
    ctaAlign:
      source.ctaAlign === 'center' || source.ctaAlign === 'right'
        ? source.ctaAlign
        : 'left',
    ctaIcon: typeof source.ctaIcon === 'string' ? source.ctaIcon.trim() : DEFAULT_PROGRAM_SKILL_UPS.ctaIcon,
  };
};
