<template>
  <div class="program-investment-editor">
    <!-- 1. Apariencia y líneas -->
    <div class="pi-editor__section">
      <button type="button" class="pi-editor__toggle" @click="toggleSection('appearance')">
        <span>Apariencia y separadores</span>
        <i :class="['las', openSection === 'appearance' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'appearance'" class="pi-editor__body">
        <div class="mb-2" data-edit-target="backgroundVariant">
          <label class="form-label small fw-semibold mb-1">Fondo de la sección</label>
          <select v-model="localData.backgroundVariant" class="form-select form-select-sm">
            <option value="default">Blanco (por defecto)</option>
            <option value="light">Gris claro</option>
          </select>
        </div>

        <div class="form-check form-switch mb-2">
          <input id="pi-title-rule" v-model="localData.showTitleRule" type="checkbox" class="form-check-input" />
          <label for="pi-title-rule" class="form-check-label small">Línea roja bajo el título principal</label>
        </div>

        <div class="form-check form-switch">
          <input id="pi-dividers" v-model="localData.showDividers" type="checkbox" class="form-check-input" />
          <label for="pi-dividers" class="form-check-label small">Líneas divisorias entre subsecciones</label>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado -->
    <div class="pi-editor__section">
      <button type="button" class="pi-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="pi-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Eyebrow (opcional)"
        />

        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          label="Título principal"
          placeholder="Inversión y admisión"
        />
      </div>
    </div>

    <!-- 3. Financiamiento y Valor del Programa -->
    <div class="pi-editor__section">
      <button type="button" class="pi-editor__toggle" @click="toggleSection('investment')">
        <span>Financiamiento y valor</span>
        <i :class="['las', openSection === 'investment' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'investment'" class="pi-editor__body">
        <EditorText
          v-model="localData.financingTitle"
          data-edit-target="financingTitle"
          class="mb-2"
          label="Título columna izquierda"
          placeholder="Financiamiento"
        />

        <div class="mb-3" data-edit-target="financingContent">
          <label class="form-label small fw-semibold mb-1">Detalle de financiamiento</label>
          <QuillEditor
            v-model:content="localData.financingContent"
            content-type="html"
            theme="snow"
            :toolbar="toolbar"
          />
        </div>

        <hr class="my-2" />

        <EditorText
          v-model="localData.priceTitle"
          data-edit-target="priceTitle"
          class="mb-2"
          label="Título columna derecha"
          placeholder="Valor del Programa"
        />

        <EditorText
          v-model="localData.priceAmount"
          data-edit-target="priceAmount"
          class="mb-2"
          label="Monto destacado"
          placeholder="S/ 18,500"
        />

        <EditorText
          v-model="localData.priceNote"
          data-edit-target="priceNote"
          label="Nota / descuento al contado (opcional)"
          placeholder="5 % de descuento por pago al contado"
        />
      </div>
    </div>

    <!-- 4. Admisión y Proceso -->
    <div class="pi-editor__section">
      <button type="button" class="pi-editor__toggle" @click="toggleSection('admission')">
        <span>Admisión y proceso</span>
        <i :class="['las', openSection === 'admission' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'admission'" class="pi-editor__body">
        <EditorText
          v-model="localData.admissionTitle"
          data-edit-target="admissionTitle"
          class="mb-2"
          label="Título columna izquierda"
          placeholder="Admisión"
        />

        <div class="mb-2" data-edit-target="admissionContent">
          <label class="form-label small fw-semibold mb-1">Requisitos / texto de admisión</label>
          <QuillEditor
            v-model:content="localData.admissionContent"
            content-type="html"
            theme="snow"
            :toolbar="toolbar"
          />
        </div>

        <EditorText
          v-model="localData.admissionLinkLabel"
          data-edit-target="admissionLinkLabel"
          class="mb-2"
          label="Enlace de requisitos (opcional)"
          placeholder="Conoce los requisitos"
        />

        <template v-if="localData.admissionLinkLabel">
          <EditorUrl
            v-model="localData.admissionLinkUrl"
            v-model:target="localData.admissionLinkTarget"
            :sections="availableSections"
            class="mb-2"
            label="Destino del enlace"
          />

          <div class="form-check form-switch mb-3">
            <input id="pi-admission-icon" v-model="localData.admissionShowLinkIcon" type="checkbox" class="form-check-input" />
            <label for="pi-admission-icon" class="form-check-label small">Mostrar flecha derecha</label>
          </div>
        </template>

        <hr class="my-2" />

        <EditorText
          v-model="localData.processTitle"
          data-edit-target="processTitle"
          class="mb-2"
          label="Título columna derecha"
          placeholder="Proceso de admisión:"
        />

        <div data-edit-target="processContent">
          <label class="form-label small fw-semibold mb-1">Pasos del proceso</label>
          <QuillEditor
            v-model:content="localData.processContent"
            content-type="html"
            theme="snow"
            :toolbar="toolbar"
          />
        </div>
      </div>
    </div>

    <!-- 5. Descuentos y convenios -->
    <div class="pi-editor__section">
      <button type="button" class="pi-editor__toggle" @click="toggleSection('discounts')">
        <span>Descuentos y convenios</span>
        <i :class="['las', openSection === 'discounts' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'discounts'" class="pi-editor__body">
        <EditorText
          v-model="localData.discountsTitle"
          data-edit-target="discountsTitle"
          class="mb-2"
          label="Título de descuentos"
          placeholder="Descuentos y convenios"
        />

        <div class="mb-2" data-edit-target="discountsContent">
          <label class="form-label small fw-semibold mb-1">Lista o descripción</label>
          <QuillEditor
            v-model:content="localData.discountsContent"
            content-type="html"
            theme="snow"
            :toolbar="toolbar"
          />
        </div>

        <EditorTextarea
          v-model="localData.discountsNote"
          data-edit-target="discountsNote"
          label="Texto de cierre (opcional)"
          :rows="2"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, watch } from 'vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  normalizeProgramInvestmentData,
  type ProgramInvestmentData,
} from './shared/types';

type SectionKey = 'appearance' | 'header' | 'investment' | 'admission' | 'discounts';

const props = defineProps<{
  modelValue?: Partial<ProgramInvestmentData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramInvestmentData): void;
}>();

const toolbar = [['bold', 'italic'], [{ list: 'bullet' }, { list: 'ordered' }], ['clean']];
const localData = ref(normalizeProgramInvestmentData(props.modelValue));
const openSection = ref<SectionKey | null>('investment');
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (req.path === 'backgroundVariant') {
      openSection.value = 'appearance';
    } else if (['eyebrow', 'title'].includes(req.path)) {
      openSection.value = 'header';
    } else if (
      ['financingTitle', 'financingContent', 'priceTitle', 'priceAmount', 'priceNote'].includes(req.path)
    ) {
      openSection.value = 'investment';
    } else if (
      ['admissionTitle', 'admissionContent', 'admissionLinkLabel', 'processTitle', 'processContent'].includes(req.path)
    ) {
      openSection.value = 'admission';
    } else if (['discountsTitle', 'discountsContent', 'discountsNote'].includes(req.path)) {
      openSection.value = 'discounts';
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeProgramInvestmentData(value);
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
.program-investment-editor { display: flex; flex-direction: column; gap: 8px; }
.pi-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.pi-editor__toggle {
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
.pi-editor__toggle:hover { background: #eef1f4; }
.pi-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.program-investment-editor :deep(.ql-container) { min-height: 76px; font-size: 14px; }
</style>
