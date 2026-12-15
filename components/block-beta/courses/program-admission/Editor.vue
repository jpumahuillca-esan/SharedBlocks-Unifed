<template>
  <div class="pa-editor">
    <!-- 1. Estilos y líneas -->
    <div class="pa-editor__section">
      <button type="button" class="pa-editor__toggle" @click="toggleSection('styles')">
        <span class="pa-editor__toggle-title">Estilos y líneas</span>
        <span class="pa-editor__toggle-meta">
          <i :class="['las', openSection === 'styles' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'styles'" class="pa-editor__body">
        <EditorBrandColor
          v-model="localData.backgroundToken"
          include-surfaces
          data-edit-target="backgroundToken"
          label="Fondo de la sección"
          class="mb-3"
        />

        <div class="d-flex flex-column gap-2">
          <div class="form-check form-switch mb-0">
            <input
              id="pa-show-title-rule"
              v-model="localData.showTitleRule"
              type="checkbox"
              class="form-check-input"
            />
            <label for="pa-show-title-rule" class="form-check-label small fw-semibold">
              Línea roja bajo el título
            </label>
          </div>

          <div class="form-check form-switch mb-0">
            <input
              id="pa-show-bottom-border"
              v-model="localData.showBottomBorder"
              type="checkbox"
              class="form-check-input"
            />
            <label for="pa-show-bottom-border" class="form-check-label small fw-semibold">
              Línea divisoria al final del bloque
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado -->
    <div class="pa-editor__section">
      <button type="button" class="pa-editor__toggle" @click="toggleSection('header')">
        <span class="pa-editor__toggle-title">Encabezado</span>
        <span class="pa-editor__toggle-meta">
          <span class="badge text-bg-light border">{{ headerBadge }}</span>
          <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'header'" class="pa-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Antetítulo (opcional)"
          placeholder="Ej. PADE Internacional"
        />
        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          class="mb-2"
          label="Título de la sección"
          placeholder="Admisión"
        />
        <EditorTextarea
          v-model="localData.description"
          data-edit-target="description"
          label="Descripción introductoria (opcional)"
          :rows="2"
          placeholder="Dejar vacío para ocultar"
        />
      </div>
    </div>

    <!-- 3. Filas de requisitos / admisión -->
    <div class="pa-editor__section">
      <button type="button" class="pa-editor__toggle" @click="toggleSection('items')">
        <span class="pa-editor__toggle-title">Filas de contenido</span>
        <span class="pa-editor__toggle-meta">
          <span class="badge bg-secondary">{{ localData.items.length }} / {{ MAX_PROGRAM_ADMISSION_ROWS }}</span>
          <i :class="['las', openSection === 'items' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'items'" class="pa-editor__body">
        <CardAccordionItem
          v-for="(item, index) in localData.items"
          :key="item.id"
          :edit-key="`items.${index}`"
          :title="item.title || `Fila ${index + 1}`"
          :index="index"
          :total="localData.items.length"
          :open="openItemIndex === index"
          item-label="Fila"
          @toggle="openItemIndex = openItemIndex === index ? null : index"
          @move="moveItem(index, $event)"
          @remove="removeItem(index)"
        >
          <EditorText
            v-model="item.title"
            data-edit-target=".title"
            class="mb-2"
            label="Título izquierdo"
            placeholder="Ej. Requisitos"
          />

          <EditorText
            v-model="item.badge"
            data-edit-target=".badge"
            class="mb-3"
            label="Etiqueta / Badge bajo el título (opcional)"
            placeholder="Dejar vacío para ocultar"
          />

          <div class="mb-3" data-edit-target=".body">
            <label class="form-label small fw-semibold mb-1">Texto principal</label>
            <QuillEditor
              v-if="openItemIndex === index"
              v-model:content="item.body"
              content-type="html"
              theme="snow"
              :toolbar="toolbar"
            />
          </div>

          <EditorTextarea
            v-model="item.note"
            data-edit-target=".note"
            class="mb-3"
            label="Notas secundarias (opcional)"
            :rows="3"
            placeholder="Notas&#10;(1) ..."
          />

          <div class="pa-editor__subcard">
            <EditorText
              v-model="item.linkLabel"
              data-edit-target=".linkLabel"
              class="mb-2"
              label="Enlace adicional (opcional)"
              placeholder="Dejar vacío para ocultar"
            />
            <EditorUrl
              v-if="item.linkLabel.trim()"
              v-model="item.linkUrl"
              v-model:target="item.linkTarget"
              :sections="availableSections"
              data-edit-target=".linkUrl"
              label="Destino del enlace"
            />
          </div>
        </CardAccordionItem>

        <button
          type="button"
          class="btn btn-sm btn-outline-danger w-100 mt-1"
          :disabled="localData.items.length >= MAX_PROGRAM_ADMISSION_ROWS"
          @click="addItem"
        >
          <i class="las la-plus me-1"></i>
          {{ localData.items.length >= MAX_PROGRAM_ADMISSION_ROWS ? `Máximo ${MAX_PROGRAM_ADMISSION_ROWS} filas` : 'Agregar fila' }}
        </button>
      </div>
    </div>

    <!-- 4. Botón final (opcional) -->
    <div class="pa-editor__section">
      <button type="button" class="pa-editor__toggle" @click="toggleSection('cta')">
        <span class="pa-editor__toggle-title">Botón final (opcional)</span>
        <span class="pa-editor__toggle-meta">
          <span class="badge" :class="hasCta ? 'bg-success-subtle text-success-emphasis' : 'text-bg-light border'">
            {{ hasCta ? 'Activo' : 'Oculto' }}
          </span>
          <i :class="['las', openSection === 'cta' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'cta'" class="pa-editor__body">
        <EditorText
          v-model="localData.ctaLabel"
          data-edit-target="ctaLabel"
          class="mb-2"
          label="Texto del botón / enlace (opcional)"
          placeholder="Ej. Postula ahora"
          hint="Déjalo vacío para mantener el diseño sin botón final."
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
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorBrandColor from '../../../editor-beta/EditorBrandColor/EditorBrandColor.vue';
import EditorIcon from '../../../editor-beta/EditorIcon/EditorIcon.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  MAX_PROGRAM_ADMISSION_ROWS,
  createProgramAdmissionRow,
  normalizeProgramAdmissionData,
  type ProgramAdmissionData,
} from './shared/types';

