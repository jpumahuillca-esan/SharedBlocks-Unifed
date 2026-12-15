<template>
  <div class="program-overview-editor">
    <!-- 1. Apariencia y líneas -->
    <div class="po-editor__section">
      <button type="button" class="po-editor__toggle" @click="toggleSection('appearance')">
        <span>Apariencia y líneas</span>
        <i :class="['las', openSection === 'appearance' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'appearance'" class="po-editor__body">
        <div class="mb-2" data-edit-target="backgroundVariant">
          <label class="form-label small fw-semibold mb-1">Fondo de la sección</label>
          <select v-model="localData.backgroundVariant" class="form-select form-select-sm">
            <option value="default">Blanco (por defecto)</option>
            <option value="light">Gris claro</option>
          </select>
        </div>

        <div class="form-check form-switch mb-2">
          <input id="po-title-rule" v-model="localData.showTitleRule" type="checkbox" class="form-check-input" />
          <label for="po-title-rule" class="form-check-label small">Línea roja bajo el título principal</label>
        </div>

        <div class="form-check form-switch mb-2">
          <input id="po-benefits-divider" v-model="localData.showBenefitsDivider" type="checkbox" class="form-check-input" />
          <label for="po-benefits-divider" class="form-check-label small">Línea divisoria sobre el mosaico</label>
        </div>

        <div class="form-check form-switch mb-2">
          <input id="po-rec-divider" v-model="localData.showRecognitionsDivider" type="checkbox" class="form-check-input" />
          <label for="po-rec-divider" class="form-check-label small">Línea divisoria sobre reconocimientos</label>
        </div>

        <div class="form-check form-switch">
          <input id="po-rec-rule" v-model="localData.showRecognitionsRule" type="checkbox" class="form-check-input" />
          <label for="po-rec-rule" class="form-check-label small">Línea roja bajo reconocimientos</label>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado e introducción -->
    <div class="po-editor__section">
      <button type="button" class="po-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado e introducción</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="po-editor__body">
        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          class="mb-2"
          label="Título"
          placeholder="Sobre el MBA"
        />

        <EditorTextarea
          v-model="localData.intro"
          data-edit-target="intro"
          label="Descripción introductoria (opcional)"
          :rows="2"
        />
      </div>
    </div>

    <!-- 3. Tabla informativa y botones -->
    <div class="po-editor__section">
      <button type="button" class="po-editor__toggle" @click="toggleSection('table')">
        <span>Tabla y botones ({{ localData.rows.length }})</span>
        <i :class="['las', openSection === 'table' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'table'" class="po-editor__body">
        <div class="form-check form-switch mb-2">
          <input id="po-show-table" v-model="localData.showTable" type="checkbox" class="form-check-input" />
          <label for="po-show-table" class="form-check-label small fw-semibold">Mostrar tabla de detalles</label>
        </div>

        <template v-if="localData.showTable">
          <div
            v-for="(row, index) in localData.rows"
            :key="row.id"
            class="po-row-editor"
          >
            <div class="d-flex align-items-center justify-content-between mb-1">
              <small class="text-muted fw-semibold">Fila {{ index + 1 }}</small>
              <button type="button" class="btn btn-sm btn-link text-danger p-0" @click="removeRow(index)">Quitar</button>
            </div>
            <EditorText v-model="row.label" :data-edit-target="`rows.${index}.label`" class="mb-2" label="Etiqueta" />
            <EditorText v-model="row.value" :data-edit-target="`rows.${index}.value`" label="Valor" />
          </div>

          <button type="button" class="btn btn-sm btn-outline-danger w-100 mb-3" @click="addRow">
            <i class="las la-plus me-1"></i> Agregar fila
          </button>
        </template>

        <hr class="my-2" />

        <div class="form-check form-switch mb-2">
          <input id="po-show-actions" v-model="localData.showActions" type="checkbox" class="form-check-input" />
          <label for="po-show-actions" class="form-check-label small fw-semibold">Mostrar botones</label>
        </div>

        <template v-if="localData.showActions">
          <EditorText v-model="localData.primaryCtaLabel" data-edit-target="primaryCtaLabel" class="mb-2" label="Botón principal" placeholder="Postular al MBA" />
          <EditorUrl v-model="localData.primaryCtaUrl" v-model:target="localData.primaryCtaTarget" :sections="availableSections" data-edit-target="primaryCtaUrl" class="mb-2" label="Destino botón principal" />
          <EditorText v-model="localData.secondaryCtaLabel" data-edit-target="secondaryCtaLabel" class="mb-2" label="Enlace secundario" placeholder="Descargar brochure" />
          <EditorUrl v-model="localData.secondaryCtaUrl" v-model:target="localData.secondaryCtaTarget" :sections="availableSections" data-edit-target="secondaryCtaUrl" label="Destino enlace secundario" />
        </template>
      </div>
    </div>

    <!-- 4. Mosaico de beneficios -->
    <div class="po-editor__section">
      <button type="button" class="po-editor__toggle" @click="toggleSection('mosaic')">
        <span>Mosaico ({{ localData.mosaicCells.length }})</span>
        <i :class="['las', openSection === 'mosaic' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'mosaic'" class="po-editor__body">
        <EditorText
          v-model="localData.benefitsTitle"
          data-edit-target="benefitsTitle"
          class="mb-2"
          label="Título de beneficios (opcional)"
          placeholder="Beneficios de la modalidad"
        />

        <CardAccordionItem
          v-for="(cell, index) in localData.mosaicCells"
          :key="cell.id"
          :edit-key="`mosaicCells.${index}`"
          :title="cell.type === 'image' ? `Imagen (${index + 1})` : cell.title || `Bloque ${index + 1}`"
          :index="index"
          :total="localData.mosaicCells.length"
          :open="openCellIndex === index"
          item-label="Celda"
          remove-label="Quitar celda"
          @toggle="toggleCell(index)"
          @move="moveCell(index, $event)"
          @remove="removeCell(index)"
        >
          <div class="mb-2">
            <label class="form-label">Tipo de celda</label>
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
              @select="selectImage(cell, 'image')"
              @update:focus-values="saveImageFocusProfiles(cell, $event)"
              @remove="resetCellImageExtras(cell)"
            />
          </template>

          <template v-else>
            <EditorBrandColor v-model="cell.bgColorToken" class="mb-2" label="Color de fondo" />
            <EditorIcon v-model="cell.icon" class="mb-2" label="Ícono" :optional="false" />
            <EditorText v-model="cell.title" data-edit-target=".title" class="mb-2" label="Título" />
            <EditorTextarea v-model="cell.description" data-edit-target=".description" label="Descripción" :rows="2" />
          </template>
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1 mb-3" @click="addCell">
          <i class="las la-plus me-1"></i> Agregar celda al mosaico
        </button>

        <EditorTextarea
          v-model="localData.mosaicFootnote"
          data-edit-target="mosaicFootnote"
          label="Nota al pie del mosaico (opcional)"
          placeholder="(*) Para la convalidación de cursos..."
          :rows="3"
        />
      </div>
    </div>

    <!-- 5. Reconocimientos -->
    <div class="po-editor__section">
      <button type="button" class="po-editor__toggle" @click="toggleSection('recognitions')">
        <span>Reconocimientos ({{ localData.recognitions.length }})</span>
        <i :class="['las', openSection === 'recognitions' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'recognitions'" class="po-editor__body">
        <EditorText
          v-model="localData.recognitionsTitle"
          data-edit-target="recognitionsTitle"
          class="mb-2"
          label="Título de reconocimientos (opcional)"
          placeholder="Reconocido por QS en 2026"
        />

        <div
          v-for="(logo, index) in localData.recognitions"
          :key="logo.id"
          :data-edit-target="`recognitions.${index}`"
          class="po-row-editor"
        >
          <div class="d-flex align-items-center justify-content-between mb-1">
            <small class="text-muted fw-semibold">Logo {{ index + 1 }}</small>
            <button type="button" class="btn btn-sm btn-link text-danger p-0" @click="removeLogo(index)">Quitar</button>
          </div>
          <EditorImage
            v-model="logo.image"
            v-model:alt="logo.imageAlt"
            fit="contain"
            noun="logo"
            :height="64"
            alt-label="Texto alternativo / Nombre"
            label="Imagen del logo"
            @select="selectImage(logo, 'image')"
          />
        </div>

        <button type="button" class="btn btn-sm btn-outline-danger w-100" @click="addLogo">
          <i class="las la-plus me-1"></i> Agregar reconocimiento
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, watch } from 'vue';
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
  createProgramOverviewLogo,
  createProgramOverviewMosaicCell,
  createProgramOverviewRow,
  normalizeProgramOverviewData,
  type ProgramOverviewData,
  type ProgramOverviewMosaicCell,
} from './shared/types';

