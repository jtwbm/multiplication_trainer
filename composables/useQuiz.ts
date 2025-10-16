export type Digit = number; // 1..10

export interface Question {
  a: number;
  b: number;
  answer: number;
  userAnswer?: number;
  correct: boolean | null;
}

export interface QuizState {
  digits: Digit[];
  questions: Question[];
  index: number;
  correctCount: number;
  wrongCount: number;
  inProgress: boolean;
  finished: boolean;
}

function shuffleInPlace<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generateQuestions(digits: Digit[], totalPerDigit = 5): Question[] {
  const qs: Question[] = [];
  const poolB = [1,2,3,4,5,6,7,8,9,10];
  digits.forEach((d) => {
    const picks = shuffleInPlace([...poolB]).slice(0, totalPerDigit);
    picks.forEach((b) => {
      qs.push({ a: d, b, answer: d * b, correct: null });
    });
  });
  return shuffleInPlace(qs);
}

export function useQuiz() {
  const state = reactive<QuizState>({
    digits: [],
    questions: [],
    index: 0,
    correctCount: 0,
    wrongCount: 0,
    inProgress: false,
    finished: false
  });

  function start(digits: Digit[], totalPerDigit = 5) {
    state.digits = digits.slice().sort((a, b) => a - b);
    state.questions = generateQuestions(state.digits, totalPerDigit);
    state.index = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.inProgress = true;
    state.finished = false;
  }

  function current(): Question | null {
    return state.questions[state.index] ?? null;
  }

  function answerCurrent(value: number) {
    const q = current();
    if (!q) return;
    q.userAnswer = value;
    q.correct = q.answer === value;
    if (q.correct) state.correctCount++; else state.wrongCount++;
  }

  function next() {
    if (state.index < state.questions.length - 1) {
      state.index += 1;
    } else {
      state.inProgress = false;
      state.finished = true;
    }
  }

  function resetWithWrongOnly() {
    const wrong = state.questions.filter(q => q.correct === false)
      .map(q => ({ a: q.a, b: q.b, answer: q.a * q.b, correct: null } as Question));
    state.questions = shuffleInPlace(wrong);
    state.index = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.inProgress = wrong.length > 0;
    state.finished = wrong.length === 0;
  }

  function progressText(): string {
    return `${state.index + 1}/${state.questions.length}`;
  }

  const hasWrong = computed(() => state.questions.some(q => q.correct === false));

  return {
    state,
    start,
    current,
    answerCurrent,
    next,
    resetWithWrongOnly,
    progressText,
    hasWrong
  };
}


