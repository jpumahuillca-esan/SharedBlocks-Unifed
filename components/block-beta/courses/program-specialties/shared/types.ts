import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';

export interface ProgramSpecialtyItem {
  id: string;
  icon: string;
  title: string;
  url: string;
  target: string;
}

export interface ProgramSpecialtiesData {
  image: string;
  imageAlt: string;
  imageFocusX: number;
  imageFocusY: number;
  imageFocusProfiles: ImageFocusProfiles;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ProgramSpecialtyItem[];
}

export const createProgramSpecialtyItem = (
  overrides: Partial<ProgramSpecialtyItem> = {},
): ProgramSpecialtyItem => ({
  id: overrides.id || `specialty-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  icon: typeof overrides.icon === 'string' && overrides.icon ? overrides.icon : 'briefcase',
  title: typeof overrides.title === 'string' ? overrides.title : 'Nueva especialidad',
  url: typeof overrides.url === 'string' ? overrides.url : '',
  target: typeof overrides.target === 'string' ? overrides.target : '',
});

export const DEFAULT_PROGRAM_SPECIALTIES: ProgramSpecialtiesData = {
  image: '',
  imageAlt: '',
  imageFocusX: 50,
  imageFocusY: 50,
  imageFocusProfiles: normalizeImageFocusProfiles(),
  eyebrow: 'Por qué elegir un MBA de ESAN',
  title: 'Doce especialidades para definir tu camino',
  subtitle: 'Terminas con dos credenciales: el grado de MBA más un diploma de especialidad.',
  items: [
    createProgramSpecialtyItem({ id: 'spec-1', icon: 'megaphone', title: 'Marketing digital y comercio electrónico' }),
    createProgramSpecialtyItem({ id: 'spec-2', icon: 'cpu', title: 'Inteligencia artificial en los negocios' }),
    createProgramSpecialtyItem({ id: 'spec-3', icon: 'briefcase', title: 'Finanzas corporativa' }),
    createProgramSpecialtyItem({ id: 'spec-4', icon: 'handshake', title: 'Financiamiento de Startups' }),
    createProgramSpecialtyItem({ id: 'spec-5', icon: 'folder-kanban', title: 'Dirección avanzada de proyectos' }),
    createProgramSpecialtyItem({ id: 'spec-6', icon: 'lightbulb', title: 'Emprendimiento e innovación' }),
    createProgramSpecialtyItem({ id: 'spec-7', icon: 'refresh-cw', title: 'Agile management' }),
    createProgramSpecialtyItem({ id: 'spec-8', icon: 'leaf', title: 'Sostenibilidad' }),
    createProgramSpecialtyItem({ id: 'spec-9', icon: 'presentation', title: 'Habilidades Directivas' }),
    createProgramSpecialtyItem({ id: 'spec-10', icon: 'network', title: 'Transformación digital' }),
    createProgramSpecialtyItem({ id: 'spec-11', icon: 'search', title: 'Formulación y evaluación de proyectos de inversión' }),
    createProgramSpecialtyItem({ id: 'spec-12', icon: 'trending-up', title: 'Dirección comercial' }),
  ],
};

const toFocusPercent = (value: unknown, fallback = 50): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : fallback;
};

export const normalizeProgramSpecialtiesData = (
  raw?: Partial<ProgramSpecialtiesData> | null,
): ProgramSpecialtiesData => {
  const source = raw ?? {};
  const items = Array.isArray(source.items)
    ? source.items
    : DEFAULT_PROGRAM_SPECIALTIES.items;

  return {
    image: typeof source.image === 'string' ? source.image : '',
    imageAlt: typeof source.imageAlt === 'string' ? source.imageAlt : '',
    imageFocusX: toFocusPercent(source.imageFocusX, 50),
    imageFocusY: toFocusPercent(source.imageFocusY, 50),
    imageFocusProfiles: normalizeImageFocusProfiles(source.imageFocusProfiles),
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_PROGRAM_SPECIALTIES.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_PROGRAM_SPECIALTIES.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_PROGRAM_SPECIALTIES.subtitle,
    items: items.map((item, index) =>
      createProgramSpecialtyItem({
        ...item,
        id: String(item?.id || `spec-${index + 1}`),
      }),
    ),
  };
};
