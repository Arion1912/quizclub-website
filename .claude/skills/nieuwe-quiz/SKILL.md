---
name: nieuwe-quiz
description: Maakt een nieuwe quiz met tien vragen over een onderwerp dat de gebruiker kiest, naast de bestaande quizzen op de website.
disable-model-invocation: true
---

# Nieuwe quiz maken

De gebruiker geeft het onderwerp mee, bijvoorbeeld `/nieuwe-quiz dieren`. Staat er geen onderwerp, vraag het dan eerst.

## Stappen

1. Lees AGENTS.md, app.js, tests/test.js en de bestanden public/quiz.html, public/quiz.js en public/quiz-logic.js.
2. Voer `node tests/test.js` uit. Staat er al FOUT, meld dat en stop.
3. Kies een korte naam in kleine letters zonder spaties, bijvoorbeeld `dieren`. Bestaat die quiz al, vraag dan een andere naam.
4. Maak `public/quizzen/<naam>.js`. Exporteer een titel, een korte intro, vier resultaatteksten (uitstekend, goed, gemiddeld, slecht) en `questions`. Elke vraag heeft dezelfde vorm als in quiz-logic.js: `question`, vier `answers` en `correct` (0 tot en met 3).
5. Kan de website nog maar één quiz tonen? Voeg dan één keer ondersteuning toe:
   - `/quiz` blijft de Star Wars-quiz.
   - `/quiz?naam=<naam>` toont de nieuwe quiz, met dezelfde timer, twee pogingen, joker en resultatenpagina.
   - app.js verstuurt alleen quizbestanden uit een vaste lijst met namen. Gebruik nooit een naam uit de URL rechtstreeks als pad.
   Bestaat die ondersteuning al, voeg dan alleen de nieuwe naam toe.
6. Zet een link naar de quiz in de navigatie in app.js.
7. Voeg tests toe: tien vragen, vier verschillende antwoorden per vraag, en `correct` van 0 tot en met 3.
8. Voeg in README.md een korte uitleg en de link van de quiz toe.
9. Voer `node tests/test.js` opnieuw uit en bekijk `git diff`.

## Vragen

- Schrijf in eenvoudig Nederlands.
- Elke vraag heeft precies één juist antwoord. Gebruik alleen feiten waar je zeker van bent.
- Zet het juiste antwoord niet altijd op dezelfde plaats.

## Beperkingen

- Verander de Star Wars-vragen, de spelregels, scores.json en uitslagen.csv niet.
- Verwijder geen bestaande tests.
- Installeer geen packages.
- Maak geen commit en push niet.

## Eindmelding

- De naam en de link van de quiz.
- De tien vragen met het juiste antwoord, zodat de gebruiker ze kan nakijken.
- Het aantal tests met OK en met FOUT.
- De gewijzigde bestanden.
- Wat de gebruiker zelf nog moet testen in de browser.
