export interface InternationalRouteStep {
  id: string;
  label: string;
  highlight: boolean;
}

export interface InternationalRouteTab {
  id: string;
  tabLabel: string;
  cardTitle: string;
  cardDescription: string;
  steps: InternationalRouteStep[];
}

export interface InternationalRoutesData {
  eyebrow: string;
  title: string;
  subtitle: string;
  defaultTabIndex: number;
  tabs: InternationalRouteTab[];
}

export const createInternationalRouteStep = (
  overrides: Partial<InternationalRouteStep> = {},
): InternationalRouteStep => ({
  id: overrides.id || `route-step-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  label: typeof overrides.label === 'string' ? overrides.label : 'Nuevo paso',
  highlight: Boolean(overrides.highlight),
});

export const createInternationalRouteTab = (
  overrides: Partial<InternationalRouteTab> = {},
): InternationalRouteTab => ({
  id: overrides.id || `route-tab-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  tabLabel: typeof overrides.tabLabel === 'string' ? overrides.tabLabel : 'Nueva ruta',
  cardTitle: typeof overrides.cardTitle === 'string' ? overrides.cardTitle : 'Nueva ruta',
  cardDescription: typeof overrides.cardDescription === 'string' ? overrides.cardDescription : '',
  steps: Array.isArray(overrides.steps)
    ? overrides.steps.map((step) => createInternationalRouteStep(step))
    : [
        createInternationalRouteStep({ label: 'Inicio' }),
        createInternationalRouteStep({ label: 'Intercambio', highlight: true }),
      ],
});

const DEFAULT_FOUNDATIONS_STEPS: InternationalRouteStep[] = [
  { id: 'gf-1', label: 'Cursos generales', highlight: false },
  { id: 'gf-2', label: 'International Week', highlight: false },
  { id: 'gf-3', label: 'Segunda International Week', highlight: false },
  { id: 'gf-4', label: 'Especialidad', highlight: false },
  { id: 'gf-5', label: 'International Study Trip', highlight: false },
  { id: 'gf-6', label: 'Tesis', highlight: true },
];

export const DEFAULT_INTERNATIONAL_ROUTES: InternationalRoutesData = {
  eyebrow: 'Diseña tu MBA',
  title: 'Cuatro rutas internacionales',
  subtitle: 'Elige el nivel de internacionalización que se adapta a tu perfil y objetivos profesionales.',
  defaultTabIndex: 0,
  tabs: [
    {
      id: 'route-global-foundations',
      tabLabel: 'Global Foundations',
      cardTitle: 'Global Foundations',
      cardDescription:
        'Conecta con estudiantes internacionales y vive una experiencia de aprendizaje vivencial en las empresas más reconocidas del mundo.',
      steps: DEFAULT_FOUNDATIONS_STEPS.map((s) => ({ ...s })),
    },
    {
      id: 'route-short-term',
      tabLabel: 'Short Term Exchange',
      cardTitle: 'Short Term Exchange',
      cardDescription:
        'Participa en semanas académicas intensivas en escuelas de negocios socias alrededor del mundo para ampliar tu red global.',
      steps: [
        { id: 'st-1', label: 'Cursos generales', highlight: false },
        { id: 'st-2', label: 'International Week', highlight: false },
        { id: 'st-3', label: 'Short Term Exchange', highlight: false },
        { id: 'st-4', label: 'Especialidad', highlight: false },
        { id: 'st-5', label: 'Tesis', highlight: true },
      ],
    },
    {
      id: 'route-long-term',
      tabLabel: 'Long Term Exchange',
      cardTitle: 'Long Term Exchange',
      cardDescription:
        'Cursa un trimestre o semestre completo en una universidad internacional top y sumérgete en otro ecosistema empresarial.',
      steps: [
        { id: 'lt-1', label: 'Cursos generales', highlight: false },
        { id: 'lt-2', label: 'International Week', highlight: false },
        { id: 'lt-3', label: 'Long Term Exchange', highlight: false },
        { id: 'lt-4', label: 'Especialidad', highlight: false },
        { id: 'lt-5', label: 'Tesis', highlight: true },
      ],
    },
    {
      id: 'route-dual-degree',
      tabLabel: 'Dual Degree',
      cardTitle: 'Dual Degree',
      cardDescription:
        'Obtén dos grados académicos estudiando en ESAN y en una prestigiosa escuela de negocios internacional.',
      steps: [
        { id: 'dd-1', label: 'Cursos generales', highlight: false },
        { id: 'dd-2', label: 'Especialidad', highlight: false },
        { id: 'dd-3', label: 'Doble Grado Internacional', highlight: false },
        { id: 'dd-4', label: 'Tesis', highlight: true },
      ],
    },
  ],
};

export const normalizeInternationalRoutesData = (
  raw?: Partial<InternationalRoutesData> | null,
): InternationalRoutesData => {
  const source = raw ?? {};
  const tabs = Array.isArray(source.tabs) ? source.tabs : DEFAULT_INTERNATIONAL_ROUTES.tabs;
  const maxIndex = Math.max(0, tabs.length - 1);
  const rawIndex = Number(source.defaultTabIndex);
  const defaultTabIndex = Number.isFinite(rawIndex)
    ? Math.min(maxIndex, Math.max(0, Math.trunc(rawIndex)))
    : 0;

  return {
    eyebrow: typeof source.eyebrow === 'string' ? source.eyebrow : DEFAULT_INTERNATIONAL_ROUTES.eyebrow,
    title: typeof source.title === 'string' ? source.title : DEFAULT_INTERNATIONAL_ROUTES.title,
    subtitle: typeof source.subtitle === 'string' ? source.subtitle : DEFAULT_INTERNATIONAL_ROUTES.subtitle,
    defaultTabIndex,
    tabs: tabs.map((tab, tabIndex) => ({
      id: String(tab?.id || `route-tab-${tabIndex + 1}`),
      tabLabel: typeof tab?.tabLabel === 'string' ? tab.tabLabel : `Ruta ${tabIndex + 1}`,
      cardTitle: typeof tab?.cardTitle === 'string' ? tab.cardTitle : '',
      cardDescription: typeof tab?.cardDescription === 'string' ? tab.cardDescription : '',
      steps: (Array.isArray(tab?.steps) ? tab.steps : []).map((step, stepIndex) =>
        createInternationalRouteStep({
          ...step,
          id: String(step?.id || `route-step-${tabIndex}-${stepIndex}`),
        }),
      ),
    })),
  };
};
