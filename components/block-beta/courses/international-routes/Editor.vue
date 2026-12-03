<template>
  <div class="international-routes-editor">
    <h6 class="fw-bold small text-uppercase mb-2">Encabezado</h6>

    <EditorText
      v-model="localData.eyebrow"
      data-edit-target="eyebrow"
      class="mb-2"
      label="Antetítulo"
      placeholder="Diseña tu MBA"
    />

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título de la sección"
      placeholder="Cuatro rutas internacionales"
    />

    <EditorTextarea
      v-model="localData.subtitle"
      data-edit-target="subtitle"
      class="mb-3"
      label="Descripción"
      :rows="2"
      placeholder="Elige el nivel de internacionalización que se adapta a tu perfil y objetivos profesionales."
    />

    <hr />

    <div class="d-flex align-items-center justify-content-between mb-1">
      <h6 class="fw-bold small text-uppercase m-0">Rutas (Pestañas)</h6>
      <span class="badge bg-secondary">{{ localData.tabs.length }}</span>
    </div>
    <p class="ir-hint">
      Configura cada pestaña y los pasos de su línea de tiempo.
    </p>

    <div v-if="localData.tabs.length" class="mb-3">
      <label class="form-label">Ruta activa por defecto</label>
      <select v-model.number="localData.defaultTabIndex" class="form-select form-select-sm">
        <option
          v-for="(tab, idx) in localData.tabs"
          :key="tab.id"
          :value="idx"
        >
          {{ tab.tabLabel || `Ruta ${idx + 1}` }}
        </option>
      </select>
    </div>

    <CardAccordionItem
      v-for="(tab, tabIndex) in localData.tabs"
      :key="tab.id"
      :edit-key="`tabs.${tabIndex}`"
      :title="tab.tabLabel || `Ruta ${tabIndex + 1}`"
      :index="tabIndex"
      :total="localData.tabs.length"
      :open="openTabIndex === tabIndex"
      item-label="Ruta"
      remove-label="Quitar ruta"
      @toggle="toggleTab(tabIndex)"
      @move="moveTab(tabIndex, $event)"
      @remove="removeTab(tabIndex)"
    >
      <EditorText
        v-model="tab.tabLabel"
        data-edit-target=".tabLabel"
        class="mb-2"
        label="Texto de la pestaña"
        placeholder="Global Foundations"
      />

      <EditorText
        v-model="tab.cardTitle"
        data-edit-target=".cardTitle"
        class="mb-2"
        label="Título de la tarjeta"
        placeholder="Global Foundations"
      />

      <EditorTextarea
        v-model="tab.cardDescription"
        data-edit-target=".cardDescription"
        class="mb-3"
        label="Descripción de la ruta"
        :rows="3"
        placeholder="Describe en qué consiste esta ruta..."
      />

      <div class="d-flex align-items-center justify-content-between mb-2">
        <span class="fw-semibold small">Pasos de la línea de tiempo</span>
        <span class="badge bg-secondary">{{ tab.steps.length }}</span>
      </div>

      <div
        v-for="(step, stepIndex) in tab.steps"
        :key="step.id"
        class="ir-step-editor"
      >
        <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
          <small class="text-muted fw-semibold">Paso {{ stepIndex + 1 }}</small>
          <div class="d-flex align-items-center gap-1">
            <button
              type="button"
              class="btn btn-sm btn-outline-secondary py-0 px-1"
              :disabled="stepIndex === 0"
              title="Subir"
              @click="moveStep(tabIndex, stepIndex, -1)"
            >
              ↑
            </button>
            <button
              type="button"
              class="btn btn-sm btn-outline-secondary py-0 px-1"
              :disabled="stepIndex === tab.steps.length - 1"
              title="Bajar"
              @click="moveStep(tabIndex, stepIndex, 1)"
            >
              ↓
            </button>
            <button
              type="button"
              class="btn btn-sm btn-link text-danger p-0 ms-1"
              @click="removeStep(tabIndex, stepIndex)"
            >
              Quitar
            </button>
          </div>
        </div>

        <EditorText
          v-model="step.label"
          :data-edit-target="`tabs.${tabIndex}.steps.${stepIndex}.label`"
          class="mb-2"
          placeholder="Nombre del paso"
        />

        <div class="form-check form-switch">
          <input
            :id="`ir-hl-${tab.id}-${step.id}`"
            v-model="step.highlight"
            class="form-check-input"
            type="checkbox"
            role="switch"
          />
          <label class="form-check-label small" :for="`ir-hl-${tab.id}-${step.id}`">
            Destacar en dorado
          </label>
        </div>
      </div>

      <button
        type="button"
        class="btn btn-sm btn-outline-danger w-100 mt-2"
        @click="addStep(tabIndex)"
      >
        <i class="las la-plus me-1"></i> Agregar paso
      </button>
    </CardAccordionItem>

    <button type="button" class="btn btn-sm btn-danger w-100 mt-2" @click="addTab">
      <i class="las la-plus me-1"></i> Agregar ruta
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import {
  createInternationalRouteStep,
  createInternationalRouteTab,
  normalizeInternationalRoutesData,
  type InternationalRoutesData,
} from './shared/types';

