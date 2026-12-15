import { ELEMENTS_REGISTRY } from '../components/pre_elements/ElementsRegistry';
import { BlockComponents } from './PublicBlockRegistry';

export {
    BLOCK_REGISTRY,
    betaBlockKeys,
    betaBlockGroups,
    betaUngroupedKeys,
    BlockComponents,
    BlockLabels,
    blockIcons,
    getInitialData,
    resolvePublicBlock,
} from './PublicBlockRegistry';

// En el CMS Admin (front), resolveBlock también resuelve components/pre_elements
// (ELEMENTS_REGISTRY) como fallback; el sitio público importa PublicBlockRegistry
// directamente para no empaquetar las 28 vistas Preview*.vue de documentación.
export const resolveBlock = (type: string) => BlockComponents[type] || ELEMENTS_REGISTRY[type]?.component || null;
