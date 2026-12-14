import { sanitizeRichHtml } from '../../../../../helpers/sanitizeRichHtml';

export type ProgramDiplomasBackgroundVariant = 'dark' | 'default' | 'light';

export interface ProgramDiplomaItem {
  id: string;
  title: string;
  description: string;
}

export interface ProgramDiplomasData {
  backgroundVariant: ProgramDiplomasBackgroundVariant;
  showTitleRule: boolean;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ProgramDiplomaItem[];
  footnote: string;
}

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

export const createProgramDiplomaItem = (
  overrides: Partial<ProgramDiplomaItem> = {},
): ProgramDiplomaItem => ({
  id: overrides.id || `pd-item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  title: normalizePlainText(overrides.title, 'Certificado del módulo'),
  description: normalizePlainText(overrides.description, 'ESAN Graduate School of Business'),
});

export const DEFAULT_PROGRAM_DIPLOMAS: ProgramDiplomasData = {
  backgroundVariant: 'dark',
  showTitleRule: true,
  eyebrow: '',
  title: 'Diplomas: 4 certificaciones',
  subtitle:
    'Un diploma y tres certificados: uno por cada módulo aprobado y uno por el stage.',
  items: [
    createProgramDiplomaItem({
      id: 'pd-1',
      title: 'Diploma en PADE Internacional',
      description: 'Universidad ESAN y ESAN Graduate School of Business',
    }),
    createProgramDiplomaItem({
      id: 'pd-2',
      title: 'Certificado del stage internacional',
      description: 'La universidad aliada que recibe a tu programa',
    }),
    createProgramDiplomaItem({
      id: 'pd-3',
      title: 'Certificado del primer módulo',
      description: 'ESAN Graduate School of Business',
    }),
    createProgramDiplomaItem({
      id: 'pd-4',
      title: 'Certificado del segundo módulo',
      description: 'ESAN Graduate School of Business',
    }),
  ],
  footnote:
    '<p>Nota: La Universidad ESAN da un paso más en su camino a consolidarse como una institución educativa ecoamigable. En el marco de su campaña Camino al Cero Papel, a partir del 2020 se emitirán diplomas y certificados digitales con valor legal. Esta medida permitirá que todos los estudiantes reciban los documentos de manera oportuna y accedan a ellos desde cualquier dispositivo y desde cualquier parte del mundo. Esta modalidad será aplicada en todos los programas que brinde la Universidad ESAN. Los documentos serán enviados al correo electrónico del participante, una vez concluidos los cursos. Asimismo, las firmas consignadas en los documentos serán emitidas en formato digital, al amparo de lo dispuesto en el artículo 141-A del Código Civil.</p>',
};

export const normalizeProgramDiplomasData = (
  raw?: Partial<ProgramDiplomasData> | null,
): ProgramDiplomasData => {
  const source = raw && typeof raw === 'object' ? raw : {};

  const backgroundVariant: ProgramDiplomasBackgroundVariant =
    source.backgroundVariant === 'default' || source.backgroundVariant === 'light'
      ? source.backgroundVariant
      : 'dark';

  const rawItems = Array.isArray(source.items)
    ? source.items
    : DEFAULT_PROGRAM_DIPLOMAS.items;

  const items = rawItems.map((item, idx) =>
    createProgramDiplomaItem({
      id: item?.id || `pd-${idx + 1}`,
      title: typeof item?.title === 'string' ? item.title : '',
      description: typeof item?.description === 'string' ? item.description : '',
    }),
  );

  return {
    backgroundVariant,
    showTitleRule: source.showTitleRule !== false,
    eyebrow: normalizePlainText(source.eyebrow, DEFAULT_PROGRAM_DIPLOMAS.eyebrow),
    title: normalizePlainText(source.title, DEFAULT_PROGRAM_DIPLOMAS.title),
    subtitle:
      typeof source.subtitle === 'string'
        ? source.subtitle.trim()
        : DEFAULT_PROGRAM_DIPLOMAS.subtitle,
    items,
    footnote: sanitizeFootnoteHtml(source.footnote, DEFAULT_PROGRAM_DIPLOMAS.footnote),
  };
};
