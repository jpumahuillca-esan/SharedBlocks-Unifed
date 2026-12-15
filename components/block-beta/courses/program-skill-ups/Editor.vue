<template>
  <div class="psu-editor">
    <!-- 1. Estilos -->
    <div class="psu-editor__section">
      <button type="button" class="psu-editor__toggle" @click="toggleSection('styles')">
        <span class="psu-editor__toggle-title">Estilos y líneas</span>
        <span class="psu-editor__toggle-meta">
          <span class="badge text-bg-light border">
            {{ localData.backgroundVariant === 'light' ? 'Gris claro' : 'Blanco' }}
          </span>
          <i :class="['las', openSection === 'styles' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'styles'" class="psu-editor__body">
        <div class="mb-3" data-edit-target="backgroundVariant">
          <label class="form-label small fw-semibold mb-1">Fondo de la sección</label>
          <div class="btn-group btn-group-sm w-100" role="group" aria-label="Fondo de sección">
            <button
              type="button"
              class="btn"
              :class="localData.backgroundVariant === 'default' ? 'btn-danger' : 'btn-outline-secondary'"
              @click="localData.backgroundVariant = 'default'"
            >
              Blanco (#FFF)
            </button>
            <button
              type="button"
              class="btn"
              :class="localData.backgroundVariant === 'light' ? 'btn-danger' : 'btn-outline-secondary'"
              @click="localData.backgroundVariant = 'light'"
            >
              Gris claro (#F1F5F9)
            </button>
          </div>
        </div>

        <div class="mb-3" data-edit-target="titleTone">
          <label class="form-label small fw-semibold mb-1">Color del título principal</label>
          <div class="btn-group btn-group-sm w-100" role="group" aria-label="Color del título">
            <button
              type="button"
              class="btn"
              :class="localData.titleTone === 'secondary' ? 'btn-danger' : 'btn-outline-secondary'"
              @click="localData.titleTone = 'secondary'"
            >
              Gris editorial (Figma)
            </button>
            <button
              type="button"
              class="btn"
              :class="localData.titleTone === 'default' ? 'btn-danger' : 'btn-outline-secondary'"
              @click="localData.titleTone = 'default'"
            >
              Negro principal
            </button>
          </div>
        </div>

        <div class="d-flex flex-column gap-2">
          <div class="form-check form-switch mb-0">
            <input
              id="psu-show-title-rule"
              v-model="localData.showTitleRule"
              type="checkbox"
              class="form-check-input"
            />
            <label for="psu-show-title-rule" class="form-check-label small fw-semibold">
              Línea decorativa bajo el título
            </label>
          </div>

          <div class="form-check form-switch mb-0">
            <input
              id="psu-show-bottom-border"
              v-model="localData.showBottomBorder"
              type="checkbox"
              class="form-check-input"
            />
            <label for="psu-show-bottom-border" class="form-check-label small fw-semibold">
              Línea divisoria al final del bloque
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. Encabezado -->
    <div class="psu-editor__section">
      <button type="button" class="psu-editor__toggle" @click="toggleSection('header')">
        <span class="psu-editor__toggle-title">Encabezado</span>
        <span class="psu-editor__toggle-meta">
          <span class="badge text-bg-light border">{{ headerBadge }}</span>
          <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'header'" class="psu-editor__body">
        <EditorText
          v-model="localData.eyebrow"
          data-edit-target="eyebrow"
          class="mb-2"
          label="Antetítulo (opcional)"
          placeholder="Ej. Beneficios"
        />
        <EditorText
          v-model="localData.title"
          data-edit-target="title"
          class="mb-2"
          label="Título de la sección"
          placeholder="Skill Ups: Beneficios del programa"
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

    <!-- 3. Beneficios / Ítems -->
    <div class="psu-editor__section">
      <button type="button" class="psu-editor__toggle" @click="toggleSection('items')">
        <span class="psu-editor__toggle-title">Beneficios</span>
        <span class="psu-editor__toggle-meta">
          <span class="badge bg-secondary">{{ localData.items.length }} / {{ MAX_SKILL_UP_ITEMS }}</span>
          <i :class="['las', openSection === 'items' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'items'" class="psu-editor__body">
        <CardAccordionItem
          v-for="(item, index) in localData.items"
          :key="item.id"
          :edit-key="`items.${index}`"
          :title="item.title || `Beneficio ${index + 1}`"
          :index="index"
          :total="localData.items.length"
          :open="openItemIndex === index"
          item-label="Beneficio"
          @toggle="openItemIndex = openItemIndex === index ? null : index"
          @move="moveItem(index, $event)"
          @remove="removeItem(index)"
        >
          <EditorText
            v-model="item.title"
            data-edit-target=".title"
            class="mb-2"
            label="Título izquierdo"
            placeholder="Ej. ESAN Executive Bootcamp"
          />

          <EditorText
            v-model="item.subtitle"
            data-edit-target=".subtitle"
            class="mb-2"
            label="Subtítulo destacado (opcional)"
            placeholder="Ej. Cápsulas de Empleabilidad*"
          />

          <div class="mb-3" data-edit-target=".body">
            <label class="form-label small fw-semibold mb-1">Contenido / descripción</label>
            <QuillEditor
              v-if="openItemIndex === index"
              v-model:content="item.body"
              content-type="html"
              theme="snow"
              :toolbar="toolbar"
            />
          </div>

          <div class="psu-editor__subcard mb-3">
            <div class="form-check form-switch mb-0">
              <input
                :id="`psu-item-img-${item.id}`"
                v-model="item.showImage"
                type="checkbox"
                class="form-check-input"
              />
              <label :for="`psu-item-img-${item.id}`" class="form-check-label small fw-semibold">
                Incluir logo o imagen en este beneficio
              </label>
            </div>

            <EditorImage
              v-if="item.showImage"
              v-model="item.image"
              v-model:alt="item.imageAlt"
              label="Logo o imagen"
              noun="logo"
              fit="contain"
              hint="Se muestra hasta 240 px de ancho manteniendo proporción original (PNG o SVG)."
              alt-label="Texto alternativo"
              alt-placeholder="Ej. Logo ESAN Executive Bootcamp"
              data-edit-target=".image"
              alt-edit-target=".imageAlt"
              class="mt-2"
              @select="emit('select-image', { item, field: 'image' })"
            />
          </div>

          <EditorTextarea
            v-model="item.note"
            data-edit-target=".note"
            class="mb-3"
            label="Nota al pie (opcional)"
            :rows="3"
            placeholder="Nota: ..."
          />

          <div class="psu-editor__subcard">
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
          :disabled="localData.items.length >= MAX_SKILL_UP_ITEMS"
          @click="addItem"
        >
          <i class="las la-plus me-1"></i>
          {{ localData.items.length >= MAX_SKILL_UP_ITEMS ? `Máximo ${MAX_SKILL_UP_ITEMS} beneficios` : 'Agregar beneficio' }}
        </button>
      </div>
    </div>

    <!-- 4. Botón final -->
    <div class="psu-editor__section">
      <button type="button" class="psu-editor__toggle" @click="toggleSection('cta')">
        <span class="psu-editor__toggle-title">Botón final</span>
        <span class="psu-editor__toggle-meta">
          <span class="badge" :class="hasCta ? 'bg-success-subtle text-success-emphasis' : 'text-bg-light border'">
            {{ hasCta ? 'Activo' : 'Oculto' }}
          </span>
          <i :class="['las', openSection === 'cta' ? 'la-angle-up' : 'la-angle-down']"></i>
        </span>
      </button>
      <div v-show="openSection === 'cta'" class="psu-editor__body">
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
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorIcon from '../../../editor-beta/EditorIcon/EditorIcon.vue';
import EditorImage from '../../../editor-beta/EditorImage/EditorImage.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { EDIT_FOCUS_KEY } from '../../../../core/editFocus';
import {
  MAX_SKILL_UP_ITEMS,
  createProgramSkillUpItem,
  normalizeProgramSkillUpsData,
  type ProgramSkillUpsData,
} from './shared/types';

type SectionKey = 'styles' | 'header' | 'items' | 'cta';

const props = defineProps<{
  modelValue?: Partial<ProgramSkillUpsData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramSkillUpsData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const toolbar = [['bold', 'italic'], [{ list: 'ordered' }, { list: 'bullet' }], ['clean']];
const localData = ref(normalizeProgramSkillUpsData(props.modelValue));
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
  if (localData.value.items.length >= MAX_SKILL_UP_ITEMS) return;
  localData.value.items.push(createProgramSkillUpItem());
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
    if (['backgroundVariant', 'titleTone', 'showTitleRule', 'showBottomBorder'].includes(req.path)) {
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
    const next = normalizeProgramSkillUpsData(value);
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
.psu-editor { display: flex; flex-direction: column; gap: 8px; }
.psu-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.psu-editor__toggle {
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
.psu-editor__toggle:hover { background: #eef1f4; }
.psu-editor__toggle-title { text-align: left; }
.psu-editor__toggle-meta { display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; }
.psu-editor__toggle-meta .badge { font-size: 10px; font-weight: 600; text-transform: none; letter-spacing: 0; }
.psu-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.psu-editor__subcard { padding: 10px; border: 1px solid #e9ecef; border-radius: 6px; background: #f8f9fb; }
.psu-editor :deep(.ql-container) { min-height: 110px; font-size: 14px; }
</style>
