export interface EmployabilityPartnerItem {
  id: string;
  image: string;
  imageAlt: string;
  description: string;
}

export interface EmployabilitySectionData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: EmployabilityPartnerItem[];
}

export const createEmployabilityPartnerItem = (index = 0): EmployabilityPartnerItem => ({
  id: `employability-item-${Date.now()}-${index}`,
  image: '',
  imageAlt: `Aliado ${index + 1}`,
  description: '',
});

export const DEFAULT_EMPLOYABILITY_SECTION: EmployabilitySectionData = {
  eyebrow: '',
  title: 'Empleabilidad',
  subtitle: '',
  items: [
    {
      id: 'employability-1',
      image: '',
      imageAlt: 'Enlace Headhunting Digital',
      description:
        '<p>Convenio de Cooperación con la empresa Headhunting Digital para promover la empleabilidad de nuestros alumnos y graduados del MBA.</p>',
    },
    {
      id: 'employability-2',
      image: '',
      imageAlt: 'ESAN Alumni Career Services',
      description:
        '<p>Es el nexo entre los alumnos y graduados y la comunidad empresarial brindándoles asesoría y herramientas para que tomen mejores decisiones sobre su desarrollo profesional y puedan visibilizar su talento.</p>',
    },
  ],
};

export const normalizeEmployabilitySectionData = (
  raw?: Partial<EmployabilitySectionData> | null,
): EmployabilitySectionData => {
  const source = raw ?? {};
  const rawItems = Array.isArray(source.items)
    ? source.items
    : DEFAULT_EMPLOYABILITY_SECTION.items;

  return {
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_EMPLOYABILITY_SECTION.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_EMPLOYABILITY_SECTION.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_EMPLOYABILITY_SECTION.subtitle,
    items: rawItems.map((item, index) => ({
      id: String(item?.id || `employability-item-${index + 1}`),
      image: typeof item?.image === 'string' ? item.image : '',
      imageAlt: typeof item?.imageAlt === 'string' ? item.imageAlt : '',
      description: typeof item?.description === 'string' ? item.description : '',
    })),
  };
};
