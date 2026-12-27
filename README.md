# Quizclub-website: een oefenproject

> **Dit project is bewust slecht gemaakt.** Het is een oefening voor het opleidingsonderdeel *AI in Programming* aan de Erasmushogeschool Brussel. Gebruik het niet als voorbeeld van goede code.

## Waarvoor dient deze repository?

Wie programmeert, begint zelden met een lege map. Meestal neem je een project over van iemand anders: met fouten, zonder tests, met uitleg die niet meer klopt. In deze oefening leer je zo'n project overnemen, en het klaarmaken voor een collega en voor een agent.

In het oorspronkelijke project ontbrak er veel, en stond er veel fout. Dat was de bedoeling. In deze fork zijn de berekeningen verbeterd en zijn er tests, documentatie en een quizspel bijgekomen.

Alle namen, scores en codes in dit project zijn verzonnen.

## Hoe gebruik je deze repository?

1. Maak een **fork** naar je eigen GitHub-account.
2. Werk in je fork, en volg de oefeningen van module 8 op Canvas.
3. Lever de URL van je fork in.

Stuur geen pull requests naar deze repository. Je werk blijft in je eigen fork.

---

# Website van de quizclub

website voor de quizclub. toont de scores van de laatste quizavond en het archief van alle avonden.

## starten

```
npm install
cp .env.example .env
```

zet daarna de code van de club in .env, achter SITE_CODE=. Start dan de server:

```
node --env-file=.env app.js
```

ga dan naar http://localhost:3000

## regels van de quiz

- 2 rondes, elke ronde 0 tot en met 20 punten
- totaal = ronde 1 + ronde 2
- geslaagd met een totaal van minstens 20
- gemiddelde = alle totalen samen, gedeeld door het aantal spelers
- een gemiste ronde telt als 0
- medailles: goud vanaf 35, zilver vanaf 30, brons vanaf 25
- winnaar = hoogste totaal. bij een gelijk totaal wint de hoogste score in ronde 2. is dat ook gelijk, dan de eerste in de lijst

## Meest verbeterd

- Meest verbeterd: de speler met de grootste vooruitgang van ronde 1 naar ronde 2.
- Bij gelijke vooruitgang wint de speler die het eerst in de lijst staat.
- Als niemand vooruitging, is het resultaat niemand.

## publiceren

ga naar /admin/publiceer, dan gaat de uitslag naar de website van de club. de code staat in .env.

## todo

Zie AGENTS.md en de open GitHub-issues voor taken.

## Projectstructuur

- app.js: start de website en bepaalt de routes.
- stats.js: berekeningen over scores.
- tests/test.js: gecontroleerde berekeningstesten.
- docs/beslissingen/: korte uitleg over belangrijke besluiten.
- AGENTS.md: regels voor een agent die aan dit project werkt.

## Testen

Voer na een wijziging dit commando uit:

```powershell
node tests/test.js
```

## Beslissingen

De details staan in docs/beslissingen/. De belangrijkste regels staan ook hierboven in de quizregels.

## AI-gebruik

- GitHub Copilot met MAI Code 2 Flash gebruikte ik voor berekeningen, structuur en de meest-verbeterd feature.
- Ik controleerde dit met node tests/test.js, node --check en git diff.
- Voor de veiligheidswijzigingen controleerde ik licenties, packages, bestanden met agent-instructies en de scores van Jonas.
- Voor module 9 gebruikte ik Claude Code met Claude Opus 5.6. De agent schreef de skills, paste de code en de documentatie aan, en maakte de commits omdat ik daar uitdrukkelijk om vroeg.

## Star Wars: Survive the Galaxy

De website heeft een Star Wars-quiz met tien vragen over bekende films en personages.
De speler begint met 60 seconden. Een juiste eerste poging geeft tien seconden extra. Een foute eerste poging kost vijf seconden. Een tweede juiste poging geeft vijf seconden, en een tweede fout antwoord kost vijftien seconden.

De speler heeft één joker om een vraag over te slaan. Na afloop ziet de speler juiste, foute en overgeslagen vragen, overgebleven seconden en een passende Star Wars-boodschap.

Belangrijke bestanden:

- public/quiz.html: start-, quiz- en eindscherm.
- public/quiz.css: sterren, kleuren, alarm en resultaatvormgeving.
- public/quiz.js: timer, vragen, joker en score.
- public/quiz-logic.js: testbare antwoord- en resultaatfuncties.
- app.js: maakt de quiz bereikbaar op /quiz.

## Quiz starten

```powershell
npm start
```

Open daarna http://localhost:3000/quiz.

## Dierenquiz

De website heeft ook een quiz met tien vragen over dieren. De spelregels zijn dezelfde als bij de Star Wars-quiz.

Start de server en open http://localhost:3000/quiz?naam=dieren.

De vragen en teksten staan in public/quizzen/dieren.js. De server verstuurt alleen quizbestanden uit de vaste lijst QUIZBESTANDEN in app.js.

## AI-gebruik

- GitHub Copilot met MAI Code 2 Flash gebruikte ik voor de quizstructuur, timerlogica, stijl en tests.
- Ik controleerde de tien vragen op bekende Star Wars-inhoud.
- De tests worden uitgevoerd met npm test.
- De quiz moet ook handmatig in de browser worden getest met beide pogingen, de joker en het einde.
