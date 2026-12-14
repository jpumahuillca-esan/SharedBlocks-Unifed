import { normalizeLinkTarget, type LinkTarget } from '../../../../../helpers/linkTarget';

export interface PartnerCardItem {
  id: string;
  image: string;
  imageAlt: string;
  url: string;
  target: LinkTarget | '';
}

export interface PartnerCardsGridData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: PartnerCardItem[];
}

export const createPartnerCardItem = (index = 0): PartnerCardItem => ({
  id: `partner-card-${Date.now()}-${index}`,
  image: '',
  imageAlt: `Partner ${index + 1}`,
  url: '',
  target: '',
});

export const DEFAULT_PARTNER_CARDS_GRID: PartnerCardsGridData = {
  eyebrow: '',
  title: 'Partners Internacionales',
  subtitle: '',
  items: [
    { id: 'pcg-1', image: '', imageAlt: 'Universidad de los Andes', url: '', target: '' },
    { id: 'pcg-2', image: '', imageAlt: 'FIA Business School', url: '', target: '' },
    { id: 'pcg-3', image: '', imageAlt: 'Advantere School of Management', url: '', target: '' },
    { id: 'pcg-4', image: '', imageAlt: 'La Salle Universitat Ramon Llull', url: '', target: '' },
    { id: 'pcg-5', image: '', imageAlt: 'Universidad EAFIT', url: '', target: '' },
  ],
};

export const normalizePartnerCardsGridData = (
  raw?: Partial<PartnerCardsGridData> | null,
): PartnerCardsGridData => {
  const source = raw ?? {};
  const rawItems = Array.isArray(source.items)
    ? source.items
    : DEFAULT_PARTNER_CARDS_GRID.items;

  return {
    eyebrow:
      typeof source.eyebrow === 'string'
        ? source.eyebrow
        : DEFAULT_PARTNER_CARDS_GRID.eyebrow,
    title:
      typeof source.title === 'string'
        ? source.title
        : DEFAULT_PARTNER_CARDS_GRID.title,
    subtitle:
      typeof source.subtitle === 'string'
        ? source.subtitle
        : DEFAULT_PARTNER_CARDS_GRID.subtitle,
    items: rawItems.map((item, index) => ({
      id: String(item?.id || `partner-card-${index + 1}`),
      image: typeof item?.image === 'string' ? item.image : '',
      imageAlt: typeof item?.imageAlt === 'string' ? item.imageAlt : '',
      url: typeof item?.url === 'string' ? item.url : '',
      target: normalizeLinkTarget(item?.target),
    })),
  };
};
