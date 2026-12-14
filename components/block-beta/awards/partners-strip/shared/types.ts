import { normalizeLinkTarget, type LinkTarget } from '../../../../../helpers/linkTarget';

export interface PartnerLogoItem {
  id: string;
  image: string;
  imageAlt: string;
  url: string;
  target: LinkTarget | '';
}

export interface PartnersStripData {
  title: string;
  logos: PartnerLogoItem[];
}

export const createPartnerLogoItem = (index = 0): PartnerLogoItem => ({
  id: `partner-logo-${Date.now()}-${index}`,
  image: '',
  imageAlt: `Membresía ${index + 1}`,
  url: '',
  target: '',
});

export const DEFAULT_PARTNERS_STRIP: PartnersStripData = {
  title: 'Membresías',
  logos: [
    { id: 'partner-1', image: '', imageAlt: 'EFMD Global', url: '', target: '' },
    { id: 'partner-2', image: '', imageAlt: 'NIBES', url: '', target: '' },
    { id: 'partner-3', image: '', imageAlt: 'CLADEA', url: '', target: '' },
    { id: 'partner-4', image: '', imageAlt: 'PIM', url: '', target: '' },
    { id: 'partner-5', image: '', imageAlt: 'PRME', url: '', target: '' },
    { id: 'partner-6', image: '', imageAlt: 'UNICON', url: '', target: '' },
  ],
};

export const normalizePartnersStripData = (
  raw?: Partial<PartnersStripData> | null,
): PartnersStripData => {
  const source = raw ?? {};
  const rawLogos = Array.isArray(source.logos) ? source.logos : DEFAULT_PARTNERS_STRIP.logos;

  return {
    title: typeof source.title === 'string' ? source.title : DEFAULT_PARTNERS_STRIP.title,
    logos: rawLogos.map((logo, index) => ({
      id: String(logo?.id || `partner-logo-${index + 1}`),
      image: typeof logo?.image === 'string' ? logo.image : '',
      imageAlt: typeof logo?.imageAlt === 'string' ? logo.imageAlt : '',
      url: typeof logo?.url === 'string' ? logo.url : '',
      target: normalizeLinkTarget(logo?.target),
    })),
  };
};
