<template>
  <div class="hero-rich-editor">
    <div class="hero-rich-editor__toolbar" role="toolbar" aria-label="Formato de descripción">
      <button
        type="button"
        class="btn btn-sm btn-light"
        title="Negrita (Ctrl+B)"
        aria-label="Negrita"
        @mousedown.prevent="exec('bold')"
      >
        <strong>B</strong>
      </button>
      <button
        type="button"
        class="btn btn-sm btn-light"
        title="Cursiva (Ctrl+I)"
        aria-label="Cursiva"
        @mousedown.prevent="exec('italic')"
      >
        <em>I</em>
      </button>
      <button
        type="button"
        class="btn btn-sm btn-light"
        title="Lista con viñetas"
        aria-label="Lista con viñetas"
        @mousedown.prevent="exec('insertUnorderedList')"
      >
        • Lista
      </button>
      <button
        type="button"
        class="btn btn-sm btn-light"
        title="Lista numerada"
        aria-label="Lista numerada"
        @mousedown.prevent="exec('insertOrderedList')"
      >
        1. Lista
      </button>
    </div>

    <div
      ref="editorRef"
      class="form-control form-control-sm hero-rich-editor__input"
      contenteditable="true"
      role="textbox"
      aria-multiline="true"
      :aria-label="ariaLabel"
      @input="syncFromDom"
      @blur="syncFromDom"
      @keydown.ctrl.b.prevent="exec('bold')"
      @keydown.ctrl.i.prevent="exec('italic')"
    ></div>

    <div class="hero-rich-editor__hint">
      Usa Enter para saltos de línea y los botones para negrita o listas con viñetas.
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { sanitizeRichHtml } from '../../../../helpers/sanitizeRichHtml';

const props = withDefaults(defineProps<{
  modelValue?: string;
  ariaLabel?: string;
}>(), {
  modelValue: '',
  ariaLabel: 'Descripción',
});

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void;
}>();

const editorRef = ref<HTMLElement | null>(null);
const lastEmitted = ref('');

const setDomHtml = (raw: string) => {
  const el = editorRef.value;
  if (!el) return;
  const html = sanitizeRichHtml(raw);
  if (el.innerHTML !== html) {
    el.innerHTML = html;
  }
  lastEmitted.value = html;
};

const syncFromDom = () => {
  const el = editorRef.value;
  if (!el) return;
  const textOnly = (el.textContent || '').trim();
  const next = textOnly || /<(ul|ol|li)/i.test(el.innerHTML)
    ? sanitizeRichHtml(el.innerHTML)
    : '';
  lastEmitted.value = next;
  emit('update:modelValue', next);
};

const exec = (command: string) => {
  const el = editorRef.value;
  if (!el) return;
  el.focus();
  document.execCommand(command, false);
  syncFromDom();
};

onMounted(() => {
  setDomHtml(props.modelValue || '');
});

watch(
  () => props.modelValue,
  (value) => {
    const next = sanitizeRichHtml(value || '');
    if (next === lastEmitted.value) return;
    setDomHtml(value || '');
  },
);
</script>

<style scoped>
.hero-rich-editor__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 6px;
}

.hero-rich-editor__input {
  min-height: 92px;
  max-height: 220px;
  overflow-y: auto;
  line-height: 1.45;
  white-space: normal;
}

.hero-rich-editor__input :deep(p) {
  margin: 0 0 4px;
}

.hero-rich-editor__input :deep(ul),
.hero-rich-editor__input :deep(ol) {
  margin: 4px 0;
  padding-left: 1.25rem;
}

.hero-rich-editor__hint {
  margin-top: 4px;
  color: #6b7688;
  font-size: 11.5px;
  line-height: 1.4;
}
</style>
