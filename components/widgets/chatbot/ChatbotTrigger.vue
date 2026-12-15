<template>
  <button
    v-if="!isOpen"
    type="button"
    class="chatbot-toggle-btn"
    @click="$emit('toggle')"
    @mouseenter="$emit('prefetch')"
    @focus="$emit('prefetch')"
    title="Abrir Arcis ESAN"
    aria-label="Abrir Arcis ESAN"
  >
    <ArcisMascotSvg variant="esan" pose="wave" :show-arms="true" :size="100" :height="64" />
  </button>
</template>

<script setup lang="ts">
import ArcisMascotSvg from './ArcisMascotSvg.vue';

withDefaults(
  defineProps<{
    isOpen?: boolean;
  }>(),
  {
    isOpen: false
  }
);

defineEmits<{
  (e: 'toggle'): void;
  (e: 'prefetch'): void;
}>();
</script>

<style scoped>
.chatbot-toggle-btn {
  width: var(--fw-chatbot-w, 100px);
  height: var(--fw-chatbot-h, 64px);
  padding: 0;
  border: none;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  line-height: 0;
  filter: drop-shadow(0 6px 14px rgba(15, 23, 42, 0.24));
  transition: transform 0.2s ease, filter 0.2s ease;
}

.chatbot-toggle-btn :deep(.arcis-mascot) {
  width: 100%;
  height: 100%;
}

.chatbot-toggle-btn:hover {
  transform: scale(1.08);
  filter: drop-shadow(0 8px 18px rgba(227, 17, 64, 0.32));
}

.chatbot-toggle-btn:focus-visible {
  outline: 2px solid #e31140;
  outline-offset: 4px;
  border-radius: 12px;
}

@media (max-width: 991.98px) {
  .chatbot-toggle-btn {
    width: var(--fw-chatbot-w, 88px);
    height: var(--fw-chatbot-h, 56px);
  }
}

@media (max-width: 640px) {
  .chatbot-toggle-btn {
    width: var(--fw-chatbot-w, 75px);
    height: var(--fw-chatbot-h, 48px);
  }
}
</style>
