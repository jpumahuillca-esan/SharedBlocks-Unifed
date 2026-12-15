import { normalizeBrandColorToken } from '../../../../editor-beta/EditorBrandColor/brandColors';
import { normalizeImageFocusProfiles, type ImageFocusProfiles } from '../../../../../helpers/imageFocus';
import { normalizeLinkTarget, type LinkTarget } from '../../../../../helpers/linkTarget';

export interface ProgramPortfolioCard {
  id: string;
  title: string;
  colorToken: string;
  url: string;
  target: LinkTarget | '';
  image: string;
  imageAlt: string;
  imageFocusProfiles: ImageFocusProfiles;
}

export interface ProgramPortfolioGroup {
  id: string;
  title: string;
  cards: ProgramPortfolioCard[];
}

export interface ProgramPortfolioData {
  eyebrow: string;
  title: string;
  subtitle: string;
  groups: ProgramPortfolioGroup[];
  footnote: string;
}

export const DEFAULT_PORTFOLIO_CARD_COLOR = '--ds-color-esan-corp';

export const createProgramPortfolioCard = (index = 0): ProgramPortfolioCard => ({
  id: `pp-card-${Date.now()}-${index}`,
  title: `Programa ${index + 1}`,
  colorToken: DEFAULT_PORTFOLIO_CARD_COLOR,
  url: '',
  target: '',
  image: '',
  imageAlt: '',
  imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
});

export const createProgramPortfolioGroup = (index = 0): ProgramPortfolioGroup => ({
  id: `pp-group-${Date.now()}-${index}`,
  title: `Categoría ${index + 1}`,
  cards: [createProgramPortfolioCard(0), createProgramPortfolioCard(1)],
});

const makeDefaultCard = (id: string, title: string, colorToken: string): ProgramPortfolioCard => ({
  id,
  title,
  colorToken,
  url: '',
  target: '',
  image: '',
  imageAlt: title,
  imageFocusProfiles: normalizeImageFocusProfiles(undefined, 50, 50),
});

export const DEFAULT_PROGRAM_PORTFOLIO: ProgramPortfolioData = {
  eyebrow: '',
  title: 'Portafolio de programas',
  subtitle:
    '<p>Nuestro programas están pensados para las principales <strong>sectores industriales y áreas de interes</strong> del mundo laboral.</p>',
  groups: [
    {
      id: 'pp-group-sectors',
      title: 'Sectores industriales',
      cards: [
        makeDefaultCard('pp-s-1', 'Agronegocios', '--ds-color-gsb-ecosistema-10'),
        makeDefaultCard('pp-s-2', 'Inmobiliaria', '--ds-color-gsb-ecosistema-10'),
        makeDefaultCard('pp-s-3', 'Energía', '--ds-color-gsb-ecosistema-09'),
        makeDefaultCard('pp-s-4', 'Infraestructura', '--ds-color-gsb-ecosistema-08'),
        makeDefaultCard('pp-s-5', 'Minería', '--ds-color-gsb-ecosistema-07'),
        makeDefaultCard('pp-s-6', 'Salud', '--ds-color-gsb-ecosistema-06'),
        makeDefaultCard('pp-s-7', 'Educación', '--ds-color-gsb-ecosistema-05'),
        makeDefaultCard('pp-s-8', 'Business Law', '--ds-color-gsb-ecosistema-04'),
      ],
    },
    {
      id: 'pp-group-areas',
      title: 'Áreas de interes',
      cards: [
        makeDefaultCard('pp-a-1', 'Administración', '--ds-color-esan-corp'),
        makeDefaultCard('pp-a-2', 'Agile management', '--ds-color-esan-corp'),
        makeDefaultCard('pp-a-3', 'Finanzas corporativa', '--ds-color-esan-corp'),
        makeDefaultCard('pp-a-4', 'Financiamiento de Startups', '--ds-color-esan-corp'),
        makeDefaultCard('pp-a-5', 'Dirección avanzada de proyectos', '--ds-color-esan-corp'),
        makeDefaultCard('pp-a-6', 'Emprendimiento e innovación', '--ds-color-esan-corp'),
        makeDefaultCard('pp-a-7', 'Sostenibilidad', '--ds-color-esan-corp'),
        makeDefaultCard('pp-a-8', 'Inteligencia artificial en los negocios', '--ds-color-esan-corp'),
      ],
    },
  ],
  footnote: '',
};

export const normalizeProgramPortfolioData = (
  raw?: Partial<ProgramPortfolioData> | null,
): ProgramPortfolioData => {
  const source = raw ?? {};
  const rawGroups = Array.isArray(source.groups)
    ? source.groups
    : DEFAULT_PROGRAM_PORTFOLIO.groups;

  return {
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_PROGRAM_PORTFOLIO.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_PROGRAM_PORTFOLIO.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_PROGRAM_PORTFOLIO.subtitle,
    groups: rawGroups.map((group, gIndex) => ({
      id: String(group?.id || `pp-group-${gIndex + 1}`),
      title: typeof group?.title === 'string' ? group.title : '',
      cards: (Array.isArray(group?.cards) ? group.cards : []).map((card, cIndex) => ({
        id: String(card?.id || `pp-card-${gIndex + 1}-${cIndex + 1}`),
        title: typeof card?.title === 'string' ? card.title : '',
        colorToken: normalizeBrandColorToken(card?.colorToken || DEFAULT_PORTFOLIO_CARD_COLOR),
        url: typeof card?.url === 'string' ? card.url : '',
        target: normalizeLinkTarget(card?.target),
        image: typeof card?.image === 'string' ? card.image : '',
        imageAlt: typeof card?.imageAlt === 'string' ? card.imageAlt : '',
        imageFocusProfiles: normalizeImageFocusProfiles(card?.imageFocusProfiles, 50, 50),
      })),
    })),
    footnote: typeof source.footnote === 'string' ? source.footnote : DEFAULT_PROGRAM_PORTFOLIO.footnote,
  };
};
