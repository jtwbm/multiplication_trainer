<template>
  <div class="card">
    <h2 class="title">Выберите цифры для тренировки</h2>
    <p class="subtitle">Можно выбрать одну или несколько. Рекомендуем 2–4 для начала.</p>
    <div class="digits">
      <button
        v-for="n in 10"
        :key="n"
        class="digit-btn"
        :class="{ active: modelValue.includes(n) }"
        @click="toggle(n)"
      >{{ n }}</button>
    </div>
    <div class="actions">
      <button class="btn" :disabled="modelValue.length === 0" @click="$emit('start')">Начать тренировку</button>
      <button class="btn secondary" @click="selectAll">Выбрать все</button>
      <button class="btn secondary" @click="clearAll">Очистить</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ modelValue: number[] }>();
const emit = defineEmits<{ (e: 'update:modelValue', value: number[]): void; (e: 'start'): void }>();

function toggle(n: number) {
  const set = new Set(props.modelValue);
  if (set.has(n)) set.delete(n); else set.add(n);
  emit('update:modelValue', Array.from(set).sort((a, b) => a - b));
}

function selectAll() {
  emit('update:modelValue', [1,2,3,4,5,6,7,8,9,10]);
}

function clearAll() {
  emit('update:modelValue', []);
}
</script>

<style scoped>
</style>


