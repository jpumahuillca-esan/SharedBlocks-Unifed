<template>
  <div class="program-portfolio-editor">
    <!-- 1. Encabezado y pie -->
    <div class="pp-editor__section">
      <button type="button" class="pp-editor__toggle" @click="toggleSection('header')">
        <span>Encabezado y nota al pie</span>
        <i :class="['las', openSection === 'header' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'header'" class="pp-editor__body">
        <EditorText v-model="localData.eyebrow" data-edit-target="eyebrow" class="mb-2" label="Eyebrow (opcional)" />
        <EditorText v-model="localData.title" data-edit-target="title" class="mb-2" label="Título" />
        <div class="mb-2" data-edit-target="subtitle">
          <label class="form-label small fw-semibold mb-1">Subtítulo (opcional)</label>
          <QuillEditor v-model:content="localData.subtitle" content-type="html" theme="snow" :toolbar="toolbar" />
        </div>
        <EditorTextarea v-model="localData.footnote" data-edit-target="footnote" label="Nota al pie (opcional)" :rows="2" />
      </div>
    </div>

    <!-- 2. Grupos y tarjetas -->
    <div class="pp-editor__section">
      <button type="button" class="pp-editor__toggle" @click="toggleSection('groups')">
        <span>Grupos ({{ localData.groups.length }})</span>
        <i :class="['las', openSection === 'groups' ? 'la-angle-up' : 'la-angle-down']"></i>
      </button>
      <div v-show="openSection === 'groups'" class="pp-editor__body">
        <CardAccordionItem
          v-for="(group, gIndex) in localData.groups"
          :key="group.id"
          :edit-key="`groups.${gIndex}`"
          :title="group.title || `Grupo ${gIndex + 1}`"
          :index="gIndex"
          :total="localData.groups.length"
          :open="openGroupIndex === gIndex"
          item-label="Grupo"
          remove-label="Quitar grupo"
          @toggle="openGroupIndex = openGroupIndex === gIndex ? null : gIndex"
          @move="moveGroup(gIndex, $event)"
          @remove="removeGroup(gIndex)"
        >
          <EditorText v-model="group.title" data-edit-target=".title" class="mb-3" label="Título del grupo" />

          <div class="d-flex align-items-center justify-content-between mb-2">
            <small class="fw-semibold text-uppercase text-muted">Tarjetas ({{ group.cards.length }})</small>
            <button type="button" class="btn btn-sm btn-outline-primary" @click="addCard(gIndex)">+ Agregar</button>
          </div>

          <CardAccordionItem
            v-for="(card, cIndex) in group.cards"
            :key="card.id"
            :edit-key="`groups.${gIndex}.cards.${cIndex}`"
            :title="card.title || `Tarjeta ${cIndex + 1}`"
            :index="cIndex"
            :total="group.cards.length"
            :open="openCardKey === `${gIndex}-${cIndex}`"
            item-label="Tarjeta"
            remove-label="Quitar tarjeta"
            @toggle="openCardKey = openCardKey === `${gIndex}-${cIndex}` ? null : `${gIndex}-${cIndex}`"
            @move="moveCard(gIndex, cIndex, $event)"
            @remove="removeCard(gIndex, cIndex)"
          >
            <EditorText v-model="card.title" data-edit-target=".title" class="mb-2" label="Título" />
            <EditorBrandColor v-model="card.colorToken" class="mb-2" label="Color de acento" />
            <EditorUrl v-model="card.url" v-model:target="card.target" :sections="availableSections" class="mb-2" label="Enlace (opcional)" />
            <EditorImage
              v-model="card.image"
              v-model:alt="card.imageAlt"
              data-edit-target=".image"
              alt-edit-target=".imageAlt"
              label="Imagen"
              noun="imagen"
              alt-label="Texto alternativo"
              :focus-values="card.imageFocusProfiles"
              :focus-modes="imageFocusModes"
              focus-crop-preview
              :focus-sliders="false"
              @select="emit('select-image', { item: card, field: 'image' })"
              @update:focus-values="saveImageFocusProfiles(card, $event)"
              @remove="resetCardImageExtras(card)"
            />
          </CardAccordionItem>
        </CardAccordionItem>

        <button type="button" class="btn btn-sm btn-outline-danger w-100 mt-1" @click="addGroup">
          <i class="las la-plus me-1"></i> Agregar grupo
        </button>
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
  createProgramPortfolioCard,
  createProgramPortfolioGroup,
  normalizeProgramPortfolioData,
  type ProgramPortfolioCard,
  type ProgramPortfolioData,
} from './shared/types';

