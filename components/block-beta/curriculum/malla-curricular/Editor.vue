<template>
  <div class="malla-editor">
    <h6 class="fw-bold small text-uppercase mb-2">Encabezado</h6>

    <EditorText
      v-model="localData.eyebrow"
      data-edit-target="eyebrow"
      class="mb-2"
      label="Antetítulo"
      placeholder="Diez ciclos y 200 créditos"
    />

    <EditorText
      v-model="localData.title"
      data-edit-target="title"
      class="mb-2"
      label="Título principal"
      placeholder="Malla curricular"
    />

    <EditorTextarea
      v-model="localData.desc"
      data-edit-target="desc"
      class="mb-2"
      label="Descripción"
      :rows="3"
      placeholder="Diez ciclos organizados en cinco años..."
    />

    <hr class="my-3" />

    <div class="d-flex align-items-center justify-content-between mb-2">
      <h6 class="fw-bold small text-uppercase m-0">Años y Ciclos</h6>
      <span class="badge bg-secondary">{{ localData.years.length }}</span>
    </div>

    <EditorBrandColor
      v-model="localData.bulletColorToken"
      data-edit-target="bulletColorToken"
      label="Color global del cuadrito (para todos los ciclos)"
      class="mb-3"
    />

    <div class="malla-years-list mb-3">
      <CardAccordionItem
        v-for="(year, yIndex) in localData.years"
        :key="year.id"
        :edit-key="`years.${yIndex}`"
        :title="`${year.number} - ${year.title || 'Año'}`"
        :index="yIndex"
        :total="localData.years.length"
        :open="openYearIndex === yIndex"
        @toggle="toggleYear(yIndex)"
        @move-up="moveYear(yIndex, -1)"
        @move-down="moveYear(yIndex, 1)"
        @remove="removeYear(yIndex)"
      >
        <div class="p-2">
          <div class="row g-2 mb-2">
            <div class="col-4">
              <EditorText
                v-model="year.number"
                label="Número"
                placeholder="01"
              />
            </div>
            <div class="col-8">
              <EditorText
                v-model="year.title"
                label="Nombre del año"
                placeholder="Primer año"
              />
            </div>
          </div>

          <h6 class="small fw-bold text-muted mt-3 mb-2">Ciclos Académicos</h6>

          <div
            v-for="(cycle, cIndex) in year.cycles"
            :key="cycle.id"
            class="card mb-2 p-2 bg-light border"
          >
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="fw-semibold small text-primary">{{ cycle.name || `Ciclo ${cIndex + 1}` }}</span>
              <button
                type="button"
                class="btn btn-sm btn-link text-danger p-0"
                @click="removeCycle(year, cIndex)"
              >
                <i class="las la-trash"></i>
              </button>
            </div>

            <EditorText
              v-model="cycle.name"
              label="Nombre del ciclo"
              placeholder="Ciclo 1"
              class="mb-2"
            />

            <div class="form-check form-switch mb-2">
              <input
                :id="`malla-cycle-full-${year.id}-${cycle.id}`"
                v-model="cycle.fullWidth"
                type="checkbox"
                class="form-check-input"
              />
              <label :for="`malla-cycle-full-${year.id}-${cycle.id}`" class="form-check-label small">
                Ocupar toda la fila
              </label>
            </div>

            <EditorTextarea
              v-model="cycle.note"
              label="Nota opcional del ciclo"
              placeholder="Los cursos de Pre-Formación pueden ser convalidados..."
              :rows="2"
              class="mb-2"
            />

            <label class="form-label small fw-semibold mb-1">Cursos</label>
            <p class="malla-course-editor__hint">Selecciona una parte del texto y pulsa <strong>B</strong> para poner solo esa parte en negrita.</p>
            <div class="malla-course-editor" :style="{ '--malla-course-editor-min-height': `${courseLineCount(cycle.courses) * 20 + 16}px` }">
              <QuillEditor
                :content="coursesToHtml(cycle.courses)"
                content-type="html"
                theme="snow"
                :toolbar="courseToolbar"
                placeholder="Escribe un curso por línea"
                @update:content="updateCycleCourses(cycle, $event)"
              />
            </div>
          </div>

          <button
            type="button"
            class="btn btn-sm btn-outline-secondary w-100 mt-2"
            @click="addCycle(year)"
          >
            <i class="las la-plus me-1"></i> Agregar ciclo a este año
          </button>
        </div>
      </CardAccordionItem>
    </div>

    <button
      type="button"
      class="btn btn-outline-primary btn-sm w-100 mb-3"
      @click="addYear"
    >
      <i class="las la-plus me-1"></i> Agregar año
    </button>

    <hr class="my-3" />

    <h6 class="fw-bold small text-uppercase mb-2">Aviso / Disclaimer</h6>

    <div class="form-check form-switch mb-2">
      <input
        id="malla-alert-toggle"
        v-model="localData.showAlert"
        type="checkbox"
        class="form-check-input"
      />
      <label for="malla-alert-toggle" class="form-check-label small fw-semibold">
        Mostrar aviso informativo
      </label>
    </div>

    <EditorText
      v-if="localData.showAlert"
      v-model="localData.alertText"
      label="Texto del aviso"
      placeholder="El plan de estudios puede tener cambios y modificaciones."
      class="mb-3"
    />

    <hr class="my-3" />

    <h6 class="fw-bold small text-uppercase mb-2">Enlaces de modalidades</h6>

    <div class="form-check form-switch mb-2">
      <input id="malla-modalities-toggle" v-model="localData.showModalities" type="checkbox" class="form-check-input" />
      <label for="malla-modalities-toggle" class="form-check-label small fw-semibold">Mostrar enlaces de modalidades</label>
    </div>

    <div v-if="localData.showModalities" class="small text-muted mb-3">
      Se mostrarán los enlaces de modalidades configurados en este bloque.
    </div>

    <hr class="my-3" />

    <h6 class="fw-bold small text-uppercase mb-2">Botón</h6>

    <div class="form-check form-switch mb-2">
      <input
        id="malla-download-toggle"
        v-model="localData.showDownload"
        type="checkbox"
        class="form-check-input"
      />
      <label for="malla-download-toggle" class="form-check-label small fw-semibold">
        Mostrar botón
      </label>
    </div>

    <template v-if="localData.showDownload">
      <EditorText
        v-model="localData.downloadLabel"
        data-edit-target="downloadLabel"
        label="Texto del botón"
        placeholder="Ej. Ver descripción de cursos"
        class="mb-2"
      />

      <div class="mb-2" data-edit-target="downloadAlign">
        <label class="form-label small fw-semibold mb-1">Alineación</label>
        <select v-model="localData.downloadAlign" class="form-select form-select-sm">
          <option value="left">Izquierda</option>
          <option value="center">Centro</option>
          <option value="right">Derecha</option>
        </select>
      </div>

      <EditorIcon
        v-model="localData.downloadIcon"
        data-edit-target="downloadIcon"
        :optional="true"
        label="Ícono (opcional)"
        class="mb-2"
      />

      <EditorUrl
        v-model="localData.downloadUrl"
        v-model:target="localData.downloadTarget"
        :sections="availableSections"
        data-edit-target="downloadUrl"
        label="Enlace del botón"
        placeholder="https://... o #seccion"
        class="mb-2"
      />
    </template>

    <hr class="my-3" />

    <EditorTextarea
      v-model="localData.footnote"
      label="Nota al pie (opcional)"
      placeholder="La estructura curricular puede actualizarse con aprobación del Consejo Universitario..."
      :rows="3"
      data-edit-target="footnote"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import CardAccordionItem from '../../events/_shared/CardAccordionItem.vue';
