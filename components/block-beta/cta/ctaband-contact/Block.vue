<template>
  <section class="ctaband ctaband--contact">
    <div class="ctaband__inner">
      <div class="ctaband-contact__content">
        <h2 v-if="data.title" class="ctaband-contact__title" v-bind="edit('title')">
          {{ data.title }}
        </h2>

        <hr v-if="data.description || contacts.length || data.buttonLabel" class="ctaband-contact__rule" />

        <p v-if="data.description" class="ctaband-contact__desc" v-bind="edit('description')">
          {{ data.description }}
        </p>

        <div v-if="contacts.length" class="ctaband-contact__links">
          <AtomButton
            v-for="(contact, index) in contacts"
            :key="contact.id || index"
            variant="text"
            negative
            class="ctaband-contact__link"
            :href="contact.url || undefined"
            :target="contact.target || undefined"
            v-bind="edit(`contacts.${index}.label`)"
          >
            <AtomIcon :name="contact.icon" :size="16" aria-hidden="true" v-bind="edit(`contacts.${index}.icon`)" />
            {{ contact.label }}
          </AtomButton>
        </div>

        <hr v-if="data.buttonLabel" class="ctaband-contact__rule" />

        <AtomButton
          v-if="data.buttonLabel"
          variant="secondary"
          negative
          class="ctaband-contact__action"
          :href="data.buttonUrl || undefined"
          :target="data.buttonTarget || undefined"
          v-bind="edit('buttonLabel')"
        >
          {{ data.buttonLabel }}
        </AtomButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AtomButton from '../../../atoms/AtomButton.vue';
import AtomIcon from '../../../atoms/AtomIcon.vue';
import { useEditTarget } from '../../../../core/editFocus';

const props = defineProps<{ data: any }>();
const edit = useEditTarget();
const contacts = computed(() => Array.isArray(props.data?.contacts) ? props.data.contacts : []);
</script>
