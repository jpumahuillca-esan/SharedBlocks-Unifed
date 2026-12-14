import { normalizeImageFocusProfiles, type ImageFocusProfiles } from '../../../../../helpers/imageFocus';
import { normalizeLinkTarget, type LinkTarget } from '../../../../../helpers/linkTarget';

export interface ProgramBannerCard {
  id: string;
  title: string;
  description: string;
  durationLabel: string;
  durationValue: string;
  modalityLabel: string;
  modalityValue: string;
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: LinkTarget | '';
  image: string;
  imageAlt: string;
  imageFocusProfiles: ImageFocusProfiles;
}

export interface ProgramBannersGridData {
  eyebrow: string;
  title: string;
  subtitle: string;
  cards: ProgramBannerCard[];
}

export const createProgramBannerCard = (index = 0): ProgramBannerCard => ({
  id: `program-banner-${Date.now()}-${index}`,
  title: `Programa Ejecutivo ${index + 1}`,
  description: 'Descripción breve del programa.',
  durationLabel: 'Duración:',
  durationValue: '6 meses aprox.',
  modalityLabel: 'Modalidad:',
  modalityValue: 'Online o presencial',
  ctaLabel: 'Conoce los programas',
  ctaUrl: '',
  ctaTarget: '',
  image: '',
  imageAlt: '',
  imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
});

export const DEFAULT_PROGRAM_BANNERS_GRID: ProgramBannersGridData = {
  eyebrow: '',
  title: 'Nuestros programas ejecutivos para cada etapa de tu carrera',
  subtitle: '',
  cards: [
    {
      id: 'pbg-1',
      title: 'Programa Avanzado en Dirección de Empresas - PADE',
      description: 'Para dar el salto a un cargo gerencial o ejercerlo con una visión de toda la empresa.',
      durationLabel: 'Duración:',
      durationValue: '11 meses aprox.',
      modalityLabel: 'Modalidad:',
      modalityValue: 'Presencial y semipresencial',
      ctaLabel: 'Conoce los programas',
      ctaUrl: '',
      ctaTarget: '',
      image: '',
      imageAlt: 'PADE',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'pbg-2',
      title: 'Programa de Alta Especialización',
      description: 'Para ser un Referente, Amplía y Profundiza tus conocimientos',
      durationLabel: 'Duración:',
      durationValue: '8 a 9 meses aprox.',
      modalityLabel: 'Modalidad:',
      modalityValue: 'Online o presencial',
      ctaLabel: 'Conoce los programas',
      ctaUrl: '',
      ctaTarget: '',
      image: '',
      imageAlt: 'Programa de Alta Especialización',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'pbg-3',
      title: 'Diplomas',
      description: 'Texto para descripcion del programa máximo 2 líneas',
      durationLabel: 'Duración:',
      durationValue: '5 a 7 meses',
      modalityLabel: 'Modalidad:',
      modalityValue: 'Presencial y semipresencial',
      ctaLabel: 'Conoce los programas',
      ctaUrl: '',
      ctaTarget: '',
      image: '',
      imageAlt: 'Diplomas',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'pbg-4',
      title: 'Programa de Especialización para Ejecutivos - PEE',
      description: 'Especialización en áreas clave como: Empresarial, Sectores y Derecho para Negocios.',
      durationLabel: 'Duración:',
      durationValue: '2 meses por curso',
      modalityLabel: 'Modalidad:',
      modalityValue: 'Online o presencial',
      ctaLabel: 'Conoce los programas',
      ctaUrl: '',
      ctaTarget: '',
      image: '',
      imageAlt: 'PEE',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'pbg-5',
      title: 'Cursos Intensivos de Especialidad - CIE',
      description: 'Para dominar un tema puntual de tu área en un mes.',
      durationLabel: 'Duración:',
      durationValue: '11 meses aprox.',
      modalityLabel: 'Modalidad:',
      modalityValue: 'Presencial y semipresencial',
      ctaLabel: 'Conoce los programas',
      ctaUrl: '',
      ctaTarget: '',
      image: '',
      imageAlt: 'CIE',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'pbg-6',
      title: 'Quick Learning - Certificados y Talleres',
      description: 'Texto para descripcion del programa máximo 2 líneas',
      durationLabel: 'Duración:',
      durationValue: '6 a 24 horas',
      modalityLabel: 'Modalidad:',
      modalityValue: 'En línea y en vivo',
      ctaLabel: 'Conoce los programas',
      ctaUrl: '',
      ctaTarget: '',
      image: '',
      imageAlt: 'Quick Learning',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'pbg-7',
      title: 'DPI - Programas Institucionales (Sector públicos/Gobierno)',
      description: 'Si buscas formar a un equipo, no a una persona, hay programas que se diseñan contigo.',
      durationLabel: '',
      durationValue: '',
      modalityLabel: '',
      modalityValue: '',
      ctaLabel: 'Conoce los programas',
      ctaUrl: '',
      ctaTarget: '',
      image: '',
      imageAlt: 'DPI',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
  ],
};

export const normalizeProgramBannersGridData = (
  raw?: Partial<ProgramBannersGridData> | null,
): ProgramBannersGridData => {
  const source = raw ?? {};
  const rawCards = Array.isArray(source.cards) ? source.cards : DEFAULT_PROGRAM_BANNERS_GRID.cards;

  return {
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_PROGRAM_BANNERS_GRID.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_PROGRAM_BANNERS_GRID.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_PROGRAM_BANNERS_GRID.subtitle,
    cards: rawCards.map((card, index) => ({
      id: String(card?.id || `program-banner-${index + 1}`),
      title: typeof card?.title === 'string' ? card.title : '',
      description: typeof card?.description === 'string' ? card.description : '',
      durationLabel: typeof card?.durationLabel === 'string' ? card.durationLabel : 'Duración:',
      durationValue: typeof card?.durationValue === 'string' ? card.durationValue : '',
      modalityLabel: typeof card?.modalityLabel === 'string' ? card.modalityLabel : 'Modalidad:',
      modalityValue: typeof card?.modalityValue === 'string' ? card.modalityValue : '',
      ctaLabel: typeof card?.ctaLabel === 'string' ? card.ctaLabel : '',
      ctaUrl: typeof card?.ctaUrl === 'string' ? card.ctaUrl : '',
      ctaTarget: normalizeLinkTarget(card?.ctaTarget),
      image: typeof card?.image === 'string' ? card.image : '',
      imageAlt: typeof card?.imageAlt === 'string' ? card.imageAlt : '',
      imageFocusProfiles: normalizeImageFocusProfiles(card?.imageFocusProfiles, 50, 50),
    })),
  };
};