import EditorBrandColor from '../../../editor-beta/EditorBrandColor/EditorBrandColor.vue';
import EditorIcon from '../../../editor-beta/EditorIcon/EditorIcon.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { QuillEditor } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import {
  buildMallaCurricularData,
  createMallaId,
  type MallaCurricularData,
  type MallaCycle,
  type MallaYear,
  type MallaCourse,
} from './shared/types';
import { sanitizeTitleHtml } from '../../../../helpers/sanitizeTitleHtml';

const props = defineProps<{
  modelValue: Partial<MallaCurricularData> | any;
  availableSections?: Array<{ id: string; title?: string }>;
}>();

const emit = defineEmits(['update:modelValue']);

const localData = ref<MallaCurricularData>(buildMallaCurricularData(props.modelValue));
const openYearIndex = ref<number | null>(0);

const toggleYear = (index: number) => {
  openYearIndex.value = openYearIndex.value === index ? null : index;
};

const courseToolbar = [['bold']];

const coursesToHtml = (courses: MallaCourse[]) =>
  (courses || []).map((course) => `<p>${sanitizeTitleHtml(course.name).html || '<br>'}</p>`).join('');

const courseLineCount = (courses: MallaCourse[]) => Math.max(5, (courses || []).reduce((total, course) => {
  const text = sanitizeTitleHtml(course.name).text;
  return total + Math.max(1, Math.ceil(text.length / 28));
}, 0));

