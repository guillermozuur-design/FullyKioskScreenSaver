# Klok met feestdagthema's

Screensaver voor een wandtablet met Fully Kiosk: tijd, datum en op feestdagen een eigen tekening met een melding. Eén los bestand, `index.html`.

## Gebruiken
Zet in Fully Kiosk als screensaver-URL:

    https://raw.githack.com/guillermozuur-design/FullyKioskScreenSaver/main/index.html

## Aanpassen
Bovenaan het script in `bron/basis.html`:
- `MELDING`: eigen tekst onder de datum. Leeg = de feestdagtekst.
- `NACHT_VAN`, `NACHT_TOT`, `DAG`, `NACHT`: tijden en helderheid.

Voeg na een wijziging alles samen met `node bron/bouw.js`; dat maakt `index.html`. Test de datums met `node bron/datumtest.js`. Elke feestdag heeft een eigen tekening in `bron/thema/`.

Een andere dag bekijken: zet `?t=2027-04-27T14:30` achter het adres.

## Goed om te weten
- Verschuivende feestdagen worden uitgerekend. Divali en Chinees Nieuwjaar staan in een lijst tot en met 2032 en moeten daarna worden aangevuld.
- Suikerfeest en Offerfeest kunnen in werkelijkheid een dag schelen.
- Gemaakt voor een Samsung Galaxy Tab A9 (SM-X110), liggend. Het beeld schaalt mee op andere schermen.
- Van 22:00 tot 7:00 is het beeld veel donkerder.
- Hoe de klok zich hoort te gedragen staat in `docs/GEDRAG.md`.

## Stand
Getest in Chrome op een pc op het formaat van de Galaxy Tab A9, liggend. Nog niet gecontroleerd op de tablet zelf.

Gebaseerd op [SimpleClockWithDateForScreenSaver](https://github.com/mariosemes/SimpleClockWithDateForScreenSaver) van mariosemes. Zie `LICENSE`.
