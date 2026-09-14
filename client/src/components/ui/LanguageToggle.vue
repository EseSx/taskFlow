<script setup lang="ts">
// ── Componente LanguageToggle ─────────────────────────────────────
// Botón que alterna el idioma de la app entre Español (ES) e Inglés (EN).
// Persiste la elección en localStorage para que sobreviva a un refresh,
// y actualiza el locale global de vue-i18n al tocarlo.

import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

// Idioma "siguiente": el que se va a activar al hacer click
// (si estoy en ES, el botón ofrece pasar a EN, y viceversa)
const nextLocale = computed(() => (locale.value === 'es' ? 'en' : 'es'))

const toggleLocale = () => {
  const next = nextLocale.value
  locale.value = next
  localStorage.setItem('locale', next)
  document.documentElement.lang = next
}
</script>

<template>
  <button
    type="button"
    @click="toggleLocale"
    :aria-label="t('nav.languageToggleLabel')"
    :title="t('nav.languageToggleLabel')"
    class="relative flex items-center justify-center w-9 h-9 rounded-lg text-xs font-semibold text-white/50 hover:text-white hover:bg-white/5 active:bg-white/10 transition-all touch-manipulation cursor-pointer select-none shrink-0"
  >
    <!-- Texto con transición al cambiar -->
    <transition name="lang-swap" mode="out-in">
      <span :key="locale">{{ locale.toUpperCase() }}</span>
    </transition>
  </button>
</template>

<style scoped>
.lang-swap-enter-active,
.lang-swap-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}
.lang-swap-enter-from {
  opacity: 0;
  transform: translateY(4px);
}
.lang-swap-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
