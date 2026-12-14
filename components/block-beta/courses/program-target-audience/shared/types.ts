import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';
import { sanitizeRichHtml } from '../../../../../helpers/sanitizeRichHtml';

export type ProgramTargetBackgroundVariant = 'default' | 'light';

export interface ProgramTargetRow {
  id: string;
  label: string;
  value: string;
  linkLabel: string;
  linkUrl: string;
  linkTarget: string;
  showLinkIcon: boolean;
}

export interface ProgramTargetAudienceData {
  backgroundVariant: ProgramTargetBackgroundVariant;
  showTitleRule: boolean;
  eyebrow: string;
  title: string;
  cardText: string;
  cardNote: string;
  showCardMedia: boolean;
  cardImage: string;
  cardImageAlt: string;
  cardImageFocusX: number;
  cardImageFocusY: number;
  cardImageFocusProfiles: ImageFocusProfiles;
  tableTitle: string;
  rows: ProgramTargetRow[];
}

const toFocusPercent = (value: unknown, fallback = 50): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : fallback;
};

const normalizePlainText = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value.trim() : fallback;

const sanitizeCardHtml = (value: unknown, fallback = ''): string => {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return '';
  const safe = trimmed.includes('<') ? sanitizeRichHtml(trimmed) : `<p>${trimmed}</p>`;
  const plain = safe.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, '').trim();
  return plain ? safe : '';
};

export const createProgramTargetRow = (
  overrides: Partial<ProgramTargetRow> = {},
): ProgramTargetRow => ({
  id: overrides.id || `pt-row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  label: normalizePlainText(overrides.label, 'Etiqueta'),
  value: normalizePlainText(overrides.value, 'Detalle'),
  linkLabel: normalizePlainText(overrides.linkLabel, ''),
  linkUrl: normalizePlainText(overrides.linkUrl, ''),
  linkTarget: normalizePlainText(overrides.linkTarget, ''),
  showLinkIcon: Boolean(overrides.showLinkIcon),
});

export const DEFAULT_PROGRAM_TARGET_AUDIENCE: ProgramTargetAudienceData = {
  backgroundVariant: 'default',
  showTitleRule: true,
  eyebrow: '',
  title: 'Dirigido a',
  cardText:
    '<p>Ejecutivos, gerentes, consultores y profesionales que necesiten capacitación en herramientas digitales para optimizar operaciones con Data Analytics. Líderes responsables de implementar BPM (Business Process Management) o fortalecer la gestión de ciberseguridad.</p>',
  cardNote: '(*) Programa sujeto a un proceso de Admisión.',
  showCardMedia: true,
  cardImage: '',
  cardImageAlt: 'Participantes del programa ejecutivo',
  cardImageFocusX: 50,
  cardImageFocusY: 50,
  cardImageFocusProfiles: normalizeImageFocusProfiles(),
  tableTitle: 'Información del programa',
  rows: [
    createProgramTargetRow({
      id: 'pt-row-1',
      label: 'Inicio:',
      value: '30 de Marzo de 2027',
    }),
    createProgramTargetRow({
      id: 'pt-row-2',
      label: 'Horario',
      value: 'Martes y jueves de 07:00 p.m. a 10:30 p.m.',
    }),
    createProgramTargetRow({
      id: 'pt-row-3',
      label: 'Duración',
      value: '11 meses aproximadamente',
    }),
    createProgramTargetRow({
      id: 'pt-row-4',
      label: 'Inicia tu maestría',
      value: 'Convalida cursos con la Maestría en Data Analytics & Artificial Intelligence.',
    }),
    createProgramTargetRow({
      id: 'pt-row-5',
      label: 'Modalidad',
      value: 'Presencial con opción a llevarlo virtual hasta el final del programa',
      linkLabel: 'Ver requerimientos',
      linkUrl: '',
      linkTarget: '',
      showLinkIcon: false,
    }),
  ],
};

export const normalizeProgramTargetAudienceData = (
  raw?: Partial<ProgramTargetAudienceData> | null,
): ProgramTargetAudienceData => {
  const source = raw && typeof raw === 'object' ? raw : {};

  const backgroundVariant: ProgramTargetBackgroundVariant =
    source.backgroundVariant === 'light' ? 'light' : 'default';

  const cardFocusX = toFocusPercent(source.cardImageFocusX, 50);
  const cardFocusY = toFocusPercent(source.cardImageFocusY, 50);

  const rawRows = Array.isArray(source.rows)
    ? source.rows
    : DEFAULT_PROGRAM_TARGET_AUDIENCE.rows;

  const rows = rawRows.map((item, idx) =>
    createProgramTargetRow({
      id: item?.id || `pt-row-${idx + 1}`,
      label: typeof item?.label === 'string' ? item.label : '',
      value: typeof item?.value === 'string' ? item.value : '',
      linkLabel: typeof item?.linkLabel === 'string' ? item.linkLabel : '',
      linkUrl: typeof item?.linkUrl === 'string' ? item.linkUrl : '',
      linkTarget: typeof item?.linkTarget === 'string' ? item.linkTarget : '',
      showLinkIcon: Boolean(item?.showLinkIcon),
    }),
  );

  return {
    backgroundVariant,
    showTitleRule: source.showTitleRule !== false,
    eyebrow: normalizePlainText(source.eyebrow, DEFAULT_PROGRAM_TARGET_AUDIENCE.eyebrow),
    title: normalizePlainText(source.title, DEFAULT_PROGRAM_TARGET_AUDIENCE.title),
    cardText: sanitizeCardHtml(source.cardText, DEFAULT_PROGRAM_TARGET_AUDIENCE.cardText),
    cardNote:
      typeof source.cardNote === 'string'
        ? source.cardNote.trim()
        : DEFAULT_PROGRAM_TARGET_AUDIENCE.cardNote,
    showCardMedia: source.showCardMedia !== false,
    cardImage: normalizePlainText(source.cardImage, ''),
    cardImageAlt:
      typeof source.cardImageAlt === 'string'
        ? source.cardImageAlt
        : DEFAULT_PROGRAM_TARGET_AUDIENCE.cardImageAlt,
    cardImageFocusX: cardFocusX,
    cardImageFocusY: cardFocusY,
    cardImageFocusProfiles: normalizeImageFocusProfiles(
      source.cardImageFocusProfiles,
      cardFocusX,
      cardFocusY,
    ),
    tableTitle:
      typeof source.tableTitle === 'string'
        ? source.tableTitle.trim()
        : DEFAULT_PROGRAM_TARGET_AUDIENCE.tableTitle,
    rows,
  };
};
