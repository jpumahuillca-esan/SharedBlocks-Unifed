<template>
  <div class="sh-editor">
    <!-- 1. Estilos generales -->
    <div class="sh-editor__section">
      <button type="button" class="sh-editor__toggle" @click="toggleSection('styles')">
        <span class="sh-editor__toggle-title">Estilos y color del panel</span>
        <span class="sh-editor__toggle-meta">
          <i :class="['las', openSection === 'styles' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'styles'" class="sh-editor__body">
        <EditorBrandColor
          v-model="localData.panelColorToken"
          data-edit-target="panelColorToken"
          label="Color del panel de texto"
        />
      </div>
    </div>

    <!-- 2. Logo superior (opcional) -->
    <div class="sh-editor__section">
      <button type="button" class="sh-editor__toggle" @click="toggleSection('logo')">
        <span class="sh-editor__toggle-title">Logo superior (opcional)</span>
        <span class="sh-editor__toggle-meta">
          <span
            class="badge"
            :class="isLogoOpen ? 'bg-success-subtle text-success-emphasis' : 'text-bg-light border'"
          >
            {{ isLogoOpen ? 'Activo' : 'Oculto' }}
          </span>
          <i :class="['las', openSection === 'logo' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'logo'" class="sh-editor__body">
        <template v-if="isLogoOpen">
          <div class="sh-optional__head">
            <span class="small fw-semibold">Imagen del logo</span>
            <button
              type="button"
              class="sh-optional__drop"
              title="Quitar logo"
              @click="clearLogo"
            >
              <i class="las la-times"></i>
            </button>
          </div>
          <EditorImage
            v-model="localData.logo"
            v-model:alt="localData.logoAlt"
            fit="contain"
            noun="logo"
            :height="72"
            alt-only-with-image
            alt-label="Texto alternativo del logo"
            alt-placeholder="ESAN DPA - Carreras para gente que trabaja"
            data-edit-target="logo"
            alt-edit-target="logoAlt"
            hint="Tamaño de referencia Figma: 240×63 px en Desktop/Tablet y 200×48 px en Mobile."
            @select="selectLogo"
          />
          <button
            v-if="localData.logo !== DEFAULT_HERO_DPA_LOGO"
            type="button"
            class="btn btn-sm btn-outline-primary w-100 mt-2"
            @click="applyDefaultDpaLogo"
          >
            <i class="las la-magic me-1"></i> Usar logo oficial ESAN DPA
          </button>
        </template>
        <button
          v-else
          type="button"
          class="btn btn-sm btn-outline-secondary w-100"
          @click="openLogo"
        >
          <i class="las la-plus me-1"></i> Agregar logo superior
        </button>
      </div>
    </div>

    <!-- 3. Contenido y textos (en secuencia visual) -->
    <div class="sh-editor__section">
      <button type="button" class="sh-editor__toggle" @click="toggleSection('texts')">
        <span class="sh-editor__toggle-title">Contenido y textos</span>
        <span class="sh-editor__toggle-meta">
          <span class="badge text-bg-light border">{{ titleBadge }}</span>
          <i :class="['las', openSection === 'texts' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'texts'" class="sh-editor__body">
        <!-- 3.1 Antetítulo -->
        <div class="sh-editor__subcard mb-3">
          <EditorText
            v-model="localData.eyebrow"
            data-edit-target="eyebrow"
            class="mb-2"
            label="Antetítulo (opcional)"
            placeholder="ESAN UNIVERSITY"
            :maxlength="rules.eyebrow.maxLength"
          />

          <div class="d-flex flex-column gap-2">
            <div class="form-check form-switch mb-0">
              <input
                id="subhero-show-eyebrow-dot"
                v-model="localData.showEyebrowDot"
                data-edit-target="showEyebrowDot"
                class="form-check-input"
                type="checkbox"
                :disabled="!hasEyebrow"
              />
              <label class="form-check-label sh-switch-label" for="subhero-show-eyebrow-dot">
                Mostrar punto decorativo del antetítulo
              </label>
            </div>

            <div>
              <div class="form-check form-switch mb-0">
                <input
                  id="subhero-eyebrow-h1"
                  v-model="localData.eyebrowAsH1"
                  data-edit-target="eyebrowAsH1"
                  class="form-check-input"
                  type="checkbox"
                  :disabled="!hasEyebrow"
                />
                <label class="form-check-label sh-switch-label" for="subhero-eyebrow-h1">
                  Usar antetítulo como H1 (SEO)
                </label>
              </div>
              <p class="sh-hint mt-1">
                Si se activa, el título mantiene su diseño pero deja de ser H1.
              </p>
            </div>
          </div>
        </div>

        <!-- 3.2 Título -->
        <EditorTextarea
          v-model="localData.title"
          data-edit-target="title"
          class="mb-3"
          label="Título principal"
          :rows="2"
          placeholder="Explora nuestras 17 carreras universitarias"
          :maxlength="rules.title.maxLength"
        />

        <!-- 3.3 Descripción -->
        <EditorTextarea
          v-model="localData.desc"
          data-edit-target="desc"
          label="Descripción (opcional)"
          :rows="2"
          placeholder="Ingresa una descripción complementaria"
          :maxlength="rules.desc.maxLength"
        />
      </div>
    </div>

    <!-- 4. Imagen de portada -->
    <div class="sh-editor__section">
      <button type="button" class="sh-editor__toggle" @click="toggleSection('image')">
        <span class="sh-editor__toggle-title">Imagen de portada</span>
        <span class="sh-editor__toggle-meta">
          <span
            class="badge"
            :class="localData.image ? 'bg-success-subtle text-success-emphasis' : 'text-bg-light border'"
          >
            {{ localData.image ? 'Con imagen' : 'Sin imagen' }}
          </span>
          <i :class="['las', openSection === 'image' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'image'" class="sh-editor__body">
        <EditorImage
          v-model="localData.image"
          v-model:alt="localData.imageAlt"
          :focus-values="localData.imageFocusProfiles"
          :focus-modes="imageFocusModes"
          data-edit-target="image"
          alt-edit-target="imageAlt"
          :focus-height="130"
          focus-crop-preview
          :focus-sliders="false"
          alt-only-with-image
          alt-label="Texto alternativo de la imagen"
          alt-placeholder="Ej. Estudiantes de ESAN en el campus"
          :alt-maxlength="IMAGE_ALT_MAX_LENGTH"
          alt-hint="Describe la imagen si aporta información. Déjalo vacío si es decorativa."
          @select="selectImage"
          @update:focus-values="saveImageFocusProfiles(localData, $event)"
          @remove="resetImageExtras"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue';
