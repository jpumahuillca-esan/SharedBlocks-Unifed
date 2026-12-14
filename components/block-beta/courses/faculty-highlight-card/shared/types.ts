import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';

export type FacultyHighlightBackgroundVariant = 'light' | 'default';

export interface FacultyHighlightCardData {
  backgroundVariant: FacultyHighlightBackgroundVariant;
  showTitleRule: boolean;
  eyebrow: string;
  title: string;
  showImage: boolean;
  image: string;
  imageAlt: string;
  imageFocusX: number;
  imageFocusY: number;
  imageFocusProfiles: ImageFocusProfiles;
  quote: string;
  name: string;
  role: string;
  profileLabel: string;
  profileUrl: string;
  profileTarget: string;
  showProfileIcon: boolean;
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: string;
}

const toFocusPercent = (value: unknown, fallback = 50): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : fallback;
};

const normalizePlainText = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value.trim() : fallback;

export const DEFAULT_FACULTY_HIGHLIGHT_CARD: FacultyHighlightCardData = {
  backgroundVariant: 'light',
  showTitleRule: true,
  eyebrow: '',
  title: 'Docentes',
  showImage: true,
  image: '',
  imageAlt: 'Docente coordinador del programa',
  imageFocusX: 50,
  imageFocusY: 50,
  imageFocusProfiles: normalizeImageFocusProfiles(),
  quote:
    '"Transformar datos en inteligencia permite alcanzar los objetivos de la empresa en un entorno que exige innovación y crecimiento"',
  name: 'Jose Antonio Robles',
  role: 'Coordinador académico del programa',
  profileLabel: 'Perfil del docente',
  profileUrl: '',
  profileTarget: '',
  showProfileIcon: true,
  ctaLabel: 'Conoce a los docentes',
  ctaUrl: '',
  ctaTarget: '',
};

export const normalizeFacultyHighlightCardData = (
  raw?: Partial<FacultyHighlightCardData> | null,
): FacultyHighlightCardData => {
  const source = raw && typeof raw === 'object' ? raw : {};

  const backgroundVariant: FacultyHighlightBackgroundVariant =
    source.backgroundVariant === 'default' ? 'default' : 'light';

  const focusX = toFocusPercent(source.imageFocusX, 50);
  const focusY = toFocusPercent(source.imageFocusY, 50);

  return {
    backgroundVariant,
    showTitleRule: source.showTitleRule !== false,
    eyebrow: normalizePlainText(source.eyebrow, DEFAULT_FACULTY_HIGHLIGHT_CARD.eyebrow),
    title:
      typeof source.title === 'string'
        ? source.title.trim()
        : DEFAULT_FACULTY_HIGHLIGHT_CARD.title,
    showImage: source.showImage !== false,
    image: normalizePlainText(source.image, ''),
    imageAlt:
      typeof source.imageAlt === 'string'
        ? source.imageAlt
        : DEFAULT_FACULTY_HIGHLIGHT_CARD.imageAlt,
    imageFocusX: focusX,
    imageFocusY: focusY,
    imageFocusProfiles: normalizeImageFocusProfiles(source.imageFocusProfiles, focusX, focusY),
    quote:
      typeof source.quote === 'string'
        ? source.quote.trim()
        : DEFAULT_FACULTY_HIGHLIGHT_CARD.quote,
    name:
      typeof source.name === 'string'
        ? source.name.trim()
        : DEFAULT_FACULTY_HIGHLIGHT_CARD.name,
    role:
      typeof source.role === 'string'
        ? source.role.trim()
        : DEFAULT_FACULTY_HIGHLIGHT_CARD.role,
    profileLabel:
      typeof source.profileLabel === 'string'
        ? source.profileLabel.trim()
        : DEFAULT_FACULTY_HIGHLIGHT_CARD.profileLabel,
    profileUrl: normalizePlainText(source.profileUrl, ''),
    profileTarget: normalizePlainText(source.profileTarget, ''),
    showProfileIcon: source.showProfileIcon !== false,
    ctaLabel:
      typeof source.ctaLabel === 'string'
        ? source.ctaLabel.trim()
        : DEFAULT_FACULTY_HIGHLIGHT_CARD.ctaLabel,
    ctaUrl: normalizePlainText(source.ctaUrl, ''),
    ctaTarget: normalizePlainText(source.ctaTarget, ''),
  };
};
