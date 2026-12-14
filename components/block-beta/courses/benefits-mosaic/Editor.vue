<template>
  <div class="benefits-mosaic-editor">
    <!-- 1. Apariencia -->
    <div class="bm-editor__section">
      <button type="button" class="bm-editor__toggle" @click="toggleSection('appearance')">
        <span>Apariencia</span>
        <i :class="['las', openSection === 'appearance' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'appearance'" class="bm-editor__body">
        <div class="mb-2" data-edit-target="backgroundVariant">
          <label class="form-label small fw-semibold mb-1">Fondo de la sección</label>
          <select v-model="localData.backgroundVariant" class="form-select form-select-sm">
            <option value="default">Blanco (por defecto)</option>
            <option value="light">Gris claro</option>
          </select>
        </div>

        <div class="form-check form-switch">
          <input id="bm-title-rule" v-model="localData.showTitleRule" type="checkbox" class="form-check-input" />
          <label for="bm-title-rule" class="form-check-label small">Línea roja bajo el título principal</label>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado -->
    <div class="bm-editor__section">
      <button type="button" class="bm-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="bm-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Eyebrow (opcional)"
        />

        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          class="mb-2"
          label="Título"
          placeholder="¿Por qué seguir el PADE?"
        />

        <EditorTextarea
          v-model="localData.subtitle"
          data-edit-target="subtitle"
          label="Subtítulo (opcional)"
          :rows="2"
        />
      </div>
    </div>

    <!-- 3. Mosaico de celdas -->
    <div class="bm-editor__section">
      <button type="button" class="bm-editor__toggle" @click="toggleSection('cells')">
        <span>Mosaico ({{ localData.cells.length }})</span>
        <i :class="['las', openSection === 'cells' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'cells'" class="bm-editor__body">
        <CardAccordionItem
          v-for="(cell, index) in localData.cells"
          :key="cell.id"
          :edit-key="`cells.${index}`"
          :title="cell.type === 'image' ? `Imagen (${index + 1})` : cell.title || `Tarjeta ${index + 1}`"
          :index="index"
          :total="localData.cells.length"
          :open="openCellIndex === index"
          item-label="Celda"
          remove-label="Quitar celda"
          @toggle="openCellIndex = openCellIndex === index ? null : index"
          @move="moveCell(index, $event)"
          @remove="removeCell(index)"
        >
          <div class="mb-2">
            <label class="form-label small fw-semibold mb-1">Tipo de celda</label>
            <select v-model="cell.type" class="form-select form-select-sm">
              <option value="card">Tarjeta con ícono y texto</option>
              <option value="image">Imagen</option>
            </select>
          </div>

          <template v-if="cell.type === 'image'">
            <EditorImage
              v-model="cell.image"
              v-model:alt="cell.imageAlt"
              :focus-values="cell.imageFocusProfiles"
              :focus-modes="cellFocusModes"
              data-edit-target=".image"
              alt-edit-target=".imageAlt"
              alt-only-with-image
              alt-label="Texto alternativo"
              focus-ratio="1 / 1"
              :focus-height="120"
              focus-crop-preview
              label="Imagen de la celda"
              @select="emit('select-image', { item: cell, field: 'image' })"
              @update:focus-values="saveImageFocusProfiles(cell, $event)"
              @remove="resetCellImageExtras(cell)"
            />
          </template>

          <template v-else>
            <div class="mb-2">
              <label class="form-label small fw-semibold mb-1">Fondo de la tarjeta</label>
              <select
                :value="surfacePresetValue(cell.bgColorToken)"
                class="form-select form-select-sm mb-2"
                @change="onSurfacePresetChange(cell, $event)"
              >
                <option
                  v-for="preset in MOSAIC_SURFACE_PRESETS"
                  :key="preset.token"
                  :value="preset.token"
                >
                  {{ preset.label }}
                </option>
                <option value="__custom__">Color de marca personalizado</option>
              </select>

              <EditorBrandColor
                v-if="isCustomBrandColor(cell)"
                v-model="cell.bgColorToken"
                label="Paleta de marca"
              />
            </div>

            <EditorIcon
              v-model="cell.icon"
              data-edit-target=".icon"
              class="mb-2"
              label="Ícono (opcional)"
              :optional="true"
            />

            <EditorText
              v-model="cell.title"
              data-edit-target=".title"
              class="mb-2"
              label="Título"
            />

            <EditorTextarea
              v-model="cell.description"
              data-edit-target=".description"
              label="Descripción"
              :rows="2"
            />
          </template>
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addCell">
          <i class="las la-plus me-1"></i> Agregar celda
        </button>
      </div>
    </div>

    <!-- 4. Pie y botón final -->
    <div class="bm-editor__section">
      <button type="button" class="bm-editor__toggle" @click="toggleSection('footer')">
        <span>Nota al pie y botón</span>
        <i :class="['las', openSection === 'footer' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'footer'" class="bm-editor__body">
        <div class="mb-3" data-edit-target="footnote">
          <label class="form-label small fw-semibold mb-1">Nota al pie (opcional)</label>
          <QuillEditor
            v-model:content="localData.footnote"
            content-type="html"
            theme="snow"
            :toolbar="toolbar"
          />
        </div>

        <hr class="my-2" />

        <EditorText
          v-model="localData.ctaLabel"
          data-edit-target="ctaLabel"
          class="mb-2"
          label="Texto del botón / enlace (opcional)"
          placeholder="Conoce todas las ventajas"
        />

        <template v-if="localData.ctaLabel">
          <div class="row g-2 mb-2">
            <div class="col-6">
              <label class="form-label small fw-semibold mb-1">Estilo</label>
              <select v-model="localData.ctaVariant" class="form-select form-select-sm">
                <option value="link">Enlace rojo</option>
                <option value="secondary">Botón borde rojo</option>
                <option value="primary">Botón sólido rojo</option>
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
import { inject, ref, watch } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorBrandColor from '../../../editor-beta/EditorBrandColor/EditorBrandColor.vue';
import EditorIcon from '../../../editor-beta/EditorIcon/EditorIcon.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  createImageFocusModes,
  normalizeImageFocusProfiles,
  saveImageFocusProfiles,
} from '../../../../helpers/imageFocus';
import {
  createBenefitsMosaicCell,
  MOSAIC_SURFACE_PRESETS,
  normalizeBenefitsMosaicData,
  type BenefitsMosaicCell,
  type BenefitsMosaicData,
} from './shared/types';