import EditorBrandColor from '../../../editor-beta/EditorBrandColor/EditorBrandColor.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createImageFocusModes,
  normalizeImageFocus,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  DEFAULT_HERO_DPA_LOGO,
  DEFAULT_HERO_DPA_LOGO_ALT,
  normalizeHeroLogo,
} from '../_shared/types';
import { resolvePanelColorToken } from './shared/config';
import { SUBHERO_CONTENT_RULES } from './shared/rule';

type SectionKey = 'styles' | 'logo' | 'texts' | 'image';

const props = defineProps<{
  modelValue: any;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: any): void;
  (
    event: 'select-image',
    payload: {
      item: any;
      field: string;
    }
  ): void;
}>();

const rules = SUBHERO_CONTENT_RULES;
const IMAGE_ALT_MAX_LENGTH = 150;
const imageFocusModes = createImageFocusModes({
  web: '880 / 360',
  tablet: '16 / 9',
  mobile: '328 / 200',
});

const build = (source: any) => {
  const eyebrow = source?.eyebrow ?? '';
  const imageFocusX = normalizeImageFocus(source?.imageFocusX);
  const imageFocusY = normalizeImageFocus(source?.imageFocusY);

  return {
    logo: normalizeHeroLogo(source?.logo),
    logoAlt: source?.logoAlt ?? '',
    eyebrow,
    showEyebrowDot: source?.showEyebrowDot !== false,
    eyebrowAsH1:
      eyebrow.trim().length > 0 &&
      source?.eyebrowAsH1 === true,
    title: source?.title ?? '',
    desc: source?.desc ?? '',
    panelColorToken: resolvePanelColorToken(source),
    image: source?.image ?? '',
    imageAlt: source?.imageAlt ?? '',
    imageFocusX,
    imageFocusY,
    imageFocusProfiles: normalizeImageFocusProfiles(
      source?.imageFocusProfiles,
      imageFocusX,
      imageFocusY,
    ),
  };
};

