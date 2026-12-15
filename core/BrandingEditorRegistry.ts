import { defineAsyncComponent } from 'vue';

/**
 * Registro exclusivo de editores de branding (solo CMS Admin).
 * Mantiene los componentes Editor.vue fuera del bundle público de Nuxt.
 */
export const BRANDING_EDITORS: Record<string, any> = {
    HeaderMegaMenuBeta: defineAsyncComponent(() => import('../components/branding/headers/mega_menu_beta/Editor.vue')),
    FooterVersion1: defineAsyncComponent(() => import('../components/branding/footer/footer_version_1/Editor.vue')),
    TopbarVersion1: defineAsyncComponent(() => import('../components/branding/topbar/topbar_version_1/Editor.vue')),
};

export const resolveBrandingEditor = (type: string) => BRANDING_EDITORS[type] || null;
