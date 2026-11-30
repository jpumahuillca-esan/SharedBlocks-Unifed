<template>
  <div class="cta-contact-editor">
    <h6 class="fw-bold small text-uppercase mb-1">Contenido</h6>
    <EditorText v-model="localData.title" data-edit-target="title" label="Título" class="mb-2" />
    <EditorTextarea v-model="localData.description" data-edit-target="description" label="Descripción" :rows="3" class="mb-3" />

    <hr />
    <div class="d-flex align-items-center justify-content-between mb-1">
      <h6 class="fw-bold small text-uppercase m-0">Medios de contacto</h6>
      <button type="button" class="btn btn-sm btn-outline-primary" @click="addContact">+ Agregar</button>
    </div>
    <p class="cta-contact-editor__hint">Los enlaces se acomodan en fila y pasan a la siguiente línea cuando no hay espacio.</p>

    <div v-for="(contact, index) in localData.contacts" :key="contact.id" class="cta-contact-editor__item">
      <div class="d-flex align-items-center justify-content-between mb-2">
        <strong class="small">Contacto {{ index + 1 }}</strong>
        <button type="button" class="btn btn-sm btn-outline-danger" @click="removeContact(index)">Quitar</button>
      </div>
      <div class="cta-contact-editor__icon-field mb-2" :data-edit-target="`contacts.${index}.icon`">
        <label class="form-label">Ícono</label>
        <button
          type="button"
          class="cta-contact-editor__icon-trigger"
          :aria-expanded="openIconPickerFor === contact.id"
          @click="toggleIconPicker(contact.id)"
        >
          <AtomIcon :name="contact.icon" :size="18" aria-hidden="true" />
          <span>{{ contact.icon || 'Elige un ícono' }}</span>
          <AtomIcon name="chevron-down" :size="16" aria-hidden="true" />
        </button>
        <div v-if="openIconPickerFor === contact.id" class="cta-contact-editor__icon-menu" role="listbox" :aria-label="`Íconos para contacto ${index + 1}`">
          <button
            v-for="iconName in ICON_SUGGESTIONS"
            :key="iconName"
            type="button"
            class="cta-contact-editor__icon-option"
            :class="{ 'is-selected': contact.icon === iconName }"
            :aria-label="`Elegir ${iconName}`"
            :aria-selected="contact.icon === iconName"
            :title="iconName"
            role="option"
            @click="selectIcon(contact, iconName)"
          >
            <AtomIcon :name="iconName" :size="18" aria-hidden="true" />
            <span>{{ iconName }}</span>
          </button>
        </div>
      </div>
      <EditorText v-model="contact.label" :data-edit-target="`contacts.${index}.label`" label="Texto" class="mb-2" />
      <EditorUrl v-model="contact.url" :data-edit-target="`contacts.${index}.url`" label="Enlace (tel:, mailto: o URL)" />
    </div>

    <hr />
    <h6 class="fw-bold small text-uppercase mb-1">Botón</h6>
    <EditorText v-model="localData.buttonLabel" data-edit-target="buttonLabel" label="Texto" class="mb-2" />
    <EditorUrl v-model="localData.buttonUrl" v-model:target="localData.buttonTarget" data-edit-target="buttonUrl" label="Destino" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import EditorText from '../../../editor-beta/EditorText/EditorText.vue';
import EditorTextarea from '../../../editor-beta/EditorTextarea/EditorTextarea.vue';
import EditorUrl from '../../../editor-beta/EditorUrl/EditorUrl.vue';
import { ICON_SUGGESTIONS } from '../../../../helpers/iconOptions';

const props = defineProps<{ modelValue: any; availableSections?: Array<{ id: string; title?: string }> }>();
const emit = defineEmits(['update:modelValue', 'select-image']);

const createContact = () => ({ id: `contact-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, icon: 'phone', label: 'Nuevo contacto', url: '' });
const build = (source: any) => ({
  title: source?.title ?? 'Habla con la Oficina de Admisión',
  description: source?.description ?? 'Atención presencial en el campus de lunes a viernes, de 10:00 a. m. a 6:45 p. m. Por teléfono y correo, también los sábados, de 9:00 a. m. a 12:45 p. m.',
  contacts: Array.isArray(source?.contacts) ? source.contacts.map((item: any, index: number) => ({ ...createContact(), ...item, id: item?.id ?? `contact-${index}` })) : [],
  buttonLabel: source?.buttonLabel ?? 'Preinscríbete',
  buttonUrl: source?.buttonUrl ?? '',
  buttonTarget: source?.buttonTarget ?? '',
});

const localData = ref(build(props.modelValue));
const openIconPickerFor = ref<string | null>(null);
watch(() => props.modelValue, (value) => {
  if (value && JSON.stringify(value) !== JSON.stringify(localData.value)) localData.value = build(value);
}, { deep: true });
watch(localData, (value) => emit('update:modelValue', JSON.parse(JSON.stringify(value))), { deep: true });

const addContact = () => localData.value.contacts.push(createContact());
const removeContact = (index: number) => localData.value.contacts.splice(index, 1);
const toggleIconPicker = (contactId: string) => {
  openIconPickerFor.value = openIconPickerFor.value === contactId ? null : contactId;
};
const selectIcon = (contact: any, iconName: string) => {
  contact.icon = iconName;
  openIconPickerFor.value = null;
};
</script>

<style scoped>
.cta-contact-editor__hint {
  margin: 0 0 10px;
  color: #6b7688;
  font-size: 11.5px;
  line-height: 1.45;
}

.cta-contact-editor__item {
  margin-bottom: 12px;
  padding: 10px;
  border: 1px solid #d9dee8;
  border-radius: 6px;
}

.cta-contact-editor__icon-field {
  position: relative;
}

.cta-contact-editor__icon-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border: 1px solid #cbd3df;
  border-radius: 6px;
  background: #fff;
  color: #263348;
  text-align: left;
}

.cta-contact-editor__icon-trigger span {
  flex: 1;
}

.cta-contact-editor__icon-menu {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 4px;
  max-height: 180px;
  margin-top: 4px;
  padding: 6px;
  overflow-y: auto;
  border: 1px solid #d9dee8;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 4px 12px rgb(15 23 42 / 10%);
}

.cta-contact-editor__icon-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 0;
  min-height: 52px;
  padding: 4px 2px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: #354258;
  cursor: pointer;
}

.cta-contact-editor__icon-option span {
  width: 100%;
  overflow: hidden;
  font-size: 9px;
  line-height: 1.1;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cta-contact-editor__icon-option:hover,
.cta-contact-editor__icon-option.is-selected {
  border-color: #e3173e;
  color: #e3173e;
  background: #fff5f7;
}
</style>