type SectionKey = 'appearance' | 'header' | 'table' | 'mosaic' | 'recognitions';

const props = defineProps<{
  modelValue?: Partial<ProgramOverviewData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramOverviewData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeProgramOverviewData(props.modelValue));
const openSection = ref<SectionKey | null>('header');
const openCellIndex = ref<number | null>(null);
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const cellFocusModes = createImageFocusModes({
  web: '1 / 1',
  tablet: '1 / 1',
  mobile: '4 / 3',
});

const selectImage = (item: any, field: string) => {
  emit('select-image', { item, field });
};

const resetCellImageExtras = (cell: ProgramOverviewMosaicCell) => {
  cell.imageAlt = '';
  cell.imageFocusX = 50;
  cell.imageFocusY = 50;
  cell.imageFocusProfiles = normalizeImageFocusProfiles();
};

const addRow = () => localData.value.rows.push(createProgramOverviewRow());
const removeRow = (index: number) => localData.value.rows.splice(index, 1);

const toggleCell = (index: number) => {
  openCellIndex.value = openCellIndex.value === index ? null : index;
};

const addCell = () => {
  localData.value.mosaicCells.push(createProgramOverviewMosaicCell());
  openCellIndex.value = localData.value.mosaicCells.length - 1;
};

const removeCell = (index: number) => {
  localData.value.mosaicCells.splice(index, 1);
  if (openCellIndex.value === index) openCellIndex.value = null;
  else if (openCellIndex.value !== null && openCellIndex.value > index) openCellIndex.value -= 1;
};

