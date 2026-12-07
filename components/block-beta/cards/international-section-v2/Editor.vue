<template>
  <div class="isv2-editor">
    <!-- 1. Apariencia -->
    <div class="isv2-editor__section">
      <button type="button" class="isv2-editor__section-toggle" @click="toggleSection('design')">
        <span>Apariencia</span>
        <i :class="['las', openSection === 'design' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'design'" class="isv2-editor__section-body">
        <EditorBrandColor v-model="localData.backgroundToken" data-edit-target="backgroundToken" label="Fondo de la sección" />
      </div>
    </div>

    <!-- 2. Encabezado y descripción -->
    <div class="isv2-editor__section">
      <button type="button" class="isv2-editor__section-toggle" @click="toggleSection('header')">
        <span>Encabezado y descripción</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="isv2-editor__section-body">
        <EditorText v-model="localData.eyebrow" data-edit-target="eyebrow" label="Antetítulo (opcional)" placeholder="Internacionalización" class="mb-2" />
        <EditorText v-model="localData.title" data-edit-target="title" label="Título" placeholder="Estudia un año de tu carrera en otro país" class="mb-2" />
        <label class="form-label small fw-semibold mb-1">Descripción</label>
        <div class="isv2-editor__toolbar mb-1">
          <button type="button" class="btn btn-sm btn-light" aria-label="Negrita" title="Negrita (Ctrl + B)" @mousedown.prevent="formatBold"><strong>B</strong></button>
          <span class="small text-muted">Ctrl + B para negrita</span>
        </div>
        <div
          ref="descriptionEditor"
          class="form-control form-control-sm isv2-editor__richtext"
          contenteditable="true"
          role="textbox"
          aria-multiline="true"
          aria-label="Descripción enriquecida"
          data-edit-target="description"
          @input="updateDescription"
          @keydown.ctrl.b.prevent="formatBold"
        ></div>
      </div>
    </div>

    <!-- 3. Imagen -->
    <div class="isv2-editor__section">
      <button type="button" class="isv2-editor__section-toggle" @click="toggleSection('image')">
        <span>Imagen</span>
        <i :class="['las', openSection === 'image' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'image'" class="isv2-editor__section-body">
        <EditorImage
          v-model="localData.image"
          v-model:alt="localData.imageAlt"
          label="Imagen de la sección"
          noun="imagen"
          alt-label="Texto alternativo de la imagen"
          alt-placeholder="Estudiante en un programa internacional"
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

    <!-- 4. Programas / Ítems -->
    <div class="isv2-editor__section">
      <button type="button" class="isv2-editor__section-toggle" @click="toggleSection('rows')">
        <span>Ítems ({{ localData.rows.length }}/{{ MAX_INTERNATIONAL_ROWS }})</span>
        <i :class="['las', openSection === 'rows' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'rows'" class="isv2-editor__section-body">
        <div class="mb-2" data-edit-target="rowsLayout">
          <label class="form-label small fw-semibold mb-1">Distribución de ítems</label>
          <select v-model="localData.rowsLayout" class="form-select form-select-sm">
            <option value="rows">Filas apiladas (título + descripción)</option>
            <option value="grid-2">Grilla de 2 columnas</option>
          </select>
        </div>
        <CardAccordionItem
          v-for="(row, index) in localData.rows"
          :key="row.id"
          :edit-key="`rows.${index}`"
          :title="row.title || `Ítem ${index + 1}`"
          :index="index"
          :total="localData.rows.length"
          :open="openIndex === index"
          item-label="Ítem"
          @toggle="openIndex = openIndex === index ? null : index"
          @move="moveRow(index, $event)"
          @remove="removeRow(index)"
        >
          <EditorText v-model="row.title" data-edit-target=".title" label="Título" class="mb-2" />
          <RichTextField
            v-model="row.text"
            data-edit-target=".text"
            :label="localData.rowsLayout === 'grid-2' ? 'Descripción (opcional)' : 'Descripción'"
            hint="Ctrl + B para negrita."
          />
        </CardAccordionItem>
        <button
          type="button"
          class="btn btn-sm btn-outline-danger w-100 mt-1"
          :disabled="localData.rows.length >= MAX_INTERNATIONAL_ROWS"
          @click="addRow"
        >
          <i class="las la-plus me-1"></i> Agregar ítem
        </button>
      </div>
    </div>

    <!-- 5. Botón (opcional) -->
    <div class="isv2-editor__section">
      <button type="button" class="isv2-editor__section-toggle" @click="toggleSection('button')">
        <span>Botón (opcional)</span>
        <i :class="['las', openSection === 'button' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'button'" class="isv2-editor__section-body">
        <EditorText v-model="localData.buttonText" data-edit-target="buttonText" label="Texto del botón" placeholder="Dejar vacío para ocultar" class="mb-2" />
        <EditorUrl v-model="localData.buttonLink" v-model:target="localData.buttonTarget" :sections="availableSections" data-edit-target="buttonLink" label="Enlace del botón" class="mb-2" />
        <div data-edit-target="buttonAlign">
          <label class="form-label small fw-semibold mb-1">Alineación del botón</label>
          <select v-model="localData.buttonAlign" class="form-select form-select-sm">
            <option value="left">Izquierda</option>
            <option value="center">Centro</option>
            <option value="right">Derecha</option>
          </select>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, nextTick, ref, watch } from 'vue';
