// quizclub website
// alles staat hier, dan moet je zoeken
import http from 'http';
import fs from 'fs';
import { countPassed, getAverage, getMedal, getTotal, getWinner, findMostImproved } from './stats.js';

const SITE_CODE = process.env.SITE_CODE || '';

// vaste lijst: alleen deze quizbestanden worden verstuurd
const QUIZBESTANDEN = new Map([
  ['dieren', 'public/quizzen/dieren.js'],
]);

let data = JSON.parse(fs.readFileSync('scores.json', 'utf8'));
console.log('data geladen', data.length);

function doStuff(a) {
  let tmp = [];
  for (let i = 0; i < a.length; i++) {
    tmp.push(a[i]);
  }
  return tmp;
}

function leesArchief() {
  let tekst = fs.readFileSync('uitslagen.csv', 'utf8');
  let regels = tekst.split('\n');
  let res = [];
  for (let i = 1; i < regels.length; i++) {
    let d = regels[i].split(',');
    if (d.length < 4) continue;
    res.push({ datum: d[0], naam: d[1], r1: Number(d[2]), r2: Number(d[3]) });
  }
  return res;
}

function kop(titel) {
  return '<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>' + titel +
    '</title><link rel="stylesheet" href="/style.css"></head><body>' +
    '<nav><a href="/">Laatste quizavond</a> <a href="/archief">Archief</a> <a href="/quiz">Star Wars quiz</a> <a href="/quiz?naam=dieren">Dierenquiz</a></nav>';
}

function voet() {
  return '<footer>Quizclub - MIT-licentie</footer></body></html>';
}

const server = http.createServer(function (req, res) {
  console.log(req.url);
  let url = new URL(req.url, 'http://localhost');

  if (url.pathname == '/') {
    let html = kop('Quizavond december');
    html += '<h1>Quizavond december</h1>';
    html += '<table><tr><th>Naam</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th><th>Medaille</th></tr>';
    for (let i = 0; i < data.length; i++) {
      let p = data[i];
      let t = getTotal(p);
      let kleur = t >= 20 ? 'groen' : 'rood';
      html += '<tr class="' + kleur + '"><td>' + p.naam + '</td><td>' + p.r1 + '</td><td>' + (p.r2 ?? 0) +
        '</td><td>' + t + '</td><td>' + getMedal(t) + '</td></tr>';
    }
    html += '</table>';
    let w = getWinner(data);
    html += '<p class="winnaar">Winnaar: ' + w.naam + ' (' + getTotal(w) + ')</p>';
    html += '<p>Geslaagd: ' + countPassed(data) + ' van ' + data.length + '</p>';
    html += '<p>Gemiddelde: ' + getAverage(data) + '</p>';
    const improved = findMostImproved(data);
    if (improved === null) {
      html += '<p>Meest verbeterd: niemand</p>';
    } else {
      const gain = (improved.r2 ?? 0) - improved.r1;
      html += '<p>Meest verbeterd: ' + improved.naam + ' (+' + gain + ')</p>';
    }

    html += voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/archief') {
    let arch = leesArchief();
    let spelers = {};
    for (let i = 0; i < arch.length; i++) {
      let r = arch[i];
      if (!spelers[r.naam]) spelers[r.naam] = { avonden: 0, goud: 0 };
      spelers[r.naam].avonden++;
      if (getMedal(r.r1 + r.r2) == 'goud') spelers[r.naam].goud++;
    }
    let namen = Object.keys(spelers).sort();
    let html = kop('Archief');
    html += '<h1>Archief sinds 2017</h1><table><tr><th>Speler</th><th>Quizavonden</th><th>Goud</th></tr>';
    for (let i = 0; i < namen.length; i++) {
      let n = namen[i];
      html += '<tr><td><a href="/speler?naam=' + n + '">' + n + '</a></td><td>' + spelers[n].avonden +
        '</td><td>' + spelers[n].goud + '</td></tr>';
    }
    html += '</table>' + voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/speler') {
    let naam = url.searchParams.get('naam');
    let arch = leesArchief();
    let html = kop('Speler');
    html += '<h1>Resultaten van ' + naam + '</h1><table><tr><th>Datum</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th></tr>';
    for (let i = 0; i < arch.length; i++) {
      if (arch[i].naam == naam) {
        let t = getTotal(arch[i]);
        html += '<tr><td>' + arch[i].datum + '</td><td>' + arch[i].r1 + '</td><td>' + arch[i].r2 + '</td><td>' + t + '</td></tr>';
      }
    }
    html += '</table>' + voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/admin/publiceer') {
    console.log('publiceren, code ingesteld: ' + (SITE_CODE !== ''));
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(kop('Publiceren') + '<p>Uitslag verstuurd naar de website van de club.</p>' + voet());
  } else if (url.pathname == '/style.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(fs.readFileSync('public/style.css'));
  } else if (url.pathname == '/quiz') {
    const quizNaam = url.searchParams.get('naam');
    if (quizNaam && !QUIZBESTANDEN.has(quizNaam)) {
      res.writeHead(404);
      res.end('niet gevonden');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync('public/quiz.html'));
  } else if (url.pathname.startsWith('/quizzen/')) {
    // de naam uit de URL dient alleen om in de vaste lijst te zoeken
    const bestand = QUIZBESTANDEN.get(url.pathname.slice('/quizzen/'.length).replace(/\.js$/, ''));
    if (!bestand) {
      res.writeHead(404);
      res.end('niet gevonden');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
    res.end(fs.readFileSync(bestand));
  } else if (url.pathname == '/quiz.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(fs.readFileSync('public/quiz.css'));
  } else if (url.pathname == '/quiz.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(fs.readFileSync('public/quiz.js'));
  } else if (url.pathname == '/quiz-logic.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(fs.readFileSync('public/quiz-logic.js'));
  } else {
    res.writeHead(404);
    res.end('niet gevonden');
  }
});

server.listen(3000);
console.log('server draait op http://localhost:3000');