const localData = ref(build(props.modelValue));
const openSection = ref<SectionKey | null>('texts');
const logoOpenOverride = ref<boolean | null>(null);
const editFocus = inject(EDIT_FOCUS_KEY, null);

const isLogoOpen = computed(() => logoOpenOverride.value ?? Boolean(localData.value.logo));
const hasEyebrow = computed(() => localData.value.eyebrow.trim().length > 0);

const titleBadge = computed(() => {
  const t = localData.value.title.trim();
  if (!t) return 'Sin título';
  return t.length > 18 ? `${t.slice(0, 18)}…` : t;
});

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const applyDefaultDpaLogo = () => {
  localData.value.logo = DEFAULT_HERO_DPA_LOGO;
  if (!localData.value.logoAlt) {
    localData.value.logoAlt = DEFAULT_HERO_DPA_LOGO_ALT;
  }
};

const openLogo = () => {
  logoOpenOverride.value = true;
  if (!localData.value.logo) {
    applyDefaultDpaLogo();
  }
};

const clearLogo = () => {
  localData.value.logo = '';
  localData.value.logoAlt = '';
  logoOpenOverride.value = false;
};

const selectLogo = () => {
  emit('select-image', {
    item: localData.value,
    field: 'logo',
  });
};

const selectImage = () => {
  emit('select-image', {
    item: localData.value,
    field: 'image',
  });
};

const resetImageExtras = () => {
  localData.value.imageAlt = '';
  localData.value.imageFocusX = 50;
  localData.value.imageFocusY = 50;
  localData.value.imageFocusProfiles = normalizeImageFocusProfiles();
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (req.path === 'panelColorToken') {
      openSection.value = 'styles';
    } else if (req.path === 'logo' || req.path === 'logoAlt') {
      openSection.value = 'logo';
    } else if (['eyebrow', 'showEyebrowDot', 'eyebrowAsH1', 'title', 'desc'].includes(req.path)) {
      openSection.value = 'texts';
    } else if (req.path === 'image' || req.path === 'imageAlt') {
      openSection.value = 'image';
    }
  },
  { immediate: true },
);

watch(
  () => localData.value.eyebrow,
  (eyebrow) => {
    if (!eyebrow.trim()) {
      localData.value.eyebrowAsH1 = false;
    }
  },
);

watch(
  () => props.modelValue,
  (newValue) => {
    if (!newValue) return;

    const normalized = build(newValue);

    if (
      JSON.stringify(normalized) ===
      JSON.stringify(localData.value)
    ) {
      return;
    }

    localData.value = normalized;
  },
  {
    deep: true,
  },
);

watch(
  localData,
  (newValue) => {
    emit(
      'update:modelValue',
      JSON.parse(JSON.stringify(newValue)),
    );
  },
  {
    deep: true,
  },
);
</script>

<style scoped>
.sh-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sh-editor__section {
  border: 1px solid #dee2e6;
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
}

.sh-editor__toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  border: 0;
  background: #f8f9fa;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #212529;
  cursor: pointer;
}

.sh-editor__toggle:hover {
  background: #eef1f4;
}

.sh-editor__toggle-title {
  text-align: left;
}

.sh-editor__toggle-meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.sh-editor__toggle-meta .badge {
  font-size: 10px;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
}

.sh-editor__body {
  padding: 12px;
  border-top: 1px solid #dee2e6;
}

.sh-editor__subcard {
  padding: 10px;
  border: 1px solid #e9ecef;
  border-radius: 6px;
  background: #f8f9fb;
}

.sh-hint {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--bs-secondary-color);
}

.sh-switch-label {
  font-size: 12.5px;
  font-weight: 500;
}

.sh-optional__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.sh-optional__drop {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: #6b7688;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.sh-optional__drop:hover {
  background: #dc3545;
  color: #fff;
}
</style>
