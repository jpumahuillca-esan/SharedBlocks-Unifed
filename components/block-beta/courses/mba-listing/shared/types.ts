import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';

export interface MbaListingCard {
  id: string;
  image: string;
  imageAlt: string;
  imageFocusX: number;
  imageFocusY: number;
  imageFocusProfiles: ImageFocusProfiles;
  modality: string;
  title: string;
  startDate: string;
  duration: string;
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: string;
}

export interface MbaListingTab {
  id: string;
  label: string;
  cards: MbaListingCard[];
}

export interface MbaListingData {
  eyebrow: string;
  title: string;
  subtitle: string;
  defaultTabIndex: number;
  tabs: MbaListingTab[];
}

export const createMbaListingCard = (
  overrides: Partial<MbaListingCard> = {},
): MbaListingCard => ({
  id: overrides.id || `mba-card-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  image: typeof overrides.image === 'string' ? overrides.image : '',
  imageAlt: typeof overrides.imageAlt === 'string' ? overrides.imageAlt : '',
  imageFocusX: Number.isFinite(Number(overrides.imageFocusX)) ? Number(overrides.imageFocusX) : 50,
  imageFocusY: Number.isFinite(Number(overrides.imageFocusY)) ? Number(overrides.imageFocusY) : 50,
  imageFocusProfiles: normalizeImageFocusProfiles(overrides.imageFocusProfiles),
  modality: typeof overrides.modality === 'string' ? overrides.modality : 'Presencial',
  title: typeof overrides.title === 'string' ? overrides.title : 'Nuevo MBA',
  startDate: typeof overrides.startDate === 'string' ? overrides.startDate : 'Inicio: Por definir',
  duration: typeof overrides.duration === 'string' ? overrides.duration : 'Duración: 24 meses',
  ctaLabel: typeof overrides.ctaLabel === 'string' ? overrides.ctaLabel : 'Ver el programa',
  ctaUrl: typeof overrides.ctaUrl === 'string' ? overrides.ctaUrl : '',
  ctaTarget: typeof overrides.ctaTarget === 'string' ? overrides.ctaTarget : '',
});

export const createMbaListingTab = (
  overrides: Partial<MbaListingTab> = {},
): MbaListingTab => ({
  id: overrides.id || `mba-tab-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  label: typeof overrides.label === 'string' ? overrides.label : 'Nueva modalidad',
  cards: Array.isArray(overrides.cards)
    ? overrides.cards.map((card) => createMbaListingCard(card))
    : [createMbaListingCard()],
});

export const DEFAULT_MBA_LISTING: MbaListingData = {
  eyebrow: 'Elige tu MBA',
  title: 'Nos adaptamos a tu ritmo y tu ciudad',
  subtitle: 'Elige cómo deseas estudiar. Todos nuestros programas otorgan el mismo grado de MBA.',
  defaultTabIndex: 2,
  tabs: [
    {
      id: 'mba-tab-lima',
      label: 'Presencial Lima',
      cards: [
        createMbaListingCard({
          id: 'mba-lima-1',
          modality: 'Presencial',
          title: 'MBA Tiempo Completo',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 18 meses',
        }),
        createMbaListingCard({
          id: 'mba-lima-2',
          modality: 'Presencial',
          title: 'MBA Tiempo Parcial',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 24 meses',
        }),
      ],
    },
    {
      id: 'mba-tab-distancia',
      label: 'A distancia',
      cards: [
        createMbaListingCard({
          id: 'mba-dist-1',
          modality: 'Online en vivo',
          title: 'MBA Global Online',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 24 meses',
        }),
      ],
    },
    {
      id: 'mba-tab-regiones',
      label: 'Regiones',
      cards: [
        createMbaListingCard({
          id: 'mba-reg-arequipa',
          modality: 'Semipresencial',
          title: 'MBA Arequipa',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 24 meses',
        }),
        createMbaListingCard({
          id: 'mba-reg-ica',
          modality: 'Presencial',
          title: 'MBA Ica',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 24 meses',
        }),
        createMbaListingCard({
          id: 'mba-reg-trujillo',
          modality: 'Presencial',
          title: 'MBA Trujillo',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 24 meses',
        }),
        createMbaListingCard({
          id: 'mba-reg-piura',
          modality: 'Presencial',
          title: 'MBA Piura',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 24 meses',
        }),
        createMbaListingCard({
          id: 'mba-reg-huancayo',
          modality: 'Presencial',
          title: 'MBA Huancayo',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 24 meses',
        }),
      ],
    },
    {
      id: 'mba-tab-internacional',
      label: 'Internacional',
      cards: [
        createMbaListingCard({
          id: 'mba-intl-1',
          modality: 'Doble Grado',
          title: 'International MBA',
          startDate: 'Inicio: 29 de Setiembre',
          duration: 'Duración: 24 meses',
        }),
      ],
    },
  ],
};

export const normalizeMbaListingData = (
  raw?: Partial<MbaListingData> | null,
): MbaListingData => {
  const source = raw ?? {};
  const tabs = Array.isArray(source.tabs) ? source.tabs : DEFAULT_MBA_LISTING.tabs;
  const maxIndex = Math.max(0, tabs.length - 1);
  const rawIndex = Number(source.defaultTabIndex);
  const defaultTabIndex = Number.isFinite(rawIndex)
    ? Math.min(maxIndex, Math.max(0, Math.trunc(rawIndex)))
    : Math.min(maxIndex, DEFAULT_MBA_LISTING.defaultTabIndex);

  return {
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_MBA_LISTING.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_MBA_LISTING.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_MBA_LISTING.subtitle,
    defaultTabIndex,
    tabs: tabs.map((tab, tabIndex) => ({
      id: String(tab?.id || `mba-tab-${tabIndex + 1}`),
      label: typeof tab?.label === 'string' ? tab.label : `Pestaña ${tabIndex + 1}`,
      cards: (Array.isArray(tab?.cards) ? tab.cards : []).map((card, cardIndex) =>
        createMbaListingCard({
          ...card,
          id: String(card?.id || `mba-card-${tabIndex}-${cardIndex}`),
        }),
      ),
    })),
  };
};
