import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';

export interface ExecutiveEducationCard {
  id: string;
  title: string;
  description: string;
  url: string;
  target: string;
}

export interface ExecutiveEducationData {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageFocusX: number;
  imageFocusY: number;
  imageFocusProfiles: ImageFocusProfiles;
  cards: ExecutiveEducationCard[];
}

export const createExecutiveEducationCard = (
  overrides: Partial<ExecutiveEducationCard> = {},
): ExecutiveEducationCard => ({
  id: overrides.id || `exec-edu-card-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  title: typeof overrides.title === 'string' ? overrides.title : 'Nuevo programa',
  description: typeof overrides.description === 'string' ? overrides.description : '',
  url: typeof overrides.url === 'string' ? overrides.url : '',
  target: typeof overrides.target === 'string' ? overrides.target : '',
});

export const DEFAULT_EXECUTIVE_EDUCATION_CARDS: ExecutiveEducationCard[] = [
  {
    id: 'exec-edu-card-1',
    title: 'Programa Avanzado en Dirección de Empresas - PADE',
    description: 'Dirigido a profesionales que aspiren a cargos gerenciales',
    url: '',
    target: '',
  },
  {
    id: 'exec-edu-card-2',
    title: 'Programa de Especialización para Ejecutivos - PEE',
    description: 'Especialización en áreas clave como: Empresarial, Sectores y Derecho para Negocios.',
    url: '',
    target: '',
  },
  {
    id: 'exec-edu-card-3',
    title: 'Programa de Alta Especialización',
    description: 'Para ser un Referente, Amplía y Profundiza tus conocimientos',
    url: '',
    target: '',
  },
  {
    id: 'exec-edu-card-4',
    title: 'Cursos Intensivos de Especialidad - CIE',
    description: 'Cursos intensivos, prácticos y actualizados',
    url: '',
    target: '',
  },
  {
    id: 'exec-edu-card-5',
    title: 'Quick Learning - Certificados y Talleres',
    description: 'Una forma ágil para aplicar herramientas clave desde el primer día',
    url: '',
    target: '',
  },
  {
    id: 'exec-edu-card-6',
    title: 'Diplomas',
    description: 'Desarrolla competencias específicas con visión global.',
    url: '',
    target: '',
  },
  {
    id: 'exec-edu-card-7',
    title: 'DPI - Programas Institucionales (Sector públicos/Gobierno)',
    description: '',
    url: '',
    target: '',
  },
];

export const DEFAULT_EXECUTIVE_EDUCATION: ExecutiveEducationData = {
  title: 'Programas de Educación Ejecutiva',
  subtitle: 'Desde cursos intensivos de un fin de semana al PADE, el programa más senior de ESAN',
  image: '',
  imageAlt: '',
  imageFocusX: 50,
  imageFocusY: 50,
  imageFocusProfiles: normalizeImageFocusProfiles(),
  cards: DEFAULT_EXECUTIVE_EDUCATION_CARDS.map((card) => ({ ...card })),
};

const toFocusPercent = (value: unknown, fallback = 50): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : fallback;
};

export const normalizeExecutiveEducationData = (
  raw?: Partial<ExecutiveEducationData> | null,
): ExecutiveEducationData => {
  const source = raw ?? {};
  const cards = Array.isArray(source.cards)
    ? source.cards
    : DEFAULT_EXECUTIVE_EDUCATION.cards;

  return {
    title: typeof source.title === 'string' ? source.title : DEFAULT_EXECUTIVE_EDUCATION.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_EXECUTIVE_EDUCATION.subtitle,
    image: typeof source.image === 'string' ? source.image : DEFAULT_EXECUTIVE_EDUCATION.image,
    imageAlt: typeof source.imageAlt === 'string' ? source.imageAlt : DEFAULT_EXECUTIVE_EDUCATION.imageAlt,
    imageFocusX: toFocusPercent(source.imageFocusX, 50),
    imageFocusY: toFocusPercent(source.imageFocusY, 50),
    imageFocusProfiles: normalizeImageFocusProfiles(source.imageFocusProfiles),
    cards: cards.map((card, index) => ({
      id: String(card?.id || `exec-edu-card-${index + 1}`),
      title: typeof card?.title === 'string' ? card.title : '',
      description: typeof card?.description === 'string' ? card.description : '',
      url: typeof card?.url === 'string' ? card.url : '',
      target: typeof card?.target === 'string' ? card.target : '',
    })),
  };
};
