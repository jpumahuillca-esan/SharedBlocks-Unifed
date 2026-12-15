<template>
  <div class="editorial-section-editor">
    <!-- 1. Estilos generales -->
    <div class="ed-editor__section">
      <button type="button" class="ed-editor__toggle" @click="toggleSection('styles')">
        <span class="ed-editor__toggle-title">Estilos y fondo</span>
        <span class="ed-editor__toggle-meta">
          <span class="badge" :class="localData.showBackgroundImage ? 'bg-danger-subtle text-danger-emphasis' : 'text-bg-light border'">
            {{ localData.showBackgroundImage ? 'Imagen + Capa' : 'Fondo sólido' }}
          </span>
          <i :class="['las', openSection === 'styles' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'styles'" class="ed-editor__body">
        <EditorBrandColor
          v-if="!localData.showBackgroundImage"
          v-model="localData.backgroundToken"
          include-surfaces
          data-edit-target="backgroundToken"
          label="Color de fondo"
          class="mb-3"
        />

        <div class="ed-editor__subcard mb-3">
          <div class="form-check form-switch mb-0">
            <input
              id="editorial-show-bg-image"
              :checked="localData.showBackgroundImage"
              type="checkbox"
              class="form-check-input"
              @change="onToggleBackgroundImage(($event.target as HTMLInputElement).checked)"
            />
            <label for="editorial-show-bg-image" class="form-check-label small fw-semibold">
              Imagen de fondo con capa de color
            </label>
          </div>

          <template v-if="localData.showBackgroundImage">
            <div class="mt-3">
              <EditorImage
                v-model="localData.backgroundImage"
                label="Imagen de fondo"
                noun="imagen de fondo"
                :alt="''"
                :show-alt="false"
                hint="Recomendado mínimo 1440×500 px para mantener nitidez a pantalla completa."
                :focus-values="localData.backgroundImageFocusProfiles"
                :focus-modes="backgroundFocusModes"
                focus-crop-preview
                :focus-sliders="false"
                data-edit-target="backgroundImage"
                class="mb-3"
                @select="emit('select-image', { item: localData, field: 'backgroundImage' })"
                @update:focus-values="saveBackgroundFocusProfiles"
                @remove="resetBackgroundImage"
              />

              <EditorBrandColor
                v-model="localData.overlayColorToken"
                include-surfaces
                data-edit-target="overlayColorToken"
                label="Color de la capa sobre la imagen"
                class="mb-3"
              />

              <div class="mb-3" data-edit-target="overlayBlendMode">
                <label class="form-label small fw-semibold mb-1">Modo de fusión de la capa</label>
                <div class="btn-group btn-group-sm w-100" role="group" aria-label="Modo de fusión">
                  <button
                    type="button"
                    class="btn"
                    :class="localData.overlayBlendMode === 'multiply' ? 'btn-danger' : 'btn-outline-secondary'"
                    @click="localData.overlayBlendMode = 'multiply'"
                  >
                    Duotono marca
                  </button>
                  <button
                    type="button"
                    class="btn"
                    :class="localData.overlayBlendMode === 'normal' ? 'btn-danger' : 'btn-outline-secondary'"
                    @click="localData.overlayBlendMode = 'normal'"
                  >
                    Velo translúcido
                  </button>
                </div>
              </div>

              <div data-edit-target="overlayOpacity">
                <div class="d-flex justify-content-between align-items-center small fw-semibold mb-1">
                  <label for="editorial-overlay-opacity" class="m-0">Intensidad de la capa</label>
                  <span class="badge bg-secondary">{{ localData.overlayOpacity }}%</span>
                </div>
                <input
                  id="editorial-overlay-opacity"
                  v-model.number="localData.overlayOpacity"
                  type="range"
                  class="form-range"
                  min="0"
                  max="100"
                  step="5"
                />
                <div class="form-text mt-0">
                  {{
                    localData.overlayBlendMode === 'multiply'
                      ? 'Estilo Figma: tiñe la fotografía con el color elegido (80% recomendado).'
                      : 'Aplica una película translúcida sobre la imagen (0% = imagen sin filtro).'
                  }}
                </div>
              </div>
            </div>
          </template>
        </div>

        <div v-if="!isPreviewOnDark" class="mb-3" data-edit-target="titleTone">
          <label class="form-label small fw-semibold mb-1">Color del título (sobre fondos claros)</label>
          <div class="btn-group btn-group-sm w-100" role="group" aria-label="Color del título">
            <button
              type="button"
              class="btn"
              :class="localData.titleTone === 'default' ? 'btn-danger' : 'btn-outline-secondary'"
              @click="localData.titleTone = 'default'"
            >
              Negro principal
            </button>
            <button
              type="button"
              class="btn"
              :class="localData.titleTone === 'secondary' ? 'btn-danger' : 'btn-outline-secondary'"
              @click="localData.titleTone = 'secondary'"
            >
              Gris editorial
            </button>
          </div>
        </div>

        <div class="d-flex flex-column gap-2">
          <div class="form-check form-switch mb-0">
            <input
              id="editorial-show-title-rule"
              v-model="localData.showTitleRule"
              type="checkbox"
              class="form-check-input"
            />
            <label for="editorial-show-title-rule" class="form-check-label small fw-semibold">
              Línea decorativa bajo el título
            </label>
          </div>

          <div class="form-check form-switch mb-0">
            <input
              id="editorial-show-bottom-border"
              v-model="localData.showBottomBorder"
              type="checkbox"
              class="form-check-input"
            />
            <label for="editorial-show-bottom-border" class="form-check-label small fw-semibold">
              Línea divisoria al final del bloque
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado -->
    <div class="ed-editor__section">
      <button type="button" class="ed-editor__toggle" @click="toggleSection('header')">
        <span class="ed-editor__toggle-title">Encabezado</span>
        <span class="ed-editor__toggle-meta">
          <span class="badge text-bg-light border">{{ headerBadge }}</span>
          <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'header'" class="ed-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Antetítulo (opcional)"
          placeholder="Ej. Stage Internacional"
        />
        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          class="mb-2"
          label="Título"
          placeholder="Sobre Business Analytics"
        />
        <EditorText
          v-model="localData.subtitle"
          data-edit-target="subtitle"
          label="Subtítulo (opcional)"
          placeholder="Dejar vacío para ocultar"
        />
      </div>
    </div>

    <!-- 3. Contenido -->
    <div class="ed-editor__section">
      <button type="button" class="ed-editor__toggle" @click="toggleSection('body')">
        <span class="ed-editor__toggle-title">Contenido</span>
        <span class="ed-editor__toggle-meta">
          <span class="badge" :class="hasBodyText ? 'bg-success-subtle text-success-emphasis' : 'text-bg-light border'">
            {{ hasBodyText ? 'Con texto' : 'Vacío' }}
          </span>
          <i :class="['las', openSection === 'body' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'body'" class="ed-editor__body" data-edit-target="body">
        <QuillEditor
          v-model:content="localData.body"
          content-type="html"
          theme="snow"
          :toolbar="toolbar"
        />
        <div class="form-text mt-1">
          Soporta párrafos, negritas, cursivas y listas con viñetas o numeradas.
        </div>
      </div>
    </div>

    <!-- 4. Imagen -->
    <div class="ed-editor__section">
      <button type="button" class="ed-editor__toggle" @click="toggleSection('image')">
        <span class="ed-editor__toggle-title">Imagen</span>
        <span class="ed-editor__toggle-meta">
          <span class="badge" :class="localData.showImage ? 'bg-primary-subtle text-primary-emphasis' : 'text-bg-light border'">
            {{ localData.showImage ? (localData.image ? 'Con imagen' : 'Lienzo') : 'Oculta' }}
          </span>
          <i :class="['las', openSection === 'image' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'image'" class="ed-editor__body">
        <div class="form-check form-switch mb-2">
          <input
            id="editorial-show-image"
            v-model="localData.showImage"
            type="checkbox"
            class="form-check-input"
          />
          <label for="editorial-show-image" class="form-check-label small fw-semibold">
            Mostrar imagen destacada
          </label>
        </div>

        <EditorImage
          v-if="localData.showImage"
          v-model="localData.image"
          v-model:alt="localData.imageAlt"
          label="Imagen destacada"
          noun="imagen"
          hint="Medida recomendada: 860×280 px (o 1280×416 px en sección ancha) para verse nítida."
          alt-label="Texto alternativo"
          alt-placeholder="Descripción breve de la imagen"
          :focus-values="localData.imageFocusProfiles"
          :focus-modes="imageFocusModes"
          focus-crop-preview
          :focus-sliders="false"
          data-edit-target="image"
          alt-edit-target="imageAlt"
          @select="emit('select-image', { item: localData, field: 'image' })"
          @update:focus-values="saveImageFocusProfiles(localData, $event)"
          @remove="resetImageExtras"
        />
      </div>
    </div>

    <!-- 5. Botón -->
    <div class="ed-editor__section">
      <button type="button" class="ed-editor__toggle" @click="toggleSection('cta')">
        <span class="ed-editor__toggle-title">Botón</span>
        <span class="ed-editor__toggle-meta">
          <span class="badge" :class="hasCta ? 'bg-success-subtle text-success-emphasis' : 'text-bg-light border'">
            {{ hasCta ? 'Activo' : 'Oculto' }}
          </span>
          <i :class="['las', openSection === 'cta' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'cta'" class="ed-editor__body">
        <EditorText
          v-model="localData.ctaLabel"
          data-edit-target="ctaLabel"
          class="mb-2"
          label="Texto del botón / enlace (opcional)"
          placeholder="Ej. Solicitar más información"
          hint="Déjalo vacío para no mostrar botón."
        />

        <template v-if="hasCta">
          <div class="row g-2 mb-2">
            <div class="col-6">
              <label class="form-label small fw-semibold mb-1">Estilo</label>
              <select v-model="localData.ctaVariant" class="form-select form-select-sm">
                <option value="link">Enlace (con flecha)</option>
                <option value="primary">Botón sólido</option>
                <option value="secondary">Botón bordeado</option>
              </select>
            </div>
            <div class="col-6">
              <label class="form-label small fw-semibold mb-1">Alineación</label>
              <select v-model="localData.ctaAlign" class="form-select form-select-sm">
                <option value="left">Izquierda</option>
                <option value="center">Centro</option>
                <option value="right">Derecha</option>
              </select>
            </div>
          </div>

          <EditorIcon
            v-model="localData.ctaIcon"
            data-edit-target="ctaIcon"
            :optional="true"
            label="Ícono (opcional)"
            class="mb-2"
          />

          <EditorUrl
            v-model="localData.ctaUrl"
            v-model:target="localData.ctaTarget"
            :sections="availableSections"
            data-edit-target="ctaUrl"
            label="Destino del enlace"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import EditorBrandColor from '../../../editor-beta/EditorBrandColor/EditorBrandColor.vue';
