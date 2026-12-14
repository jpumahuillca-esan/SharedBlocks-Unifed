import { sanitizeRichHtml } from '../../../../../helpers/sanitizeRichHtml';

export type ProgramInvestmentBackgroundVariant = 'default' | 'light';

export interface ProgramInvestmentData {
  backgroundVariant: ProgramInvestmentBackgroundVariant;
  showTitleRule: boolean;
  showDividers: boolean;
  eyebrow: string;
  title: string;
  financingTitle: string;
  financingContent: string;
  priceTitle: string;
  priceAmount: string;
  priceNote: string;
  admissionTitle: string;
  admissionContent: string;
  admissionLinkLabel: string;
  admissionLinkUrl: string;
  admissionLinkTarget: string;
  admissionShowLinkIcon: boolean;
  processTitle: string;
  processContent: string;
  discountsTitle: string;
  discountsContent: string;
  discountsNote: string;
}

const normalizePlainText = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value.trim() : fallback;

const sanitizeBlockHtml = (value: unknown, fallback = ''): string => {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return '';
  const safe = trimmed.includes('<') ? sanitizeRichHtml(trimmed) : `<p>${trimmed}</p>`;
  const plain = safe.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, '').trim();
  return plain ? safe : '';
};

export const DEFAULT_PROGRAM_INVESTMENT: ProgramInvestmentData = {
  backgroundVariant: 'default',
  showTitleRule: true,
  showDividers: true,
  eyebrow: '',
  title: 'Inversión y admisión',
  financingTitle: 'Financiamiento',
  financingContent:
    '<ul><li>Financiamiento directo con ESAN</li><li>Precios y condiciones del programa están sujetos a cambios</li></ul>',
  priceTitle: 'Valor del Programa',
  priceAmount: 'S/ 18,500',
  priceNote: '5 % de descuento por pago al contado',
  admissionTitle: 'Admisión',
  admissionContent:
    '<ul><li>Grado académico de bachiller y/o ser ejecutivo con experiencia en puestos de probada responsabilidad.</li></ul>',
  admissionLinkLabel: 'Conoce los requisitos',
  admissionLinkUrl: '',
  admissionLinkTarget: '',
  admissionShowLinkIcon: true,
  processTitle: 'Proceso de admisión:',
  processContent:
    '<ul><li>Envío de curriculum vitae a la asesora comercial</li><li>Evaluación de perfil académico y experiencia profesional</li><li>Entrevista personal (según solicitud del Comité de Admisión)</li></ul>',
  discountsTitle: 'Descuentos y convenios',
  discountsContent:
    '<ul><li>Beneficio exclusivo para ex alumnos ESAN</li><li>Convenios corporativos con Alicorp, BCP, Interbank y más.</li><li>Descuentos grupales para participantes de una misma empresa.</li></ul>',
  discountsNote: 'Para mayor información consulta con la asesora comercial.',
};

export const normalizeProgramInvestmentData = (
  raw?: Partial<ProgramInvestmentData> | null,
): ProgramInvestmentData => {
  const source = raw && typeof raw === 'object' ? raw : {};

  const backgroundVariant: ProgramInvestmentBackgroundVariant =
    source.backgroundVariant === 'light' ? 'light' : 'default';

  return {
    backgroundVariant,
    showTitleRule: source.showTitleRule !== false,
    showDividers: source.showDividers !== false,
    eyebrow: normalizePlainText(source.eyebrow, DEFAULT_PROGRAM_INVESTMENT.eyebrow),
    title: normalizePlainText(source.title, DEFAULT_PROGRAM_INVESTMENT.title),
    financingTitle:
      typeof source.financingTitle === 'string'
        ? source.financingTitle.trim()
        : DEFAULT_PROGRAM_INVESTMENT.financingTitle,
    financingContent: sanitizeBlockHtml(
      source.financingContent,
      DEFAULT_PROGRAM_INVESTMENT.financingContent,
    ),
    priceTitle:
      typeof source.priceTitle === 'string'
        ? source.priceTitle.trim()
        : DEFAULT_PROGRAM_INVESTMENT.priceTitle,
    priceAmount:
      typeof source.priceAmount === 'string'
        ? source.priceAmount.trim()
        : DEFAULT_PROGRAM_INVESTMENT.priceAmount,
    priceNote:
      typeof source.priceNote === 'string'
        ? source.priceNote.trim()
        : DEFAULT_PROGRAM_INVESTMENT.priceNote,
    admissionTitle:
      typeof source.admissionTitle === 'string'
        ? source.admissionTitle.trim()
        : DEFAULT_PROGRAM_INVESTMENT.admissionTitle,
    admissionContent: sanitizeBlockHtml(
      source.admissionContent,
      DEFAULT_PROGRAM_INVESTMENT.admissionContent,
    ),
    admissionLinkLabel:
      typeof source.admissionLinkLabel === 'string'
        ? source.admissionLinkLabel.trim()
        : DEFAULT_PROGRAM_INVESTMENT.admissionLinkLabel,
    admissionLinkUrl: normalizePlainText(source.admissionLinkUrl, ''),
    admissionLinkTarget: normalizePlainText(source.admissionLinkTarget, ''),
    admissionShowLinkIcon: source.admissionShowLinkIcon !== false,
    processTitle:
      typeof source.processTitle === 'string'
        ? source.processTitle.trim()
        : DEFAULT_PROGRAM_INVESTMENT.processTitle,
    processContent: sanitizeBlockHtml(
      source.processContent,
      DEFAULT_PROGRAM_INVESTMENT.processContent,
    ),
    discountsTitle:
      typeof source.discountsTitle === 'string'
        ? source.discountsTitle.trim()
        : DEFAULT_PROGRAM_INVESTMENT.discountsTitle,
    discountsContent: sanitizeBlockHtml(
      source.discountsContent,
      DEFAULT_PROGRAM_INVESTMENT.discountsContent,
    ),
    discountsNote:
      typeof source.discountsNote === 'string'
        ? source.discountsNote.trim()
        : DEFAULT_PROGRAM_INVESTMENT.discountsNote,
  };
};