type SectionKey = 'styles' | 'header' | 'items' | 'cta';

const props = defineProps<{
  modelValue?: Partial<ProgramAdmissionData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramAdmissionData): void;
}>();

const toolbar = [['bold', 'italic'], [{ list: 'ordered' }, { list: 'bullet' }], ['clean']];
const localData = ref(normalizeProgramAdmissionData(props.modelValue));
const openSection = ref<SectionKey | null>('items');
const openItemIndex = ref<number | null>(0);
const editFocus = inject(EDIT_FOCUS_KEY, null);

const headerBadge = computed(() => {
  const title = localData.value.title.trim();
  if (!title) return 'Sin título';
  return title.length > 20 ? `${title.slice(0, 20)}…` : title;
});

const hasCta = computed(() => Boolean(localData.value.ctaLabel.trim()));

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const addItem = () => {
  if (localData.value.items.length >= MAX_PROGRAM_ADMISSION_ROWS) return;
  localData.value.items.push(createProgramAdmissionRow());
  openItemIndex.value = localData.value.items.length - 1;
};

const removeItem = (index: number) => {
  localData.value.items.splice(index, 1);
  if (openItemIndex.value === index) openItemIndex.value = null;
  else if (openItemIndex.value !== null && openItemIndex.value > index) openItemIndex.value -= 1;
};

const moveItem = (index: number, delta: number) => {
  const target = index + delta;
  const list = localData.value.items;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
  if (openItemIndex.value === index) openItemIndex.value = target;
  else if (openItemIndex.value === target) openItemIndex.value = index;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (['backgroundToken', 'showTitleRule', 'showBottomBorder'].includes(req.path)) {
      openSection.value = 'styles';
    } else if (['eyebrow', 'title', 'description'].includes(req.path)) {
      openSection.value = 'header';
    } else if (req.path.startsWith('items.')) {
      openSection.value = 'items';
      const idx = Number(req.path.split('.')[1]);
      if (Number.isInteger(idx)) openItemIndex.value = idx;
    } else if (['ctaLabel', 'ctaUrl', 'ctaIcon'].includes(req.path)) {
      openSection.value = 'cta';
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeProgramAdmissionData(value);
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
.pa-editor { display: flex; flex-direction: column; gap: 8px; }
.pa-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.pa-editor__toggle {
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
.pa-editor__toggle:hover { background: #eef1f4; }
.pa-editor__toggle-title { text-align: left; }
.pa-editor__toggle-meta { display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; }
.pa-editor__toggle-meta .badge { font-size: 10px; font-weight: 600; text-transform: none; letter-spacing: 0; }
.pa-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.pa-editor__subcard { padding: 10px; border: 1px solid #e9ecef; border-radius: 6px; background: #f8f9fb; }
.pa-editor :deep(.ql-container) { min-height: 110px; font-size: 14px; }
</style>
