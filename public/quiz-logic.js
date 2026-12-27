export const questions = [
  { question: 'Wie is de vader van Luke Skywalker?', answers: ['Obi-Wan Kenobi', 'Darth Vader', 'Qui-Gon Jinn', 'Mace Windu'], correct: 1 },
  { question: 'Op welke woestijnplaneet groeit Luke op?', answers: ['Hoth', 'Naboo', 'Tatooine', 'Endor'], correct: 2 },
  { question: 'Wie is de trouwe vriend van Han Solo die een Wookiee is?', answers: ['Chewbacca', 'Greedo', 'Boba Fett', 'Lando Calrissian'], correct: 0 },
  { question: 'Wie is de tweelingzus van Luke Skywalker?', answers: ['Padmé Amidala', 'Leia Organa', 'Rey', 'Ahsoka Tano'], correct: 1 },
  { question: 'Op welke planeet geeft Yoda Luke training?', answers: ['Dagobah', 'Mustafar', 'Kashyyyk', 'Coruscant'], correct: 0 },
  { question: 'Hoe heet het beroemde schip van Han Solo?', answers: ['Star Destroyer', 'Millennium Falcon', 'Death Star', 'Ghost'], correct: 1 },
  { question: 'Wat is de echte naam van keizer Palpatine?', answers: ['Sheev', 'Anakin', 'Dooku', 'Maul'], correct: 0 },
  { question: 'Wie vernielt in een X-wing de eerste Death Star?', answers: ['Han Solo', 'Luke Skywalker', 'Poe Dameron', 'Finn'], correct: 1 },
  { question: 'Wat is de echte naam van Kylo Ren?', answers: ['Ben Solo', 'Cal Kestis', 'Ezra Bridger', 'Jacen Syndulla'], correct: 0 },
  { question: 'Welke droid brengt de hulpboodschap van Leia naar Obi-Wan?', answers: ['C-3PO', 'BB-8', 'R2-D2', 'K-2SO'], correct: 2 }
];

export function clampTime(seconds) {
  return Math.max(0, seconds);
}

export function applyAnswer(state, isCorrect, isFirstAttempt) {
  if (isCorrect) {
    state.correct += 1;
    state.time = clampTime(state.time + (isFirstAttempt ? 10 : 5));
  } else if (isFirstAttempt) {
    state.time = clampTime(state.time - 5);
  } else {
    state.wrong += 1;
    state.time = clampTime(state.time - 15);
  }
  return state.time;
}

export function getResultCategory(correct) {
  if (correct >= 8) return 'uitstekend';
  if (correct >= 6) return 'goed';
  if (correct >= 4) return 'gemiddeld';
  return 'slecht';
}

export function getResultText(correct) {
  const category = getResultCategory(correct);
  if (category === 'uitstekend') return 'Uitstekend! De Macht is duidelijk aan jouw kant.';
  if (category === 'goed') return 'Goed gedaan! Je bent een echte Rebel-piloot.';
  if (category === 'gemiddeld') return 'Niet slecht. Ook Han twijfelde soms aan zijn plannen.';
  return 'De eerste poging mislukte. Trek je sterrenkaart erbij en probeer opnieuw.';
}

export function useJoker(state) {
  if (state.jokerUsed) return false;
  state.jokerUsed = true;
  state.skipped += 1;
  return true;
}
