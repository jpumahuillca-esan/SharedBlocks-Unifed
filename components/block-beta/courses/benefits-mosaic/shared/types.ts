import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';
import { sanitizeRichHtml } from '../../../../../helpers/sanitizeRichHtml';

export type BenefitsMosaicBackgroundVariant = 'default' | 'light';
export type BenefitsMosaicCellType = 'card' | 'image';
export type BenefitsMosaicCtaVariant = 'link' | 'secondary' | 'primary';
export type BenefitsMosaicCtaAlign = 'left' | 'center' | 'right';

export const MOSAIC_SURFACE_PRESETS = [
  { label: 'Rojo ESAN', token: '--ds-color-surface-primary' },
  { label: 'Blanco', token: '--ds-color-background-default' },
  { label: 'Oscuro (carbón)', token: '--ds-color-background-inverse' },
  { label: 'Celeste GSB', token: '--ds-color-gsb-ee' },
  { label: 'Azul MBA', token: '--ds-color-gsb-mba-primary' },
  { label: 'Gris claro', token: '--ds-color-background-light' },
] as const;

export interface BenefitsMosaicCell {
  id: string;
  type: BenefitsMosaicCellType;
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

export interface BenefitsMosaicData {
  backgroundVariant: BenefitsMosaicBackgroundVariant;
  showTitleRule: boolean;
  eyebrow: string;
  title: string;
  subtitle: string;
  cells: BenefitsMosaicCell[];
  footnote: string;
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: string;
  ctaVariant: BenefitsMosaicCtaVariant;
  ctaAlign: BenefitsMosaicCtaAlign;
  ctaIcon: string;
}

const toFocusPercent = (value: unknown, fallback = 50): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : fallback;
};

const normalizePlainText = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value.trim() : fallback;

const sanitizeFootnoteHtml = (value: unknown, fallback = ''): string => {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return '';
  const safe = trimmed.includes('<') ? sanitizeRichHtml(trimmed) : `<p>${trimmed}</p>`;
  const plain = safe.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, '').trim();
  return plain ? safe : '';
};