import EditorIcon from '../../../editor-beta/EditorIcon/EditorIcon.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { DARK_TEXT_BACKGROUND_TOKENS } from '../../../editor-beta/EditorBrandColor/brandColors';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  DEFAULT_EDITORIAL_BG_TOKEN,
  normalizeEditorialSectionData,
  type EditorialSectionData,
} from './shared/types';

type SectionKey = 'styles' | 'header' | 'body' | 'image' | 'cta';

const props = defineProps<{
  modelValue?: Partial<EditorialSectionData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: EditorialSectionData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const toolbar = [['bold', 'italic'], [{ list: 'ordered' }, { list: 'bullet' }], ['clean']];
const localData = ref(normalizeEditorialSectionData(props.modelValue));
const openSection = ref<SectionKey | null>('header');
const imageFocusModes = createImageFocusModes({
  web: '860 / 280',
  tablet: '860 / 280',
  mobile: '328 / 280',
});
const backgroundFocusModes = createImageFocusModes({
  web: '16 / 9',
  tablet: '16 / 9',
  mobile: '4 / 3',
});
const editFocus = inject(EDIT_FOCUS_KEY, null);

const headerBadge = computed(() => {
  const title = localData.value.title.trim();
  if (!title) return 'Sin título';
  return title.length > 20 ? `${title.slice(0, 20)}…` : title;
});

const hasBodyText = computed(() =>
  Boolean(localData.value.body.replace(/<[^>]*>/g, '').replace(/&nbsp;/gi, '').trim()),
);

const hasCta = computed(() => Boolean(localData.value.ctaLabel.trim()));

const isPreviewOnDark = computed(() => {
  const token = localData.value.showBackgroundImage
    ? localData.value.overlayColorToken
    : localData.value.backgroundToken;
  return !DARK_TEXT_BACKGROUND_TOKENS.has(token);
});

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const onToggleBackgroundImage = (checked: boolean) => {
  localData.value.showBackgroundImage = checked;
  if (checked && localData.value.backgroundToken !== DEFAULT_EDITORIAL_BG_TOKEN) {
    localData.value.overlayColorToken = localData.value.backgroundToken;
  }
};

const resetImageExtras = () => {
  localData.value.imageAlt = '';
  localData.value.imageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};

const saveBackgroundFocusProfiles = (profiles: ReturnType<typeof normalizeImageFocusProfiles>) => {
  localData.value.backgroundImageFocusProfiles = normalizeImageFocusProfiles(profiles, 50, 50);
};

const resetBackgroundImage = () => {
  localData.value.backgroundImage = '';
  localData.value.backgroundImageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (
      [
        'backgroundToken',
        'backgroundImage',
        'overlayColorToken',
        'overlayBlendMode',
        'overlayOpacity',
        'titleTone',
        'showTitleRule',
        'showBottomBorder',
      ].includes(req.path)
    ) {
      openSection.value = 'styles';
    } else if (['eyebrow', 'title', 'subtitle'].includes(req.path)) {
      openSection.value = 'header';
    } else if (req.path === 'body') {
      openSection.value = 'body';
    } else if (req.path === 'image' || req.path === 'imageAlt') {
      openSection.value = 'image';
    } else if (['ctaLabel', 'ctaUrl', 'ctaIcon'].includes(req.path)) {
      openSection.value = 'cta';
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeEditorialSectionData(value);
    if (JSON.stringify(next) !== JSON.stringify(localData.value)) {
      localData.value = next;
    }
  },
  { deep: true },
);

watch(
  localData,
  (value) => {
    emit('update:modelValue', JSON.parse(JSON.stringify(value)));
  },
  { deep: true },
);
</script>

<style scoped>
.editorial-section-editor { display: flex; flex-direction: column; gap: 8px; }
.ed-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.ed-editor__toggle {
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
.ed-editor__toggle:hover { background: #eef1f4; }
.ed-editor__toggle-title { text-align: left; }
.ed-editor__toggle-meta { display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; }
.ed-editor__toggle-meta .badge { font-size: 10px; font-weight: 600; text-transform: none; letter-spacing: 0; }
.ed-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.ed-editor__subcard { padding: 10px; border: 1px solid #e9ecef; border-radius: 6px; background: #f8f9fb; }
.editorial-section-editor :deep(.ql-container) { min-height: 120px; font-size: 14px; }
</style>