import EditorBrandColor from '../../../editor-beta/EditorBrandColor/EditorBrandColor.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import RichTextField from './RichTextField.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import { createImageFocusModes, normalizeImageFocusProfiles, saveImageFocusProfiles } from '../../../../helpers/imageFocus';
import { createInternationalRow, MAX_INTERNATIONAL_ROWS, normalizeInternationalSection, type InternationalSectionData } from './shared/types';

type EditorSectionKey = 'design' | 'header' | 'image' | 'rows' | 'button';

const props = defineProps<{ modelValue?: Partial<InternationalSectionData>; availableSections?: Array<{ id: string; title?: string }> }>();
const emit = defineEmits<{ (event: 'update:modelValue', value: InternationalSectionData): void; (event: 'select-image', payload: { item: any; field: string }): void }>();

const localData = ref(normalizeInternationalSection(props.modelValue));
const openSection = ref<EditorSectionKey | null>('header');
const openIndex = ref<number | null>(0);
const descriptionEditor = ref<HTMLElement | null>(null);
const imageFocusModes = createImageFocusModes('840 / 292');
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: EditorSectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const resetImageExtras = () => {
  localData.value.imageAlt = '';
  localData.value.imageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};
const syncDescriptionEditor = async () => {
  await nextTick();
  if (descriptionEditor.value && descriptionEditor.value.innerHTML !== localData.value.description) {
    if (document.activeElement !== descriptionEditor.value) {
      descriptionEditor.value.innerHTML = localData.value.description;
    }
  }
};
const updateDescription = () => {
  localData.value.description = descriptionEditor.value?.innerHTML ?? '';
};
const formatBold = () => {
  descriptionEditor.value?.focus();
  document.execCommand('bold');
  updateDescription();
};
const addRow = () => {
  if (localData.value.rows.length >= MAX_INTERNATIONAL_ROWS) return;
  localData.value.rows.push(createInternationalRow(localData.value.rows.length));
  openIndex.value = localData.value.rows.length - 1;
};
const removeRow = (index: number) => {
  localData.value.rows.splice(index, 1);
  if (openIndex.value === index) openIndex.value = null;
  else if (openIndex.value !== null && openIndex.value > index) openIndex.value -= 1;
};
const moveRow = (index: number, delta: -1 | 1) => {
  const target = index + delta;
  if (target < 0 || target >= localData.value.rows.length) return;
  [localData.value.rows[index], localData.value.rows[target]] = [localData.value.rows[target], localData.value.rows[index]];
  if (openIndex.value === index) openIndex.value = target;
  else if (openIndex.value === target) openIndex.value = index;
};

watch(() => editFocus?.value, (req) => {
  if (!req?.path) return;
  if (req.path === 'backgroundToken') openSection.value = 'design';
  else if (['eyebrow', 'title', 'description'].includes(req.path)) openSection.value = 'header';
  else if (req.path === 'image' || req.path === 'imageAlt') openSection.value = 'image';
  else if (req.path === 'rowsLayout' || req.path.startsWith('rows')) openSection.value = 'rows';
  else if (req.path.startsWith('button')) openSection.value = 'button';
}, { immediate: true });

watch(() => props.modelValue, (value) => {
  const next = normalizeInternationalSection(value);
  if (JSON.stringify(next) !== JSON.stringify(localData.value)) localData.value = next;
}, { deep: true });
watch([() => localData.value.description, descriptionEditor], syncDescriptionEditor, { immediate: true });
watch(localData, (value) => emit('update:modelValue', JSON.parse(JSON.stringify(value))), { deep: true });
</script>

<style scoped>
.isv2-editor { display: flex; flex-direction: column; gap: 8px; }
.isv2-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.isv2-editor__section-toggle {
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
.isv2-editor__section-toggle:hover { background: #eef1f4; }
.isv2-editor__section-body { padding: 12px; border-top: 1px solid #dee2e6; }
.isv2-editor__toolbar { display: flex; align-items: center; gap: 8px; }
.isv2-editor__richtext { min-height: 80px; overflow-y: auto; }
.isv2-editor__richtext:focus { border-color: #86b7fe; outline: 0; box-shadow: 0 0 0 .15rem rgba(13, 110, 253, .15); }
</style>
