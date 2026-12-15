import { normalizeImageFocusProfiles, type ImageFocusProfiles } from '../../../../../helpers/imageFocus';
import { normalizeLinkTarget, type LinkTarget } from '../../../../../helpers/linkTarget';
import { normalizeSurfaceOrBrandColorToken } from '../../../../editor-beta/EditorBrandColor/brandColors';

export type EditorialTitleTone = 'default' | 'secondary';
export type EditorialOverlayBlendMode = 'multiply' | 'normal';
export type EditorialCtaVariant = 'link' | 'primary' | 'secondary';
export type EditorialCtaAlign = 'left' | 'center' | 'right';

export interface EditorialSectionData {
  backgroundToken: string;
  showBackgroundImage: boolean;
  backgroundImage: string;
  backgroundImageFocusProfiles: ImageFocusProfiles;
  overlayColorToken: string;
  overlayOpacity: number;
  overlayBlendMode: EditorialOverlayBlendMode;
  eyebrow: string;
  title: string;
  titleTone: EditorialTitleTone;
  showTitleRule: boolean;
  showBottomBorder: boolean;
  subtitle: string;
  showImage: boolean;
  image: string;
  imageAlt: string;
  imageFocusProfiles: ImageFocusProfiles;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: LinkTarget | '';
  ctaVariant: EditorialCtaVariant;
  ctaAlign: EditorialCtaAlign;
  ctaIcon: string;
}

export const DEFAULT_EDITORIAL_BG_TOKEN = '--ds-color-background-default';
export const DEFAULT_EDITORIAL_OVERLAY_TOKEN = '--ds-color-esan-corp';

const clampOpacity = (value: unknown, fallback = 80): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, Math.round(num))) : fallback;
};

export const DEFAULT_EDITORIAL_SECTION: EditorialSectionData = {
  backgroundToken: DEFAULT_EDITORIAL_BG_TOKEN,
  showBackgroundImage: false,
  backgroundImage: '',
  backgroundImageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
  overlayColorToken: DEFAULT_EDITORIAL_OVERLAY_TOKEN,
  overlayOpacity: 80,
  overlayBlendMode: 'multiply',
  eyebrow: '',
  title: 'Flexibilidad',
  titleTone: 'default',
  showTitleRule: true,
  showBottomBorder: true,
  subtitle: 'Con opciones para diseñar tu propio camino',
  showImage: true,
  image: '',
  imageAlt: '',
  imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
  body: '<p>Nuestros <strong>más de 12000 graduados</strong> de Maestrías nos han enseñado que cada historia de éxito es realmente única. Por eso, el MBA ESAN te ofrece <strong>la mayor combinación de opciones</strong> para que vivas tu propio camino de transformación y crecimiento. Solo tú sabes hasta dónde quieres llegar. Nuestra labor es ayudarte a conseguirlo.</p>',
  ctaLabel: '',
  ctaUrl: '',
  ctaTarget: '',
  ctaVariant: 'link',
  ctaAlign: 'left',
  ctaIcon: 'arrow-right',
};

export const normalizeEditorialSectionData = (
  raw?: Partial<EditorialSectionData> | null,
): EditorialSectionData => {
  const source = raw ?? {};
  return {
    backgroundToken: normalizeSurfaceOrBrandColorToken(source.backgroundToken, DEFAULT_EDITORIAL_BG_TOKEN),
    showBackgroundImage: source.showBackgroundImage === true,
    backgroundImage: typeof source.backgroundImage === 'string' ? source.backgroundImage : '',
    backgroundImageFocusProfiles: normalizeImageFocusProfiles(source.backgroundImageFocusProfiles, 50, 50),
    overlayColorToken: normalizeSurfaceOrBrandColorToken(source.overlayColorToken, DEFAULT_EDITORIAL_OVERLAY_TOKEN),
    overlayOpacity: clampOpacity(source.overlayOpacity, DEFAULT_EDITORIAL_SECTION.overlayOpacity),
    overlayBlendMode: source.overlayBlendMode === 'normal' ? 'normal' : 'multiply',
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_EDITORIAL_SECTION.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_EDITORIAL_SECTION.title,
    titleTone: source.titleTone === 'secondary' ? 'secondary' : 'default',
    showTitleRule: source.showTitleRule !== false,
    showBottomBorder: source.showBottomBorder !== false,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_EDITORIAL_SECTION.subtitle,
    showImage: source.showImage !== false,
    image: typeof source.image === 'string' ? source.image : '',
    imageAlt: typeof source.imageAlt === 'string' ? source.imageAlt : '',
    imageFocusProfiles: normalizeImageFocusProfiles(source.imageFocusProfiles, 50, 50),
    body: typeof source.body === 'string' ? source.body : DEFAULT_EDITORIAL_SECTION.body,
    ctaLabel: typeof source.ctaLabel === 'string' ? source.ctaLabel : '',
    ctaUrl: typeof source.ctaUrl === 'string' ? source.ctaUrl : '',
    ctaTarget: normalizeLinkTarget(source.ctaTarget),
    ctaVariant:
      source.ctaVariant === 'primary' || source.ctaVariant === 'secondary'
        ? source.ctaVariant
        : 'link',
    ctaAlign:
      source.ctaAlign === 'center' || source.ctaAlign === 'right'
        ? source.ctaAlign
        : 'left',
    ctaIcon: typeof source.ctaIcon === 'string' ? source.ctaIcon.trim() : DEFAULT_EDITORIAL_SECTION.ctaIcon,
  };
};
