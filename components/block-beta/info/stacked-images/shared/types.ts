export interface StackedImageItem {
  id: string;
  image: string;
  imageAlt: string;
}

export interface StackedImagesSectionData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: StackedImageItem[];
}

export const createStackedImageItem = (index = 0): StackedImageItem => ({
  id: `stacked-img-${Date.now()}-${index}`,
  image: '',
  imageAlt: `Imagen ${index + 1}`,
});

export const DEFAULT_STACKED_IMAGES_SECTION: StackedImagesSectionData = {
  eyebrow: '',
  title: 'Principales convenios',
  subtitle: '',
  items: [
    { id: 'stacked-img-1', image: '', imageAlt: 'Principales convenios - América' },
    { id: 'stacked-img-2', image: '', imageAlt: 'Principales convenios - Europa, Asia y Oceanía' },
  ],
};

export const normalizeStackedImagesSectionData = (
  raw?: Partial<StackedImagesSectionData> | null,
): StackedImagesSectionData => {
  const source = raw ?? {};
  const rawItems = Array.isArray(source.items)
    ? source.items
    : DEFAULT_STACKED_IMAGES_SECTION.items;

  return {
    eyebrow:
      typeof source.eyebrow === 'string'
        ? source.eyebrow
        : DEFAULT_STACKED_IMAGES_SECTION.eyebrow,
    title:
      typeof source.title === 'string'
        ? source.title
        : DEFAULT_STACKED_IMAGES_SECTION.title,
    subtitle:
      typeof source.subtitle === 'string'
        ? source.subtitle
        : DEFAULT_STACKED_IMAGES_SECTION.subtitle,
    items: rawItems.map((item, index) => ({
      id: String(item?.id || `stacked-img-${index + 1}`),
      image: typeof item?.image === 'string' ? item.image : '',
      imageAlt: typeof item?.imageAlt === 'string' ? item.imageAlt : '',
    })),
  };
};
