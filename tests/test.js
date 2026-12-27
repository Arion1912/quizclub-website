import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { countPassed, getAverage, getMedal, getTotal, getWinner, findMostImproved } from '../stats.js';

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

if (failures > 0) process.exitCode = 1;