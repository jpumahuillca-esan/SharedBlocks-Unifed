import {
  normalizeImageFocusProfiles,
  type ImageFocusProfiles,
} from '../../../../../helpers/imageFocus';

export interface FacultyShowcaseFeatured {
  image: string;
  imageAlt: string;
  imageFocusX: number;
  imageFocusY: number;
  imageFocusProfiles: ImageFocusProfiles;
  name: string;
  role: string;
  bio: string;
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: string;
}

export interface FacultyShowcaseTeacher {
  id: string;
  image: string;
  imageAlt: string;
  imageFocusX: number;
  imageFocusY: number;
  imageFocusProfiles: ImageFocusProfiles;
  name: string;
  degree: string;
  specialty: string;
  ctaLabel: string;
  ctaUrl: string;
  ctaTarget: string;
}

export interface FacultyShowcaseData {
  title: string;
  quote: string;
  featured: FacultyShowcaseFeatured;
  teachers: FacultyShowcaseTeacher[];
  bottomCtaLabel: string;
  bottomCtaUrl: string;
  bottomCtaTarget: string;
}

const toFocusPercent = (value: unknown, fallback = 50): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : fallback;
};

export const createFacultyShowcaseTeacher = (
  overrides: Partial<FacultyShowcaseTeacher> = {},
): FacultyShowcaseTeacher => ({
  id: overrides.id || `faculty-teacher-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  image: typeof overrides.image === 'string' ? overrides.image : '',
  imageAlt: typeof overrides.imageAlt === 'string' ? overrides.imageAlt : '',
  imageFocusX: toFocusPercent(overrides.imageFocusX, 50),
  imageFocusY: toFocusPercent(overrides.imageFocusY, 50),
  imageFocusProfiles: normalizeImageFocusProfiles(overrides.imageFocusProfiles),
  name: typeof overrides.name === 'string' ? overrides.name : 'Nuevo docente',
  degree: typeof overrides.degree === 'string' ? overrides.degree : '',
  specialty: typeof overrides.specialty === 'string' ? overrides.specialty : '',
  ctaLabel: typeof overrides.ctaLabel === 'string' ? overrides.ctaLabel : 'Ver perfil',
  ctaUrl: typeof overrides.ctaUrl === 'string' ? overrides.ctaUrl : '',
  ctaTarget: typeof overrides.ctaTarget === 'string' ? overrides.ctaTarget : '',
});

export const DEFAULT_FACULTY_SHOWCASE: FacultyShowcaseData = {
  title: 'Más de 95 docentes con grado de PhD',
  quote:
    '“Un MBA no es solo un grado académico. Es una transformación de cómo ves el mundo, los negocios y a ti mismo como líder.”',
  featured: {
    image: '',
    imageAlt: '',
    imageFocusX: 50,
    imageFocusY: 50,
    imageFocusProfiles: normalizeImageFocusProfiles(),
    name: 'Jorge Merzthal Toranzo, PhD',
    role: 'Director del MBA ESAN',
    bio: 'Ph.D. en Administración | Más de 40 años liderando organizaciones | Trayectoria internacional | Miembro de directorios',
    ctaLabel: 'Ver perfil',
    ctaUrl: '',
    ctaTarget: '',
  },
  teachers: [
    createFacultyShowcaseTeacher({
      id: 'faculty-1',
      name: 'Jaime Serida Nishimura',
      degree: 'PhD, University of Minnesota, Estados Unidos',
      specialty: 'Emprendimiento, innovación y ecosistemas empresariales en mercados emergentes',
    }),
    createFacultyShowcaseTeacher({
      id: 'faculty-2',
      name: 'Lydia Arbaiza Fermini',
      degree: 'PhD, WHU Koblenz, Alemania',
      specialty: 'Comportamiento organizacional, liderazgo femenino y gestión estratégica de personas',
    }),
    createFacultyShowcaseTeacher({
      id: 'faculty-3',
      name: 'José Luis Wakabayashi',
      degree: 'PhD, ESADE Business School, España',
      specialty: 'Estrategia de marketing, comportamiento del consumidor y dirección comercial',
    }),
  ],
  bottomCtaLabel: 'Conoce la plana docente',
  bottomCtaUrl: '',
  bottomCtaTarget: '',
};

export const normalizeFacultyShowcaseData = (
  raw?: Partial<FacultyShowcaseData> | null,
): FacultyShowcaseData => {
  const source = raw ?? {};
  const featured = source.featured ?? {};
  const teachers = Array.isArray(source.teachers)
    ? source.teachers
    : DEFAULT_FACULTY_SHOWCASE.teachers;

  return {
    title: typeof source.title === 'string' ? source.title : DEFAULT_FACULTY_SHOWCASE.title,
    quote: typeof source.quote === 'string' ? source.quote : DEFAULT_FACULTY_SHOWCASE.quote,
    featured: {
      image: typeof featured.image === 'string' ? featured.image : '',
      imageAlt: typeof featured.imageAlt === 'string' ? featured.imageAlt : '',
      imageFocusX: toFocusPercent(featured.imageFocusX, 50),
      imageFocusY: toFocusPercent(featured.imageFocusY, 50),
      imageFocusProfiles: normalizeImageFocusProfiles(featured.imageFocusProfiles),
      name: typeof featured.name === 'string' ? featured.name : DEFAULT_FACULTY_SHOWCASE.featured.name,
      role: typeof featured.role === 'string' ? featured.role : DEFAULT_FACULTY_SHOWCASE.featured.role,
      bio: typeof featured.bio === 'string' ? featured.bio : DEFAULT_FACULTY_SHOWCASE.featured.bio,
      ctaLabel:
        typeof featured.ctaLabel === 'string'
          ? featured.ctaLabel
          : DEFAULT_FACULTY_SHOWCASE.featured.ctaLabel,
      ctaUrl: typeof featured.ctaUrl === 'string' ? featured.ctaUrl : '',
      ctaTarget: typeof featured.ctaTarget === 'string' ? featured.ctaTarget : '',
    },
    teachers: teachers.map((teacher, index) =>
      createFacultyShowcaseTeacher({
        ...teacher,
        id: String(teacher?.id || `faculty-teacher-${index + 1}`),
      }),
    ),
    bottomCtaLabel:
      typeof source.bottomCtaLabel === 'string'
        ? source.bottomCtaLabel
        : DEFAULT_FACULTY_SHOWCASE.bottomCtaLabel,
    bottomCtaUrl: typeof source.bottomCtaUrl === 'string' ? source.bottomCtaUrl : '',
    bottomCtaTarget: typeof source.bottomCtaTarget === 'string' ? source.bottomCtaTarget : '',
  };
};
