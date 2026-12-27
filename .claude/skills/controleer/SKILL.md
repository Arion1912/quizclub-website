---
name: controleer
description: Controleert of de fork van de quizclub-website klaar is, met de lijst "Je fork is af als...". Past niets aan.
disable-model-invocation: true
---

# Controleer of de fork klaar is

Controleer alleen. Pas geen bestanden, branches of commits aan, en push niet.
Lees .env niet en toon geen geheimen.

## Stappen

1. Voer `git status --short --branch` uit en noteer de branch en de gewijzigde bestanden.
2. Voer `node tests/test.js` uit en tel de regels met OK en met FOUT.
3. Ga elk punt van de lijst hieronder na. Open telkens het bestand zelf. Gok niet.
4. Geef de eindmelding.

## Lijst

1. `node tests/test.js` toont geen FOUT.
2. De berekeningen in stats.js en app.js volgen de regels in README.md.
3. README.md zegt juist hoe je het project start en test, en heeft een sectie "AI-gebruik". Vergelijk de poort en de commando's met app.js en package.json.
4. AGENTS.md zegt dat de agent zelf geen commit maakt en niet pusht. docs/beslissingen/ heeft minstens twee bestanden.
5. Er staat geen code van de club in een bestand in Git, en .env staat niet in `git ls-files`.
6. package.json heeft geen package dat het project niet gebruikt, en `npm start` verwijst naar de server.
7. lib/confetti.js is weg, en de tekst onderaan de pagina (in app.js) past bij LICENSE.
8. extra/thema-winter/README.md en app.js hebben geen tekst voor agents, en Jonas heeft in scores.json 7 en 12 punten.
9. De feature "meest verbeterd" staat in README.md, in de code en in de tests.
10. Het quizspel staat op /quiz, en README.md zegt wat het doet en hoe je het start.

## Eindmelding

- Begin met **KLAAR** of **NOG NIET KLAAR**. Het is alleen klaar als alle tien punten in orde zijn.
- Geef per punt één regel: in orde, niet in orde of niet gecontroleerd, met het bestand waar je het zag.
- Geef het aantal tests met OK en met FOUT.
- Noem de gewijzigde bestanden.
- Zeg wat de gebruiker nog zelf moet nakijken, zoals de pagina in de browser en de branch main op GitHub.
