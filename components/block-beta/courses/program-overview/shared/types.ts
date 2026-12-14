import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';

export interface ProgramOverviewTableRow {
  id: string;
  label: string;
  value: string;
}

export type ProgramOverviewMosaicCellType = 'card' | 'image';

export interface ProgramOverviewMosaicCell {
  id: string;
  type: ProgramOverviewMosaicCellType;
  bgColorToken: string;
  icon: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFocusX: number;
  imageFocusY: number;
  imageFocusProfiles: ImageFocusProfiles;
}

export interface ProgramOverviewLogo {
  id: string;
  image: string;
  imageAlt: string;
}

export type ProgramOverviewBackground = 'default' | 'light';

export interface ProgramOverviewData {
  backgroundVariant: ProgramOverviewBackground;
  title: string;
  showTitleRule: boolean;
  intro: string;
  showTable: boolean;
  rows: ProgramOverviewTableRow[];
  showActions: boolean;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  primaryCtaTarget: string;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
  secondaryCtaTarget: string;
  showBenefitsDivider: boolean;
  benefitsTitle: string;
  mosaicCells: ProgramOverviewMosaicCell[];
  mosaicFootnote: string;
  showRecognitionsDivider: boolean;
  recognitionsTitle: string;
  showRecognitionsRule: boolean;
  recognitions: ProgramOverviewLogo[];
}

const toFocusPercent = (value: unknown, fallback = 50): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : fallback;
};

export const createProgramOverviewRow = (
  overrides: Partial<ProgramOverviewTableRow> = {},
): ProgramOverviewTableRow => ({
  id: overrides.id || `po-row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  label: typeof overrides.label === 'string' ? overrides.label : 'Campo',
  value: typeof overrides.value === 'string' ? overrides.value : '',
});

export const createProgramOverviewMosaicCell = (
  overrides: Partial<ProgramOverviewMosaicCell> = {},
): ProgramOverviewMosaicCell => ({
  id: overrides.id || `po-cell-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  type: overrides.type === 'image' ? 'image' : 'card',
  bgColorToken:
    typeof overrides.bgColorToken === 'string' && overrides.bgColorToken
      ? overrides.bgColorToken
      : '--ds-color-surface-primary',
  icon: typeof overrides.icon === 'string' && overrides.icon ? overrides.icon : 'laptop',
  title: typeof overrides.title === 'string' ? overrides.title : 'Nuevo beneficio',
  description: typeof overrides.description === 'string' ? overrides.description : '',
  image: typeof overrides.image === 'string' ? overrides.image : '',
  imageAlt: typeof overrides.imageAlt === 'string' ? overrides.imageAlt : '',
  imageFocusX: toFocusPercent(overrides.imageFocusX, 50),
  imageFocusY: toFocusPercent(overrides.imageFocusY, 50),
  imageFocusProfiles: normalizeImageFocusProfiles(overrides.imageFocusProfiles),
});

