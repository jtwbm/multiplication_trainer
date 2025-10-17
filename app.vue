<template>
  <div v-if="!isLearn" style="background:white; border-bottom:1px solid #eee;">
    <div class="container" style="display:flex; gap:12px; align-items:center; justify-content:space-between; padding:12px 24px;">
      <div style="font-weight:700;">Тренажер умножения</div>
      <nav style="display:flex; gap:8px;">
        <NuxtLink class="btn secondary" to="/">Главная</NuxtLink>
        <NuxtLink class="btn secondary" to="/progress">Прогресс</NuxtLink>
      </nav>
    </div>
  </div>
  <NuxtPage />
  <div class="container footer-note">Сделано на Nuxt 3</div>
</template>

<script setup lang="ts">
const route = useRoute();
const isLearn = computed(() => route.path.startsWith('/learn'));
</script>

<style>
</style>


