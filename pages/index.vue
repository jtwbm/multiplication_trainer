<template>
  <div class="container">
    <h1 class="title">Тренажер таблицы умножения</h1>
    <p class="subtitle">Выберите цифры и начните тренировку. Считаем правильные и неправильные ответы, после раунда можно переиграть ошибки.</p>

    <DigitPicker v-if="!quiz.state.inProgress && !quiz.state.finished" v-model="selected" @start="start" />

    <QuizPanel v-else :quiz="quiz" @restart="restart" />
  </div>
</template>

<script setup lang="ts">
import DigitPicker from '~/components/DigitPicker.vue';
import QuizPanel from '~/components/QuizPanel.vue';
import { useQuiz } from '~/composables/useQuiz';

const selected = ref<number[]>([2, 3]);
const quiz = useQuiz();

function start() {
  if (selected.value.length === 0) return;
  quiz.start(selected.value, 5);
}

function restart() {
  // Return to selection screen
  quiz.state.inProgress = false;
  quiz.state.finished = false;
}
</script>

<style scoped>
</style>