export const createProgramOverviewLogo = (
  overrides: Partial<ProgramOverviewLogo> = {},
): ProgramOverviewLogo => ({
  id: overrides.id || `po-logo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  image: typeof overrides.image === 'string' ? overrides.image : '',
  imageAlt: typeof overrides.imageAlt === 'string' ? overrides.imageAlt : '',
});

export const DEFAULT_PROGRAM_OVERVIEW: ProgramOverviewData = {
  backgroundVariant: 'default',
  title: 'Sobre el MBA',
  showTitleRule: true,
  intro:
    'Las clases son online y síncronas: te conectas en vivo con tus docentes y tu promoción, después del trabajo.',
  showTable: true,
  rows: [
    createProgramOverviewRow({ id: 'po-r-1', label: 'Entre semana', value: 'Lunes, miércoles y viernes, de 7:00 a 10:15 pm' }),
    createProgramOverviewRow({ id: 'po-r-2', label: 'Sábados', value: 'Un sábado al mes, de 2:00 a 8:45 pm' }),
    createProgramOverviewRow({ id: 'po-r-3', label: 'Periodos presenciales', value: 'Intensivos, según el cronograma del programa' }),
    createProgramOverviewRow({ id: 'po-r-4', label: 'Al terminar', value: 'Grado de MBA y diploma de especialidad' }),
  ],
  showActions: true,
  primaryCtaLabel: 'Postular al MBA',
  primaryCtaUrl: '',
  primaryCtaTarget: '',
  secondaryCtaLabel: 'Descargar brochure',
  secondaryCtaUrl: '',
  secondaryCtaTarget: '',
  showBenefitsDivider: true,
  benefitsTitle: 'Beneficios de la modalidad',
  mosaicCells: [
    createProgramOverviewMosaicCell({ id: 'po-c-1', type: 'image' }),
    createProgramOverviewMosaicCell({
      id: 'po-c-2',
      type: 'card',
      bgColorToken: '--ds-color-surface-primary',
      icon: 'monitor',
      title: 'Estudia desde cualquier lugar',
      description: 'Clases online y en vivo: la misma formación, estés donde estés.',
    }),
    createProgramOverviewMosaicCell({
      id: 'po-c-3',
      type: 'card',
      bgColorToken: '--ds-color-background-default',
      icon: 'graduation-cap',
      title: 'Avanza más rápido',
      description: '14 meses lectivos para obtener tu MBA sin descuidar tu desarrollo profesional.',
    }),
    createProgramOverviewMosaicCell({
      id: 'po-c-4',
      type: 'card',
      bgColorToken: '--ds-color-gsb-mba-primary',
      icon: 'briefcase',
      title: 'Compatible con tu trabajo',
      description: 'Tres noches por semana y un sábado al mes, para equilibrar trabajo y estudios.',
    }),
    createProgramOverviewMosaicCell({ id: 'po-c-5', type: 'image' }),
    createProgramOverviewMosaicCell({
      id: 'po-c-6',
      type: 'card',
      bgColorToken: '--ds-color-gsb-ee',
      icon: 'globe',
      title: 'Con experiencia internacional',
      description: 'Más de 90 oportunidades internacionales para ampliar tu visión global.',
    }),
  ],
  mosaicFootnote: '',
  showRecognitionsDivider: true,
  recognitionsTitle: 'Reconocido por QS en 2026',
  showRecognitionsRule: true,
  recognitions: [
    createProgramOverviewLogo({ id: 'po-l-1', imageAlt: 'QS Executive MBA Rankings 2026' }),
    createProgramOverviewLogo({ id: 'po-l-2', imageAlt: 'QS Global MBA Rankings 2027' }),
    createProgramOverviewLogo({ id: 'po-l-3', imageAlt: 'CCL Preferencia del Sector Empresarial 2025' }),
  ],
};

export const normalizeProgramOverviewData = (
  raw?: Partial<ProgramOverviewData> | null,
): ProgramOverviewData => {
  const source = raw ?? {};
  const rows = Array.isArray(source.rows) ? source.rows : DEFAULT_PROGRAM_OVERVIEW.rows;
  const mosaicCells = Array.isArray(source.mosaicCells)
    ? source.mosaicCells
    : DEFAULT_PROGRAM_OVERVIEW.mosaicCells;
  const recognitions = Array.isArray(source.recognitions)
    ? source.recognitions
    : DEFAULT_PROGRAM_OVERVIEW.recognitions;

  return {
    backgroundVariant: source.backgroundVariant === 'light' ? 'light' : 'default',
    title: typeof source.title === 'string' ? source.title : DEFAULT_PROGRAM_OVERVIEW.title,
    showTitleRule: source.showTitleRule !== false,
    intro: typeof source.intro === 'string' ? source.intro : DEFAULT_PROGRAM_OVERVIEW.intro,
    showTable: source.showTable !== false,
    rows: rows.map((row, idx) =>
      createProgramOverviewRow({ ...row, id: String(row?.id || `po-row-${idx + 1}`) }),
    ),
    showActions: source.showActions !== false,
    primaryCtaLabel:
      typeof source.primaryCtaLabel === 'string'
        ? source.primaryCtaLabel
        : DEFAULT_PROGRAM_OVERVIEW.primaryCtaLabel,
    primaryCtaUrl: typeof source.primaryCtaUrl === 'string' ? source.primaryCtaUrl : '',
    primaryCtaTarget: typeof source.primaryCtaTarget === 'string' ? source.primaryCtaTarget : '',
    secondaryCtaLabel:
      typeof source.secondaryCtaLabel === 'string'
        ? source.secondaryCtaLabel
        : DEFAULT_PROGRAM_OVERVIEW.secondaryCtaLabel,
    secondaryCtaUrl: typeof source.secondaryCtaUrl === 'string' ? source.secondaryCtaUrl : '',
    secondaryCtaTarget: typeof source.secondaryCtaTarget === 'string' ? source.secondaryCtaTarget : '',
    showBenefitsDivider: source.showBenefitsDivider !== false,
    benefitsTitle:
      typeof source.benefitsTitle === 'string'
        ? source.benefitsTitle
        : DEFAULT_PROGRAM_OVERVIEW.benefitsTitle,
    mosaicCells: mosaicCells.map((cell, idx) =>
      createProgramOverviewMosaicCell({ ...cell, id: String(cell?.id || `po-cell-${idx + 1}`) }),
    ),
    mosaicFootnote: typeof source.mosaicFootnote === 'string' ? source.mosaicFootnote : '',
    showRecognitionsDivider: source.showRecognitionsDivider !== false,
    recognitionsTitle:
      typeof source.recognitionsTitle === 'string'
        ? source.recognitionsTitle
        : DEFAULT_PROGRAM_OVERVIEW.recognitionsTitle,
    showRecognitionsRule: source.showRecognitionsRule !== false,
    recognitions: recognitions.map((logo, idx) =>
      createProgramOverviewLogo({ ...logo, id: String(logo?.id || `po-logo-${idx + 1}`) }),
    ),
  };
};
