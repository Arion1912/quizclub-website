import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { countPassed, getAverage, getMedal, getTotal, getWinner, findMostImproved } from '../stats.js';
import { applyAnswer, clampTime, getResultCategory, getResultText, questions, useJoker } from '../public/quiz-logic.js';
import * as dieren from '../public/quizzen/dieren.js';

const players = JSON.parse(readFileSync(new URL('../scores.json', import.meta.url), 'utf8'));
let failures = 0;
const tiedPlayers = [
  { naam: 'Noor', r1: 18, r2: 16 },
  { naam: 'Yusuf', r1: 16, r2: 18 },
];

function check(name, actual, expected) {
  try {
    assert.equal(actual, expected);
    console.log('OK   ' + name);
  } catch {
    console.log('FOUT ' + name + ': verwacht ' + expected + ', gekregen ' + actual);
    failures++;
  }
}

check('score 35 krijgt goud', getMedal(35), 'goud');
check('gemiddelde is gedeeld door alle spelers', getAverage(players), 24.9);
check('gelijke totalen volgen de README-regel', getWinner(tiedPlayers).naam, 'Yusuf');
check('gemiste ronde telt als nul', getTotal({ r1: 18, r2: null }), 18);
check('aantal geslaagden', countPassed(players), 7);
check('gemiddelde van lege lijst is null', getAverage([]), null);
check('meest verbeterd kiest Emma', findMostImproved(players)?.naam, 'Emma');
check('gelijke vooruitgang kiest eerste speler', findMostImproved([
  { naam: 'A', r1: 10, r2: 14 },
  { naam: 'B', r1: 8, r2: 12 },
])?.naam, 'A');
check('niemand vooruit geeft null', findMostImproved([
  { naam: 'A', r1: 15, r2: 14 },
  { naam: 'B', r1: 12, r2: 12 },
]), null);
check('quiz heeft tien vragen', questions.length, 10);
check('tijd blijft op nul na fout', clampTime(-15), 0);

const firstCorrect = { time: 60, correct: 0, wrong: 0, skipped: 0 };
applyAnswer(firstCorrect, true, true);
check('eerste juiste poging geeft tien seconden', firstCorrect.time, 70);
check('eerste juiste poging verhoogt juist', firstCorrect.correct, 1);

const firstWrong = { time: 60, correct: 0, wrong: 0, skipped: 0 };
applyAnswer(firstWrong, false, true);
check('eerste fout kost vijf seconden', firstWrong.time, 55);

const secondCorrect = { time: 60, correct: 0, wrong: 0, skipped: 0 };
applyAnswer(secondCorrect, true, false);
check('tweede juiste poging geeft vijf seconden', secondCorrect.time, 65);

const secondWrong = { time: 60, correct: 0, wrong: 0, skipped: 0 };
applyAnswer(secondWrong, false, false);
check('tweede fout kost vijftien seconden', secondWrong.time, 45);
check('tweede fout telt als fout', secondWrong.wrong, 1);

check('uitstekende categorie bij acht juist', getResultCategory(8), 'uitstekend');
check('goede categorie bij zes juist', getResultCategory(6), 'goed');
check('gemiddelde categorie bij vier juist', getResultCategory(4), 'gemiddeld');
check('slechte categorie bij drie juist', getResultCategory(3), 'slecht');
check('tijd onder nul wordt nul', clampTime(-1), 0);
check('resultaattekst bestaat', getResultText(8).length > 0, true);

const jokerState = { jokerUsed: false, skipped: 0 };
check('joker telt als overgeslagen', useJoker(jokerState), true);
check('joker verhoogt overgeslagen', jokerState.skipped, 1);
check('joker kan niet tweemaal gebruikt', useJoker(jokerState), false);

check('dierenquiz heeft een titel', dieren.titel.length > 0, true);
check('dierenquiz heeft een intro', dieren.intro.length > 0, true);
check('dierenquiz heeft tien vragen', dieren.questions.length, 10);
dieren.questions.forEach((vraag, i) => {
  check('dierenvraag ' + (i + 1) + ' heeft vier antwoorden', vraag.answers.length, 4);
  check('dierenvraag ' + (i + 1) + ' heeft verschillende antwoorden', new Set(vraag.answers).size, 4);
  check('dierenvraag ' + (i + 1) + ' heeft een geldig juist antwoord', [0, 1, 2, 3].includes(vraag.correct), true);
});
['uitstekend', 'goed', 'gemiddeld', 'slecht'].forEach((categorie) => {
  check('dierenquiz heeft resultaattekst ' + categorie, dieren.resultaatteksten[categorie]?.length > 0, true);
});

if (failures > 0) process.exitCode = 1;