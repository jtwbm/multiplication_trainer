<template>
  <div class="card" v-if="q">
    <div class="stats">
      <span class="pill">Вопрос: {{ progressText() }}</span>
      <span class="pill">Верно: {{ state.correctCount }}</span>
      <span class="pill">Ошибки: {{ state.wrongCount }}</span>
    </div>
    <div class="question">{{ q.a }} × {{ q.b }} = ?</div>
    <div class="answer-row">
      <input v-model.number="input" type="number" inputmode="numeric" @keyup.enter="submit" />
      <button class="btn" @click="submit">Ответить</button>
      <button class="btn secondary" @click="skip">Пропустить</button>
    </div>
  </div>
  <div class="card" v-else>
    <h3 class="title">Раунд завершён!</h3>
    <p class="subtitle">Результат: {{ state.correctCount }} верно, {{ state.wrongCount }} ошибок.</p>
    <div class="actions">
      <button class="btn success" :disabled="!hasWrong" @click="retryWrong">Переиграть ошибки</button>
      <button class="btn" @click="$emit('restart')">Новый раунд</button>
    </div>
    <div class="result" v-if="state.questions.length">
      <div>
        <strong>Правильные</strong>
        <div class="list">
          <div v-for="(it, i) in correctList" :key="'c'+i">{{ it.a }}×{{ it.b }}={{ it.answer }}</div>
        </div>
      </div>
      <div>
        <strong>Ошибки</strong>
        <div class="list">
          <div v-for="(it, i) in wrongList" :key="'w'+i">
            {{ it.a }}×{{ it.b }}={{ it.answer }} (ваш ответ: {{ it.userAnswer ?? '—' }})
          </div>
        </div>
      </div>
      <div>
        <strong>Все вопросы</strong>
        <div class="list">
          <div v-for="(it, i) in state.questions" :key="'all'+i">
            {{ it.a }}×{{ it.b }}={{ it.answer }} — {{ it.correct ? 'верно' : it.correct === false ? 'ошибка' : '—' }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useQuiz } from '~/composables/useQuiz';

const props = defineProps<{ quiz: ReturnType<typeof useQuiz> }>();
const emit = defineEmits<{ (e: 'restart'): void }>();

const { state, current, answerCurrent, next, resetWithWrongOnly, progressText, hasWrong } = props.quiz;

const input = ref<number | null>(null);

const q = computed(() => (state.inProgress ? current() : null));

function submit() {
  answerCurrent(Number(input.value ?? NaN));
  input.value = null;
  next();
}

function skip() {
  input.value = null;
  next();
}

function retryWrong() {
  resetWithWrongOnly();
}

const correctList = computed(() => state.questions.filter(q => q.correct === true));
const wrongList = computed(() => state.questions.filter(q => q.correct === false));
</script>

<style scoped>
</style>