type SectionKey = 'appearance' | 'header' | 'cells' | 'footer';

const props = defineProps<{
  modelValue?: Partial<BenefitsMosaicData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: BenefitsMosaicData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const toolbar = [['bold', 'italic'], ['clean']];
const localData = ref(normalizeBenefitsMosaicData(props.modelValue));
const openSection = ref<SectionKey | null>('cells');
const openCellIndex = ref<number | null>(null);
const customTokenCells = ref<Record<string, boolean>>({});
const editFocus = inject(EDIT_FOCUS_KEY, null);

const PRESET_TOKENS = new Set<string>(MOSAIC_SURFACE_PRESETS.map((p) => p.token));

const cellFocusModes = createImageFocusModes({
  web: '1 / 1',
  tablet: '1 / 1',
  mobile: '4 / 3',
});

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const isCustomBrandColor = (cell: BenefitsMosaicCell) =>
  Boolean(customTokenCells.value[cell.id]) || !PRESET_TOKENS.has(cell.bgColorToken);

const surfacePresetValue = (token: string) =>
  PRESET_TOKENS.has(token) ? token : '__custom__';

const onSurfacePresetChange = (cell: BenefitsMosaicCell, event: Event) => {
  const value = (event.target as HTMLSelectElement | null)?.value || '';
  if (value === '__custom__') {
    customTokenCells.value[cell.id] = true;
    if (PRESET_TOKENS.has(cell.bgColorToken)) {
      cell.bgColorToken = '--ds-color-univ-management';
    }
    return;
  }
  customTokenCells.value[cell.id] = false;
  cell.bgColorToken = value;
};

const resetCellImageExtras = (cell: BenefitsMosaicCell) => {
  cell.imageAlt = '';
  cell.imageFocusX = 50;
  cell.imageFocusY = 50;
  cell.imageFocusProfiles = normalizeImageFocusProfiles();
};

const addCell = () => {
  localData.value.cells.push(createBenefitsMosaicCell());
  openCellIndex.value = localData.value.cells.length - 1;
};

const removeCell = (index: number) => {
  localData.value.cells.splice(index, 1);
  if (openCellIndex.value === index) openCellIndex.value = null;
  else if (openCellIndex.value !== null && openCellIndex.value > index) openCellIndex.value -= 1;
};

const moveCell = (index: number, delta: -1 | 1) => {
  const target = index + delta;
  const list = localData.value.cells;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
  if (openCellIndex.value === index) openCellIndex.value = target;
  else if (openCellIndex.value === target) openCellIndex.value = index;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (req.path === 'backgroundVariant') {
      openSection.value = 'appearance';
    } else if (['eyebrow', 'title', 'subtitle'].includes(req.path)) {
      openSection.value = 'header';
    } else if (req.path.startsWith('cells')) {
      openSection.value = 'cells';
      const match = req.path.match(/^cells\.(\d+)/);
      if (match) openCellIndex.value = Number(match[1]);
    } else if (['footnote', 'ctaLabel', 'ctaUrl', 'ctaIcon'].includes(req.path)) {
      openSection.value = 'footer';
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeBenefitsMosaicData(value);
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
.benefits-mosaic-editor { display: flex; flex-direction: column; gap: 8px; }
.bm-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.bm-editor__toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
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
.bm-editor__toggle:hover { background: #eef1f4; }
.bm-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.benefits-mosaic-editor :deep(.ql-container) { min-height: 82px; font-size: 14px; }
</style>