const props = defineProps<{
  modelValue?: Partial<InternationalRoutesData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: InternationalRoutesData): void;
}>();

const localData = ref(normalizeInternationalRoutesData(props.modelValue));
const openTabIndex = ref<number | null>(localData.value.defaultTabIndex);

const toggleTab = (index: number) => {
  openTabIndex.value = openTabIndex.value === index ? null : index;
};

const addTab = () => {
  localData.value.tabs.push(createInternationalRouteTab());
  openTabIndex.value = localData.value.tabs.length - 1;
};

const removeTab = (index: number) => {
  localData.value.tabs.splice(index, 1);
  if (openTabIndex.value === index) openTabIndex.value = null;
  else if (openTabIndex.value !== null && openTabIndex.value > index) openTabIndex.value -= 1;
  if (localData.value.defaultTabIndex >= localData.value.tabs.length) {
    localData.value.defaultTabIndex = Math.max(0, localData.value.tabs.length - 1);
  }
};

const moveTab = (index: number, delta: number) => {
  const target = index + delta;
  const tabs = localData.value.tabs;
  if (target < 0 || target >= tabs.length) return;
  [tabs[index], tabs[target]] = [tabs[target], tabs[index]];
  if (openTabIndex.value === index) openTabIndex.value = target;
  else if (openTabIndex.value === target) openTabIndex.value = index;
};

const addStep = (tabIndex: number) => {
  const tab = localData.value.tabs[tabIndex];
  if (!tab) return;
  tab.steps.push(createInternationalRouteStep());
};

const removeStep = (tabIndex: number, stepIndex: number) => {
  const tab = localData.value.tabs[tabIndex];
  if (!tab) return;
  tab.steps.splice(stepIndex, 1);
};

const moveStep = (tabIndex: number, stepIndex: number, delta: number) => {
  const tab = localData.value.tabs[tabIndex];
  if (!tab) return;
  const target = stepIndex + delta;
  if (target < 0 || target >= tab.steps.length) return;
  [tab.steps[stepIndex], tab.steps[target]] = [tab.steps[target], tab.steps[stepIndex]];
};

watch(
  () => props.modelValue,
  (value) => {
    if (!value) return;
    const normalized = normalizeInternationalRoutesData(value);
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
.ir-hint {
  margin: 0 0 8px;
  color: #6b7688;
  font-size: 11.5px;
  line-height: 1.45;
}

.ir-step-editor {
  padding: 8px;
  margin-bottom: 8px;
  border: 1px solid #e2e6ec;
  border-radius: 6px;
  background: #f8fafc;
}
</style>
