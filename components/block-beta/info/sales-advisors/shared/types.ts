export interface SalesAdvisorContact {
  id: string;
  name: string;
  whatsappLabel: string;
  whatsappUrl: string;
  phone: string;
  email: string;
}

export interface SalesAdvisorRegion {
  id: string;
  regionName: string;
  advisors: SalesAdvisorContact[];
}

export interface SalesAdvisorsData {
  title: string;
  subtitle: string;
  groupTitle: string;
  accentColorToken: string;
  columns: number;
  regions: SalesAdvisorRegion[];
}

export const createSalesAdvisorContact = (
  overrides: Partial<SalesAdvisorContact> = {},
): SalesAdvisorContact => ({
  id: overrides.id || `advisor-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  name: typeof overrides.name === 'string' ? overrides.name : 'Nuevo asesor',
  whatsappLabel: typeof overrides.whatsappLabel === 'string' ? overrides.whatsappLabel : 'WhatsApp',
  whatsappUrl: typeof overrides.whatsappUrl === 'string' ? overrides.whatsappUrl : '',
  phone: typeof overrides.phone === 'string' ? overrides.phone : '+51 942 045 231',
  email: typeof overrides.email === 'string' ? overrides.email : 'asesor@esan.edu.pe',
});

export const createSalesAdvisorRegion = (
  overrides: Partial<SalesAdvisorRegion> = {},
): SalesAdvisorRegion => ({
  id: overrides.id || `region-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  regionName: typeof overrides.regionName === 'string' ? overrides.regionName : 'Nueva región',
  advisors: Array.isArray(overrides.advisors)
    ? overrides.advisors.map((a) => createSalesAdvisorContact(a))
    : [createSalesAdvisorContact()],
});

export const DEFAULT_SALES_ADVISORS: SalesAdvisorsData = {
  title: 'Conversa con una asesora de tu región',
  subtitle: 'Conocen a fondo cada programa y te ayudan a elegir el que encaja con tu perfil.',
  groupTitle: '¿Desde dónde estudiarías?',
  accentColorToken: '--ds-color-gsb-mba-secondary',
  columns: 2,
  regions: [
    {
      id: 'reg-lima-ica',
      regionName: 'Lima e Ica',
      advisors: [
        createSalesAdvisorContact({ id: 'adv-1', name: 'Marissa Padilla' }),
        createSalesAdvisorContact({ id: 'adv-2', name: 'Elika Carreño' }),
      ],
    },
    {
      id: 'reg-trujillo',
      regionName: 'Trujillo',
      advisors: [
        createSalesAdvisorContact({ id: 'adv-3', name: 'Nícida Méndez' }),
        createSalesAdvisorContact({ id: 'adv-4', name: 'Faviola Corcuera' }),
      ],
    },
    {
      id: 'reg-piura',
      regionName: 'Piura',
      advisors: [
        createSalesAdvisorContact({ id: 'adv-5', name: 'Margaret Leandres' }),
        createSalesAdvisorContact({ id: 'adv-6', name: 'Silvia Alburqueque' }),
      ],
    },
    {
      id: 'reg-huancayo',
      regionName: 'Huancayo',
      advisors: [
        createSalesAdvisorContact({ id: 'adv-7', name: 'Mónica Cutipa' }),
      ],
    },
    {
      id: 'reg-arequipa',
      regionName: 'Arequipa',
      advisors: [
        createSalesAdvisorContact({ id: 'adv-8', name: 'Glendy Torreblanca' }),
      ],
    },
  ],
};

export const normalizeSalesAdvisorsData = (
  raw?: Partial<SalesAdvisorsData> | null,
): SalesAdvisorsData => {
  const source = raw ?? {};
  const regions = Array.isArray(source.regions)
    ? source.regions
    : DEFAULT_SALES_ADVISORS.regions;
  const parsedCols = Number(source.columns);
  const columns = [1, 2, 3, 4].includes(parsedCols) ? parsedCols : DEFAULT_SALES_ADVISORS.columns;

  return {
    title: typeof source.title === 'string' ? source.title : DEFAULT_SALES_ADVISORS.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_SALES_ADVISORS.subtitle,
    groupTitle: typeof source.groupTitle === 'string' ? source.groupTitle : DEFAULT_SALES_ADVISORS.groupTitle,
    accentColorToken:
      typeof source.accentColorToken === 'string' && source.accentColorToken
        ? source.accentColorToken
        : DEFAULT_SALES_ADVISORS.accentColorToken,
    columns,
    regions: regions.map((region, regionIndex) => ({
      id: String(region?.id || `region-${regionIndex + 1}`),
      regionName: typeof region?.regionName === 'string' ? region.regionName : `Región ${regionIndex + 1}`,
      advisors: (Array.isArray(region?.advisors) ? region.advisors : []).map((advisor, advIndex) =>
        createSalesAdvisorContact({
          ...advisor,
          id: String(advisor?.id || `advisor-${regionIndex}-${advIndex}`),
        }),
      ),
    })),
  };
};