export const createBenefitsMosaicCell = (
  overrides: Partial<BenefitsMosaicCell> = {},
): BenefitsMosaicCell => ({
  id: overrides.id || `bm-cell-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  type: overrides.type === 'image' ? 'image' : 'card',
  bgColorToken:
    typeof overrides.bgColorToken === 'string' && overrides.bgColorToken.trim()
      ? overrides.bgColorToken.trim()
      : '--ds-color-surface-primary',
  icon: typeof overrides.icon === 'string' ? overrides.icon.trim() : 'award',
  title: typeof overrides.title === 'string' ? overrides.title : 'Nuevo beneficio',
  description: typeof overrides.description === 'string' ? overrides.description : '',
  image: typeof overrides.image === 'string' ? overrides.image : '',
  imageAlt: typeof overrides.imageAlt === 'string' ? overrides.imageAlt : '',
  imageFocusX: toFocusPercent(overrides.imageFocusX, 50),
  imageFocusY: toFocusPercent(overrides.imageFocusY, 50),
  imageFocusProfiles: normalizeImageFocusProfiles(overrides.imageFocusProfiles),
});

export const DEFAULT_BENEFITS_MOSAIC: BenefitsMosaicData = {
  backgroundVariant: 'default',
  showTitleRule: true,
  eyebrow: '',
  title: '¿Por qué seguir el PADE?',
  subtitle: '',
  cells: [
    createBenefitsMosaicCell({ id: 'bm-1', type: 'image' }),
    createBenefitsMosaicCell({
      id: 'bm-2',
      type: 'card',
      bgColorToken: '--ds-color-surface-primary',
      icon: 'graduation-cap',
      title: 'Inicia tu maestría',
      description:
        'Convalidación directa con una Maestría Especializada o MBA de ESAN según el PADE elegido*.',
    }),
    createBenefitsMosaicCell({
      id: 'bm-3',
      type: 'card',
      bgColorToken: '--ds-color-background-default',
      icon: 'globe',
      title: 'Stage Internacional',
      description:
        'Viaje internacional de 7 días a la universidad aliada para realizar una asignatura de la malla.',
    }),
    createBenefitsMosaicCell({
      id: 'bm-4',
      type: 'card',
      bgColorToken: '--ds-color-background-inverse',
      icon: 'award',
      title: '4 certificaciones',
      description:
        'Obtendrás hasta 4 certificaciones, emitidas por ESAN y otra por el partner internacional.',
    }),
    createBenefitsMosaicCell({ id: 'bm-5', type: 'image' }),
    createBenefitsMosaicCell({
      id: 'bm-6',
      type: 'card',
      bgColorToken: '--ds-color-gsb-ee',
      icon: 'briefcase',
      title: 'Enfoque en negocios',
      description:
        'Mallas diseñadas con un enfoque 360° en los negocios para desarrollar competencias de gestión.',
    }),
  ],
  footnote:
    '<p>(*)Para la convalidación de cursos, se tomarán en cuenta exclusivamente aquellos impartidos por Esan Graduate School of Business; además, se requerirá alcanzar una calificación mínima de 14 y que se dicten en la misma modalidad. Es fundamental tener en cuenta que el proceso de convalidación de cursos se realizará de acuerdo con las normas establecidas en el «REGLAMENTO DE CONVALIDACIÓN DE CURSOS DE LAS MAESTRÍAS DE LA UNIVERSIDAD ESAN» Cuentas con hasta 5 años después de culminar el PADE para hacer efectiva la convalidación. La inversión a la Maestría solo corresponde a los alumnos inscritos del PADE desde el 2025.</p>',
  ctaLabel: 'Conoce todas las ventajas',
  ctaUrl: '',
  ctaTarget: '',
  ctaVariant: 'link',
  ctaAlign: 'left',
  ctaIcon: 'arrow-right',
};

export const normalizeBenefitsMosaicData = (
  raw?: Partial<BenefitsMosaicData> | null,
): BenefitsMosaicData => {
  const source = raw && typeof raw === 'object' ? raw : {};

  const backgroundVariant: BenefitsMosaicBackgroundVariant =
    source.backgroundVariant === 'light' ? 'light' : 'default';

  const ctaVariant: BenefitsMosaicCtaVariant =
    source.ctaVariant === 'secondary' || source.ctaVariant === 'primary'
      ? source.ctaVariant
      : 'link';

  const ctaAlign: BenefitsMosaicCtaAlign =
    source.ctaAlign === 'center' || source.ctaAlign === 'right'
      ? source.ctaAlign
      : 'left';

  const rawCells = Array.isArray(source.cells)
    ? source.cells
    : DEFAULT_BENEFITS_MOSAIC.cells;

  return {
    backgroundVariant,
    showTitleRule: source.showTitleRule !== false,
    eyebrow: normalizePlainText(source.eyebrow, DEFAULT_BENEFITS_MOSAIC.eyebrow),
    title:
      typeof source.title === 'string'
        ? source.title.trim()
        : DEFAULT_BENEFITS_MOSAIC.title,
    subtitle:
      typeof source.subtitle === 'string'
        ? source.subtitle.trim()
        : DEFAULT_BENEFITS_MOSAIC.subtitle,
    cells: rawCells.map((cell, idx) =>
      createBenefitsMosaicCell({
        ...cell,
        id: String(cell?.id || `bm-cell-${idx + 1}`),
      }),
    ),
    footnote: sanitizeFootnoteHtml(source.footnote, DEFAULT_BENEFITS_MOSAIC.footnote),
    ctaLabel:
      typeof source.ctaLabel === 'string'
        ? source.ctaLabel.trim()
        : DEFAULT_BENEFITS_MOSAIC.ctaLabel,
    ctaUrl: normalizePlainText(source.ctaUrl, ''),
    ctaTarget: normalizePlainText(source.ctaTarget, ''),
    ctaVariant,
    ctaAlign,
    ctaIcon:
      typeof source.ctaIcon === 'string'
        ? source.ctaIcon.trim()
        : DEFAULT_BENEFITS_MOSAIC.ctaIcon,
  };
};