type SectionKey = 'header' | 'groups';

const props = defineProps<{
  modelValue?: Partial<ProgramPortfolioData>;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: ProgramPortfolioData): void;
  (event: 'select-image', payload: { item: any; field: string }): void;
}>();

const toolbar = [['bold', 'italic'], ['clean']];
const localData = ref(normalizeProgramPortfolioData(props.modelValue));
const openSection = ref<SectionKey | null>('header');
const openGroupIndex = ref<number | null>(0);
const openCardKey = ref<string | null>('0-0');
const imageFocusModes = createImageFocusModes('305 / 140');
const editFocus = inject(EDIT_FOCUS_KEY, null);

const toggleSection = (key: SectionKey) => {
  openSection.value = openSection.value === key ? null : key;
};

const resetCardImageExtras = (card: ProgramPortfolioCard) => {
  card.imageAlt = '';
  card.imageFocusProfiles = normalizeImageFocusProfiles(undefined, 50, 50);
};

const addGroup = () => {
  localData.value.groups.push(createProgramPortfolioGroup(localData.value.groups.length));
  openGroupIndex.value = localData.value.groups.length - 1;
};

const removeGroup = (gIndex: number) => {
  localData.value.groups.splice(gIndex, 1);
  if (openGroupIndex.value === gIndex) openGroupIndex.value = null;
  else if (openGroupIndex.value !== null && openGroupIndex.value > gIndex) openGroupIndex.value -= 1;
};

const moveGroup = (gIndex: number, delta: -1 | 1) => {
  const target = gIndex + delta;
  if (target < 0 || target >= localData.value.groups.length) return;
  const groups = localData.value.groups;
  [groups[gIndex], groups[target]] = [groups[target], groups[gIndex]];
  if (openGroupIndex.value === gIndex) openGroupIndex.value = target;
  else if (openGroupIndex.value === target) openGroupIndex.value = gIndex;
};

const addCard = (gIndex: number) => {
  const group = localData.value.groups[gIndex];
  group.cards.push(createProgramPortfolioCard(group.cards.length));
  openCardKey.value = `${gIndex}-${group.cards.length - 1}`;
};

const removeCard = (gIndex: number, cIndex: number) => {
  localData.value.groups[gIndex].cards.splice(cIndex, 1);
  openCardKey.value = null;
};

const moveCard = (gIndex: number, cIndex: number, delta: -1 | 1) => {
  const cards = localData.value.groups[gIndex].cards;
  const target = cIndex + delta;
  if (target < 0 || target >= cards.length) return;
  [cards[cIndex], cards[target]] = [cards[target], cards[cIndex]];
  openCardKey.value = `${gIndex}-${target}`;
};

watch(
  () => editFocus?.value,
  (req) => {
    if (!req?.path) return;
    if (['eyebrow', 'title', 'subtitle', 'footnote'].includes(req.path)) {
      openSection.value = 'header';
    } else if (req.path.startsWith('groups')) {
      openSection.value = 'groups';
      const match = req.path.match(/^groups\.(\d+)(?:\.cards\.(\d+))?/);
      if (match) {
        openGroupIndex.value = Number(match[1]);
        if (match[2] !== undefined) openCardKey.value = `${match[1]}-${match[2]}`;
      }
    }
  },
  { immediate: true },
);

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeProgramPortfolioData(value);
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
.program-portfolio-editor { display: flex; flex-direction: column; gap: 8px; }
.pp-editor__section { border: 1px solid #dee2e6; border-radius: 6px; background: #fff; overflow: hidden; }
.pp-editor__toggle {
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
.pp-editor__toggle:hover { background: #eef1f4; }
.pp-editor__body { padding: 12px; border-top: 1px solid #dee2e6; }
.program-portfolio-editor :deep(.ql-container) { min-height: 76px; font-size: 14px; }
</style>
