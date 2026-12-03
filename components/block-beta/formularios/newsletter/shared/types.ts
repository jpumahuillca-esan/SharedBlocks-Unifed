import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';

export interface NewsletterInterestOption {
  id: string;
  label: string;
  value: string;
}

export interface NewsletterSectionData {
  title: string;
  subtitle: string;
  backgroundImage: string;
  backgroundImageAlt: string;
  imageFocusX: number;
  imageFocusY: number;
  imageFocusProfiles: ImageFocusProfiles;
  selectPlaceholder: string;
  emailPlaceholder: string;
  privacyLabel: string;
  marketingLabel: string;
  submitLabel: string;
  successMessage: string;
  interests: NewsletterInterestOption[];
}

export const createNewsletterInterestOption = (
  overrides: Partial<NewsletterInterestOption> = {},
): NewsletterInterestOption => ({
  id: overrides.id || `nl-opt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  label: typeof overrides.label === 'string' ? overrides.label : 'Nueva área de interés',
  value: typeof overrides.value === 'string' ? overrides.value : '',
});

export const DEFAULT_NEWSLETTER_SECTION: NewsletterSectionData = {
  title: 'Conexión ESAN, en tu correo',
  subtitle: 'Noticias, artículos y novedades de ESAN, por áreas de interés.',
  backgroundImage: '',
  backgroundImageAlt: '',
  imageFocusX: 50,
  imageFocusY: 50,
  imageFocusProfiles: normalizeImageFocusProfiles(),
  selectPlaceholder: 'Área de interés',
  emailPlaceholder: 'Ingrese su email',
  privacyLabel: 'Acepto las condiciones de tratamiento para mis datos personales',
  marketingLabel:
    'Autorizo a ESAN a utilizar mis datos para el envío de publicidad sobre los servicios educativos y actividades que brinda, así como la realización de encuestas de satisfacción al cliente',
  submitLabel: 'Suscribirme',
  successMessage: '¡Gracias por suscribirte! Pronto recibirás nuestras novedades.',
  interests: [
    createNewsletterInterestOption({ id: 'nl-1', label: 'Administración y Dirección', value: 'administracion' }),
    createNewsletterInterestOption({ id: 'nl-2', label: 'Finanzas y Economía', value: 'finanzas' }),
    createNewsletterInterestOption({ id: 'nl-3', label: 'Marketing y Ventas', value: 'marketing' }),
    createNewsletterInterestOption({ id: 'nl-4', label: 'Tecnología e Innovación', value: 'tecnologia' }),
  ],
};

const toFocusPercent = (value: unknown, fallback = 50): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : fallback;
};

export const normalizeNewsletterSectionData = (
  raw?: Partial<NewsletterSectionData> | null,
): NewsletterSectionData => {
  const source = raw ?? {};
  const interests = Array.isArray(source.interests)
    ? source.interests
    : DEFAULT_NEWSLETTER_SECTION.interests;

  return {
    title: typeof source.title === 'string' ? source.title : DEFAULT_NEWSLETTER_SECTION.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_NEWSLETTER_SECTION.subtitle,
    backgroundImage: typeof source.backgroundImage === 'string' ? source.backgroundImage : '',
    backgroundImageAlt: typeof source.backgroundImageAlt === 'string' ? source.backgroundImageAlt : '',
    imageFocusX: toFocusPercent(source.imageFocusX, 50),
    imageFocusY: toFocusPercent(source.imageFocusY, 50),
    imageFocusProfiles: normalizeImageFocusProfiles(source.imageFocusProfiles),
    selectPlaceholder:
      typeof source.selectPlaceholder === 'string'
        ? source.selectPlaceholder
        : DEFAULT_NEWSLETTER_SECTION.selectPlaceholder,
    emailPlaceholder:
      typeof source.emailPlaceholder === 'string'
        ? source.emailPlaceholder
        : DEFAULT_NEWSLETTER_SECTION.emailPlaceholder,
    privacyLabel:
      typeof source.privacyLabel === 'string'
        ? source.privacyLabel
        : DEFAULT_NEWSLETTER_SECTION.privacyLabel,
    marketingLabel:
      typeof source.marketingLabel === 'string'
        ? source.marketingLabel
        : DEFAULT_NEWSLETTER_SECTION.marketingLabel,
    submitLabel:
      typeof source.submitLabel === 'string'
        ? source.submitLabel
        : DEFAULT_NEWSLETTER_SECTION.submitLabel,
    successMessage:
      typeof source.successMessage === 'string'
        ? source.successMessage
        : DEFAULT_NEWSLETTER_SECTION.successMessage,
    interests: interests.map((item, index) => ({
      id: String(item?.id || `nl-opt-${index + 1}`),
      label: typeof item?.label === 'string' ? item.label : '',
      value: typeof item?.value === 'string' && item.value ? item.value : String(item?.label || `opt-${index + 1}`),
    })),
  };
};
