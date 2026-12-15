import { normalizeImageFocusProfiles, type ImageFocusProfiles } from '../../../../../helpers/imageFocus';
import { normalizeLinkTarget, type LinkTarget } from '../../../../../helpers/linkTarget';

export interface ProgramSpecializedCard {
  id: string;
  title: string;
  startDateLabel: string;
  startDateValue: string;
  durationLabel: string;
  durationValue: string;
  url: string;
  target: LinkTarget | '';
  image: string;
  imageAlt: string;
  imageFocusProfiles: ImageFocusProfiles;
}

export interface ProgramSpecializedGridData {
  eyebrow: string;
  title: string;
  subtitle: string;
  cards: ProgramSpecializedCard[];
}

export const createProgramSpecializedCard = (index = 0): ProgramSpecializedCard => ({
  id: `psg-card-${Date.now()}-${index}`,
  title: `PADE Internacional ${index + 1}`,
  startDateLabel: 'Inicio:',
  startDateValue: '30 de Marzo, 2027',
  durationLabel: 'Duración:',
  durationValue: '11 meses aprox.',
  url: '',
  target: '',
  image: '',
  imageAlt: '',
  imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
});

const makeDefaultSpecializedCard = (
  id: string,
  title: string,
  startDateValue: string,
  durationValue: string,
): ProgramSpecializedCard => ({
  id,
  title,
  startDateLabel: 'Inicio:',
  startDateValue,
  durationLabel: 'Duración:',
  durationValue,
  url: '',
  target: '',
  image: '',
  imageAlt: title,
  imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
});

export const DEFAULT_PROGRAM_SPECIALIZED_GRID: ProgramSpecializedGridData = {
  eyebrow: '',
  title: 'Nuestros programas especializados',
  subtitle: 'Estés donde estés en tu camino de liderazgo, tenemos un programa adecuado para ti.',
  cards: [
    makeDefaultSpecializedCard('psg-1', 'PADE Internacional en Business Analytics', '21 de octubre, 2026', '24 meses'),
    makeDefaultSpecializedCard('psg-2', 'PADE Internacional en Gestión del Talento Humano', '30 de Marzo, 2027', '11 meses aprox.'),
    makeDefaultSpecializedCard('psg-3', 'PADE Internacional en Business Administration', '30 de Marzo, 2027', '11 meses aprox.'),
    makeDefaultSpecializedCard('psg-4', 'PADE Internacional en Dirección Comercial', '30 de Marzo, 2027', '11 meses aprox.'),
    makeDefaultSpecializedCard('psg-5', 'PADE Internacional en Dirección de Proyectos', '30 de Marzo, 2027', '11 meses aprox.'),
    makeDefaultSpecializedCard('psg-6', 'PADE Internacional en Dirección Financiera', '30 de Marzo, 2027', '11 meses aprox.'),
    makeDefaultSpecializedCard('psg-7', 'PADE Internacional en Marketing Management', '30 de Marzo, 2027', '11 meses aprox.'),
    makeDefaultSpecializedCard('psg-8', 'PADE Internacional en Operaciones y Logística', '30 de Marzo, 2027', '11 meses aprox.'),
  ],
};

export const normalizeProgramSpecializedGridData = (
  raw?: Partial<ProgramSpecializedGridData> | null,
): ProgramSpecializedGridData => {
  const source = raw ?? {};
  const rawCards = Array.isArray(source.cards)
    ? source.cards
    : DEFAULT_PROGRAM_SPECIALIZED_GRID.cards;

  return {
    eyebrow:
      typeof source.eyebrow === 'string'
        ? source.eyebrow
        : DEFAULT_PROGRAM_SPECIALIZED_GRID.eyebrow,
    title:
      typeof source.title === 'string'
        ? source.title
        : DEFAULT_PROGRAM_SPECIALIZED_GRID.title,
    subtitle:
      typeof source.subtitle === 'string'
        ? source.subtitle
        : DEFAULT_PROGRAM_SPECIALIZED_GRID.subtitle,
    cards: rawCards.map((card, index) => ({
      id: String(card?.id || `psg-card-${index + 1}`),
      title: typeof card?.title === 'string' ? card.title : '',
      startDateLabel:
        typeof card?.startDateLabel === 'string' ? card.startDateLabel : 'Inicio:',
      startDateValue: typeof card?.startDateValue === 'string' ? card.startDateValue : '',
      durationLabel:
        typeof card?.durationLabel === 'string' ? card.durationLabel : 'Duración:',
      durationValue: typeof card?.durationValue === 'string' ? card.durationValue : '',
      url: typeof card?.url === 'string' ? card.url : '',
      target: normalizeLinkTarget(card?.target),
      image: typeof card?.image === 'string' ? card.image : '',
      imageAlt: typeof card?.imageAlt === 'string' ? card.imageAlt : '',
      imageFocusProfiles: normalizeImageFocusProfiles(card?.imageFocusProfiles, 50, 50),
    })),
  };
};
