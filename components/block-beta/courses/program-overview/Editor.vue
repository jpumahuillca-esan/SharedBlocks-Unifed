<template>
  <div class="program-overview-editor">
    <h6 class="fw-bold small text-uppercase mb-2">Sobre el programa</h6>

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
      class="mb-3"
      label="Descripción introductoria"
      :rows="2"
    />

    <div class="d-flex align-items-center justify-content-between mb-2">
      <span class="fw-semibold small">Filas de la tabla</span>
      <span class="badge bg-secondary">{{ localData.rows.length }}</span>
    </div>

    <div
      v-for="(row, index) in localData.rows"
      :key="row.id"
      class="po-row-editor"
    >
      <div class="d-flex align-items-center justify-content-between mb-1">
        <small class="text-muted fw-semibold">Fila {{ index + 1 }}</small>
        <button
          type="button"
          class="btn btn-sm btn-link text-danger p-0"
          @click="removeRow(index)"
        >
          Quitar
        </button>
      </div>
      <EditorText
        v-model="row.label"
        :data-edit-target="`rows.${index}.label`"
        class="mb-2"
        label="Etiqueta"
      />
      <EditorText
        v-model="row.value"
        :data-edit-target="`rows.${index}.value`"
        label="Valor"
      />
    </div>

    <button type="button" class="btn btn-sm btn-outline-danger w-100 mb-3" @click="addRow">
      <i class="las la-plus me-1"></i> Agregar fila
    </button>

    <EditorText
      v-model="localData.primaryCtaLabel"
      data-edit-target="primaryCtaLabel"
      class="mb-2"
      label="Botón principal"
      placeholder="Postular al MBA"
    />
    <EditorUrl
      v-model="localData.primaryCtaUrl"
      v-model:target="localData.primaryCtaTarget"
      data-edit-target="primaryCtaUrl"
      class="mb-2"
      label="Destino botón principal"
    />

    <EditorText
      v-model="localData.secondaryCtaLabel"
      data-edit-target="secondaryCtaLabel"
      class="mb-2"
      label="Enlace secundario"
      placeholder="Descargar brochure"
    />
    <EditorUrl
      v-model="localData.secondaryCtaUrl"
      v-model:target="localData.secondaryCtaTarget"
      data-edit-target="secondaryCtaUrl"
      class="mb-3"
      label="Destino enlace secundario"
    />

    <hr />

    <h6 class="fw-bold small text-uppercase mb-2">Beneficios (Mosaico)</h6>

    <EditorText
      v-model="localData.benefitsTitle"
      data-edit-target="benefitsTitle"
      class="mb-2"
      label="Título de beneficios"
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
        <EditorBrandColor
          v-model="cell.bgColorToken"
          class="mb-2"
          label="Color de fondo"
        />
        <EditorIcon
          v-model="cell.icon"
          class="mb-2"
          label="Ícono"
          :optional="false"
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

    <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1 mb-3" @click="addCell">
      <i class="las la-plus me-1"></i> Agregar celda al mosaico
    </button>

    <hr />

    <h6 class="fw-bold small text-uppercase mb-2">Reconocimientos (opcional)</h6>

    <EditorText
      v-model="localData.recognitionsTitle"
      data-edit-target="recognitionsTitle"
      class="mb-2"
      label="Título de reconocimientos"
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
        <button
          type="button"
          class="btn btn-sm btn-link text-danger p-0"
          @click="removeLogo(index)"
        >
          Quitar
        </button>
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
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorBrandColor from '../../../editor-beta/EditorBrandColor/EditorBrandColor.vue';
import EditorIcon from '../../../editor-beta/EditorIcon/EditorIcon.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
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

const props = defineProps<{
  modelValue?: Partial<ProgramOverviewData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramOverviewData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const localData = ref(normalizeProgramOverviewData(props.modelValue));
const openCellIndex = ref<number | null>(null);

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
.po-row-editor {
  padding: 8px;
  margin-bottom: 8px;
  border: 1px solid #e2e6ec;
  border-radius: 6px;
  background: #f8fafc;
}
</style>