const moveCell = (index: number, delta: number) => {
  const target = index + delta;
  const list = localData.value.mosaicCells;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
  if (openCellIndex.value === index) openCellIndex.value = target;
  else if (openCellIndex.value === target) openCellIndex.value = index;
};

const addLogo = () => localData.value.recognitions.push(createProgramOverviewLogo());
const removeLogo = (index: number) => localData.value.recognitions.splice(index, 1);

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (req.path === 'backgroundVariant') openSection.value = 'appearance';
    else if (req.path === 'title' || req.path === 'intro') openSection.value = 'header';
    else if (req.path.startsWith('rows') || req.path.startsWith('primaryCta') || req.path.startsWith('secondaryCta')) {
      openSection.value = 'table';
    } else if (req.path === 'benefitsTitle' || req.path === 'mosaicFootnote' || req.path.startsWith('mosaicCells')) {
      openSection.value = 'mosaic';
    } else if (req.path.startsWith('recognitions')) {
      openSection.value = 'recognitions';
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    if (!value) return;
    const normalized = normalizeProgramOverviewData(value);
    if (JSON.stringify(normalized) === JSON.stringify(localData.value)) return;
    localData.value = normalized;
  },
  { deep: true },
);

watch(
  localData,
  (value) => emit('update:modelValue', JSON.parse(JSON.stringify(value))),
  { deep: true },
);
</script>

<style scoped>
.program-overview-editor { display: flex; flex-direction: column; gap: 8px; }
.po-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.po-editor__toggle {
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
.po-editor__toggle:hover { background: #eef1f4; }
.po-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.po-row-editor {
  padding: 8px;
  margin-bottom: 8px;
  border: 1px solid #e2e6ec;
  border-radius: 6px;
  background: #f8fafc;
}
</style>
