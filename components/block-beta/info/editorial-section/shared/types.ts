import { normalizeImageFocusProfiles, type ImageFocusProfiles } from '../../../../../helpers/imageFocus';

export interface EditorialSectionData {
  eyebrow: string;
  title: string;
  subtitle: string;
  showImage: boolean;
  image: string;
  imageAlt: string;
  imageFocusProfiles: ImageFocusProfiles;
  body: string;
}

export const DEFAULT_EDITORIAL_SECTION: EditorialSectionData = {
  eyebrow: '',
  title: 'Flexibilidad',
  subtitle: 'Con opciones para diseñar tu propio camino',
  showImage: true,
  image: '',
  imageAlt: '',
  imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
  body: '<p>Nuestros <strong>más de 12000 graduados</strong> de Maestrías nos han enseñado que cada historia de éxito es realmente única. Por eso, el MBA ESAN te ofrece <strong>la mayor combinación de opciones</strong> para que vivas tu propio camino de transformación y crecimiento. Solo tú sabes hasta dónde quieres llegar. Nuestra labor es ayudarte a conseguirlo.</p>',
};

export const normalizeEditorialSectionData = (
  raw?: Partial<EditorialSectionData> | null,
): EditorialSectionData => {
  const source = raw ?? {};
  return {
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_EDITORIAL_SECTION.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_EDITORIAL_SECTION.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_EDITORIAL_SECTION.subtitle,
    showImage: source.showImage !== false,
    image: typeof source.image === 'string' ? source.image : '',
    imageAlt: typeof source.imageAlt === 'string' ? source.imageAlt : '',
    imageFocusProfiles: normalizeImageFocusProfiles(source.imageFocusProfiles, 50, 50),
    body: typeof source.body === 'string' ? source.body : DEFAULT_EDITORIAL_SECTION.body,
  };
};