const updateCycleCourses = (cycle: MallaCycle, html: string) => {
  const parsed = new DOMParser().parseFromString(html || '', 'text/html');
  const blocks = Array.from(parsed.body.children);
  const nodes = blocks.length ? blocks : (parsed.body.textContent ? [parsed.body] : []);
  const nextCourses = nodes
    .map((node, index) => {
      const safe = sanitizeTitleHtml(node.innerHTML || node.textContent || '');
      if (!safe.text) return null;
      return {
        ...(cycle.courses[index] || {}),
        id: cycle.courses[index]?.id || createMallaId('course'),
        name: safe.html,
      };
    })
    .filter((course): course is MallaCourse => course !== null);
  cycle.courses = nextCourses;
};

const addYear = () => {
  const nextNum = String(localData.value.years.length + 1).padStart(2, '0');
  localData.value.years.push({
    id: createMallaId('year'),
    number: nextNum,
    title: `Año ${localData.value.years.length + 1}`,
    cycles: [],
  });
  openYearIndex.value = localData.value.years.length - 1;
};

const removeYear = (index: number) => {
  localData.value.years.splice(index, 1);
  if (openYearIndex.value === index) openYearIndex.value = null;
};

const moveYear = (index: number, delta: number) => {
  const target = index + delta;
  if (target < 0 || target >= localData.value.years.length) return;
  const item = localData.value.years.splice(index, 1)[0];
  localData.value.years.splice(target, 0, item);
  if (openYearIndex.value === index) openYearIndex.value = target;
};

const addCycle = (year: MallaYear) => {
  year.cycles.push({
    id: createMallaId('cycle'),
    name: `Ciclo ${year.cycles.length + 1}`,
    fullWidth: false,
    courses: [],
  });
};

const removeCycle = (year: MallaYear, index: number) => {
  year.cycles.splice(index, 1);
};

watch(
  localData,
  (val) => {
    emit('update:modelValue', JSON.parse(JSON.stringify(val)));
  },
  { deep: true },
);

watch(
  () => props.modelValue,
  (val) => {
    if (JSON.stringify(val) !== JSON.stringify(localData.value)) {
      localData.value = buildMallaCurricularData(val);
    }
  },
  { deep: true },
);
</script>

<style scoped>
.malla-editor {
  padding: 8px 0;
}
.malla-years-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.malla-course-editor__hint {
  margin: 0 0 8px;
  color: #6b7688;
  font-size: 11.5px;
  line-height: 1.45;
}

.malla-course-editor :deep(.ql-container),
.malla-course-editor :deep(.ql-editor) {
  height: auto !important;
}

.malla-course-editor :deep(.ql-editor) {
  min-height: var(--malla-course-editor-min-height, 116px);
  padding: 8px 10px;
  overflow-y: hidden;
}
</style>

