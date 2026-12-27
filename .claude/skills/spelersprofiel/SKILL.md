---
name: spelersprofiel
description: Schrijft een kort spelersprofiel van één speler van de quizclub. Gebruik deze skill als de gebruiker een profiel of voorstelling van een speler vraagt.
---

# Spelersprofiel

De gegevens komen uit de MCP-server quizarchief. Deze skill zegt alleen hoe je het profiel schrijft.

## Stappen

1. Zoek de voornaam van de speler in de vraag. Staat er geen naam, vraag er dan één.
2. Roep de tool `speler_overzicht` van de server quizarchief op, met de voornaam als `naam`.
3. Zegt de tool dat de speler niet in het archief staat? Meld dat en stop.
4. Schrijf het profiel in de vorm hieronder, in eenvoudig Nederlands.

## Vorm

**Naam van de speler**

- Quizavonden: aantal
- Hoogste totaal: punten (datum)
- Geslaagd: aantal keer
- Medailles: goud, zilver, brons

Schrijf daaronder één of twee zinnen die de speler voorstellen.

## Beperkingen

- Gebruik alleen feiten uit het antwoord van de tool. Verzin niets.
- Reken zelf niets uit, ook geen gemiddelde of percentage.
- Lees uitslagen.csv niet zelf en schrijf geen script. Werkt de tool niet, meld dat dan en stop.
- Pas geen bestanden aan. Toon het profiel alleen in de chat.

## Eindmelding

Zeg welke tool je gebruikte en met welke input.
