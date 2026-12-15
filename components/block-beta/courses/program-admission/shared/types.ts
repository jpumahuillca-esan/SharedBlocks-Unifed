import { normalizeLinkTarget, type LinkTarget } from '../../../../../helpers/linkTarget';
import { normalizeSurfaceOrBrandColorToken } from '../../../../editor-beta/EditorBrandColor/brandColors';

export type ProgramAdmissionCtaVariant = 'link' | 'primary' | 'secondary';
export type ProgramAdmissionCtaAlign = 'left' | 'center' | 'right';

export interface ProgramAdmissionRow {
  id: string;
  title: string;
  badge: string;
  body: string;
  note: string;
  linkLabel: string;
  linkUrl: string;
  linkTarget: LinkTarget | '';
}

export interface ProgramAdmissionData {
  backgroundToken: string;
  showTitleRule: boolean;
  showBottomBorder: boolean;
  eyebrow: string;
  title: string;
  description: string;
  items: ProgramAdmissionRow[];
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: LinkTarget | '';
  ctaVariant: ProgramAdmissionCtaVariant;
  ctaAlign: ProgramAdmissionCtaAlign;
  ctaIcon: string;
}

export const MAX_PROGRAM_ADMISSION_ROWS = 10;
export const DEFAULT_PROGRAM_ADMISSION_BG = '--ds-color-background-default';

export const createProgramAdmissionRow = (
  overrides: Partial<ProgramAdmissionRow> = {},
): ProgramAdmissionRow => ({
  id: overrides.id || `pa-row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  title: typeof overrides.title === 'string' ? overrides.title : 'Nuevo requisito',
  badge: typeof overrides.badge === 'string' ? overrides.badge : '',
  body:
    typeof overrides.body === 'string'
      ? overrides.body
      : '<p>Describe el requisito, documentación o paso correspondiente.</p>',
  note: typeof overrides.note === 'string' ? overrides.note : '',
  linkLabel: typeof overrides.linkLabel === 'string' ? overrides.linkLabel : '',
  linkUrl: typeof overrides.linkUrl === 'string' ? overrides.linkUrl : '',
  linkTarget: normalizeLinkTarget(overrides.linkTarget),
});

export const DEFAULT_PROGRAM_ADMISSION: ProgramAdmissionData = {
  backgroundToken: DEFAULT_PROGRAM_ADMISSION_BG,
  showTitleRule: true,
  showBottomBorder: true,
  eyebrow: '',
  title: 'Admisión',
  description: '',
  items: [
    createProgramAdmissionRow({
      id: 'pa-row-1',
      title: 'Requisitos',
      badge: '',
      body: '<p>Grado de bachiller y contar con experiencia en el área y/o Ser ejecutivo con experiencia en puestos de probada responsabilidad.</p>',
      note: '',
    }),
    createProgramAdmissionRow({
      id: 'pa-row-2',
      title: 'Proceso de admisión',
      badge: '',
      body: '<p>Podrás asistir hasta 2 visitas empresariales locales para conocer modelos de negocio innovadores, estrategias corporativas y mejores prácticas del mercado.</p>',
      note: 'Notas\n(1) Las fechas programadas pueden ser sujetas a cambio, con la anticipación necesaria.\n(2) Para la apertura del Programa se debe superar un número mínimo de 20 estudiantes matriculados.',
    }),
  ],
  ctaLabel: '',
  ctaUrl: '',
  ctaTarget: '',
  ctaVariant: 'link',
  ctaAlign: 'left',
  ctaIcon: 'arrow-right',
};

const normalizeRow = (raw: any, index: number): ProgramAdmissionRow => ({
  id: String(raw?.id || `pa-row-${index + 1}`),
  title: typeof raw?.title === 'string' ? raw.title : '',
  badge: typeof raw?.badge === 'string' ? raw.badge : '',
  body: typeof raw?.body === 'string' ? raw.body : '',
  note: typeof raw?.note === 'string' ? raw.note : '',
  linkLabel: typeof raw?.linkLabel === 'string' ? raw.linkLabel : '',
  linkUrl: typeof raw?.linkUrl === 'string' ? raw.linkUrl : '',
  linkTarget: normalizeLinkTarget(raw?.linkTarget),
});

export const normalizeProgramAdmissionData = (
  raw?: Partial<ProgramAdmissionData> | null,
): ProgramAdmissionData => {
  const source = raw ?? {};
  const items = Array.isArray(source.items)
    ? source.items.slice(0, MAX_PROGRAM_ADMISSION_ROWS).map(normalizeRow)
    : DEFAULT_PROGRAM_ADMISSION.items.map((item, idx) => normalizeRow(item, idx));

  const ctaVariant: ProgramAdmissionCtaVariant =
    source.ctaVariant === 'primary' || source.ctaVariant === 'secondary'
      ? source.ctaVariant
      : 'link';
  const ctaAlign: ProgramAdmissionCtaAlign =
    source.ctaAlign === 'center' || source.ctaAlign === 'right'
      ? source.ctaAlign
      : 'left';

  return {
    backgroundToken: normalizeSurfaceOrBrandColorToken(
      source.backgroundToken,
      DEFAULT_PROGRAM_ADMISSION_BG,
    ),
    showTitleRule: source.showTitleRule !== false,
    showBottomBorder: source.showBottomBorder !== false,
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : '',
    title:
      typeof source.title === 'string'
        ? source.title
        : DEFAULT_PROGRAM_ADMISSION.title,
    description: typeof source.description === 'string' ? source.description : '',
    items,
    ctaLabel: typeof source.ctaLabel === 'string' ? source.ctaLabel : '',
    ctaUrl: typeof source.ctaUrl === 'string' ? source.ctaUrl : '',
    ctaTarget: normalizeLinkTarget(source.ctaTarget),
    ctaVariant,
    ctaAlign,
    ctaIcon: typeof source.ctaIcon === 'string' ? source.ctaIcon : 'arrow-right',
  };
};
