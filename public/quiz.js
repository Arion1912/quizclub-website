import { questions as starWarsQuestions, clampTime, applyAnswer, getResultCategory, getResultText, useJoker as skipQuestion } from './quiz-logic.js';

// zonder naam in de URL is dit de Star Wars-quiz
const quizNaam = new URLSearchParams(window.location.search).get('naam');
const extraQuiz = quizNaam ? await import('/quizzen/' + encodeURIComponent(quizNaam) + '.js') : null;
const questions = extraQuiz ? extraQuiz.questions : starWarsQuestions;

if (extraQuiz) {
  document.title = extraQuiz.titel;
  document.querySelector('#quizTitle').textContent = extraQuiz.titel;
  document.querySelector('#quizIntro').textContent = extraQuiz.intro;
}

const startScreen = document.querySelector('#startScreen');
const quizScreen = document.querySelector('#quizScreen');
const resultScreen = document.querySelector('#resultScreen');
const startButton = document.querySelector('#startButton');
const restartButton = document.querySelector('#restartButton');
const soundButton = document.querySelector('#soundButton');
const jokerButton = document.querySelector('#jokerButton');
const timerElement = document.querySelector('#timer');
const questionNumber = document.querySelector('#questionNumber');
const progressBar = document.querySelector('#progressBar');
const questionText = document.querySelector('#questionText');
const answersElement = document.querySelector('#answers');
const attemptText = document.querySelector('#attemptText');

let state = null;
let timerId = null;
let advanceId = null;
let audioContext = null;
let soundEnabled = false;
let lastAlarmTone = 0;
let lastCalmTone = 0;

function makeTone(frequency, duration) {
  if (!soundEnabled) return;
  if (!audioContext) audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.frequency.value = frequency;
  gain.gain.value = 0.07;
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function resetState() {
  state = {
    index: 0,
    time: 60,
    deadline: 0,
    correct: 0,
    wrong: 0,
    skipped: 0,
    jokerUsed: false,
    firstAttempt: true,
    locked: false,
    finished: false
  };
  jokerButton.textContent = 'Joker gebruiken';
  jokerButton.classList.remove('used');
  jokerButton.disabled = false;
}

function startQuiz() {
  resetState();
  state.deadline = Date.now() + state.time * 1000;
  startScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  document.body.className = 'quiz-page';
  showQuestion();
  clearInterval(timerId);
  timerId = setInterval(updateTimer, 100);
}

function showQuestion() {
  if (state.finished) return;
  if (state.index >= questions.length) {
    endQuiz(true);
    return;
  }

  state.locked = false;
  state.firstAttempt = true;
  attemptText.textContent = '';
  questionNumber.textContent = 'Vraag ' + (state.index + 1) + ' van ' + questions.length;
  progressBar.style.width = ((state.index / questions.length) * 100) + '%';

  const question = questions[state.index];
  questionText.textContent = question.question;
  answersElement.textContent = '';

  question.answers.forEach((answer, answerIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.textContent = answer;
    button.addEventListener('click', () => answerQuestion(answerIndex, button));
    answersElement.appendChild(button);
  });
}

function updateTimer() {
  if (!state || state.finished) return;
  state.time = clampTime(Math.ceil((state.deadline - Date.now()) / 1000));
  timerElement.textContent = state.time;

  document.body.classList.remove('alarm-1', 'alarm-2', 'alarm-3');
  if (state.time <= 30) document.body.classList.add('alarm-1');
  if (state.time <= 15) document.body.classList.add('alarm-2');
  if (state.time <= 7) {
    document.body.classList.add('alarm-3');
    if (state.time > 0 && Date.now() - lastAlarmTone > 800) {
      lastAlarmTone = Date.now();
      makeTone(700, 0.08);
    }
  } else if (state.time <= 30 && state.time % 5 === 0 && Date.now() - lastCalmTone > 1000) {
    lastCalmTone = Date.now();
    makeTone(440, 0.05);
  }

  if (state.time <= 0) endQuiz(false);
}

function changeTimeByAnswer(isCorrect, isFirstAttempt) {
  applyAnswer(state, isCorrect, isFirstAttempt);
  state.deadline = Date.now() + state.time * 1000;
  updateTimer();
}

function answerQuestion(answerIndex, button) {
  if (!state || state.finished || state.locked) return;

  const question = questions[state.index];
  const isCorrect = answerIndex === question.correct;

  if (isCorrect) {
    button.classList.add('correct');
    state.locked = true;
    changeTimeByAnswer(true, state.firstAttempt);
    makeTone(state.firstAttempt ? 660 : 520, 0.12);
    advanceQuestion();
  } else {
    button.classList.add('wrong');
    button.disabled = true;

    if (state.firstAttempt) {
      state.firstAttempt = false;
      changeTimeByAnswer(false, true);
      attemptText.textContent = 'Fout. Je krijgt nog één poging.';
      makeTone(180, 0.12);
      if (state.time <= 0) endQuiz(false);
    } else {
      state.locked = true;
      changeTimeByAnswer(false, false);
      attemptText.textContent = 'Ook fout. De volgende vraag komt.';
      makeTone(120, 0.18);
      advanceQuestion();
    }
  }
}

function advanceQuestion() {
  clearTimeout(advanceId);
  advanceId = setTimeout(() => {
    state.index += 1;
    showQuestion();
  }, 550);
}

function useJoker() {
  if (!state || state.finished || state.locked) return;
  const used = skipQuestion(state);
  if (!used) return;
  state.locked = true;
  jokerButton.textContent = 'Joker gebruikt';
  jokerButton.classList.add('used');
  jokerButton.disabled = true;
  attemptText.textContent = 'Vraag overgeslagen.';
  makeTone(330, 0.12);
  advanceQuestion();
}

function endQuiz(wonByQuestions) {
  if (!state || state.finished) return;
  state.finished = true;
  clearInterval(timerId);
  clearTimeout(advanceId);
  state.time = clampTime(state.time);

  quizScreen.classList.add('hidden');
  resultScreen.className = 'screen result-screen';

  const category = getResultCategory(state.correct);
  resultScreen.classList.add(category);
  document.querySelector('#resultTitle').textContent = wonByQuestions ? 'Missie voltooid' : 'Tijd op';
  document.querySelector('#resultMessage').textContent = extraQuiz
    ? extraQuiz.resultaatteksten[category]
    : getResultText(state.correct);

  document.querySelector('#resultStats').textContent = '';
  const stats = [
    ['Juist', state.correct],
    ['Fout', state.wrong],
    ['Overgeslagen', state.skipped],
    ['Seconden over', state.time]
  ];
  stats.forEach(([label, value]) => {
    const box = document.createElement('div');
    box.textContent = label + ': ' + value;
    document.querySelector('#resultStats').appendChild(box);
  });

  resultScreen.classList.remove('hidden');
}

soundButton.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundButton.textContent = soundEnabled ? 'Geluid uit' : 'Geluid aan';
  if (soundEnabled) makeTone(440, 0.08);
});
startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', startQuiz);
jokerButton.addEventListener('click', useJoker);
