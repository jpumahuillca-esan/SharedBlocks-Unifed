import { normalizeImageFocusProfiles, type ImageFocusProfiles } from '../../../../../helpers/imageFocus';

export interface InstitutionItem {
  id: string;
  name: string;
  country: string;
  image: string;
  imageAlt: string;
  imageFocusProfiles: ImageFocusProfiles;
}

export interface InstitutionsGridData {
  eyebrow: string;
  title: string;
  description: string;
  items: InstitutionItem[];
}

export const createInstitutionItem = (index = 0): InstitutionItem => ({
  id: `institution-${Date.now()}-${index}`,
  name: `Institución ${index + 1}`,
  country: 'País',
  image: '',
  imageAlt: '',
  imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
});

export const DEFAULT_INSTITUTIONS_GRID: InstitutionsGridData = {
  eyebrow: '',
  title: 'Instituciones',
  description:
    'Más de 70 opciones instituciones reconocidas en América, Europa, Asia y Oceanía para concretar intercambios cortos o largos.',
  items: [
    {
      id: 'inst-1',
      name: 'Bologna Business School',
      country: 'Italia',
      image: '',
      imageAlt: 'Bologna Business School',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'inst-2',
      name: 'Keio Business School',
      country: 'Japón',
      image: '',
      imageAlt: 'Keio Business School',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'inst-3',
      name: 'COPPEAD Graduate School of Business',
      country: 'Brasil',
      image: '',
      imageAlt: 'COPPEAD Graduate School of Business',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'inst-4',
      name: 'Cranfield School of Management',
      country: 'Reino Unido',
      image: '',
      imageAlt: 'Cranfield School of Management',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'inst-5',
      name: 'The Lucas Graduate School of Business',
      country: 'USA',
      image: '',
      imageAlt: 'The Lucas Graduate School of Business',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'inst-6',
      name: 'Chapman Graduate School of Business',
      country: 'USA',
      image: '',
      imageAlt: 'Chapman Graduate School of Business',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'inst-7',
      name: 'University of Stellenbosch Business School',
      country: 'Sudáfrica',
      image: '',
      imageAlt: 'University of Stellenbosch Business School',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'inst-8',
      name: 'Kozminski University',
      country: 'Polonia',
      image: '',
      imageAlt: 'Kozminski University',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
    {
      id: 'inst-9',
      name: 'Munich Business School',
      country: 'Alemania',
      image: '',
      imageAlt: 'Munich Business School',
      imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
    },
  ],
};

export const normalizeInstitutionsGridData = (
  raw?: Partial<InstitutionsGridData> | null,
): InstitutionsGridData => {
  const source = raw ?? {};
  const rawItems = Array.isArray(source.items) ? source.items : DEFAULT_INSTITUTIONS_GRID.items;

  return {
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_INSTITUTIONS_GRID.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_INSTITUTIONS_GRID.title,
    description:
      typeof source.description === 'string'
        ? source.description
        : DEFAULT_INSTITUTIONS_GRID.description,
    items: rawItems.map((item, index) => ({
      id: String(item?.id || `institution-${index + 1}`),
      name: typeof item?.name === 'string' ? item.name : '',
      country: typeof item?.country === 'string' ? item.country : '',
      image: typeof item?.image === 'string' ? item.image : '',
      imageAlt: typeof item?.imageAlt === 'string' ? item.imageAlt : '',
      imageFocusProfiles: normalizeImageFocusProfiles(item?.imageFocusProfiles, 50, 50),
    })),
  };
};
