# Gedrag van de klok

Voor een Samsung Galaxy Tab A9 (SM-X110, 1340x800, lcd), liggend, in Fully Kiosk.

## Wensen van de gebruiker
1. Rustig beeld, klok groot.
2. Klok, datum en melding staan vast in het midden en verschuiven niet. Het beeld loopt van de linker- tot de rechterkant.
3. Geen weerbericht.
4. Een melding onder de datum.
5. Elke feestdag heeft een eigen thema dat vanzelf op datum aan en uit gaat, het hele jaar door. Alleen feesten die in Nederland algemeen gevierd worden; dus geen Suikerfeest, Offerfeest, Keti Koti, Divali of Chinees Nieuwjaar.
6. Alle thema's zijn even rijk. Kerst heeft sterren en is de maatstaf.

## Beeld
7. De tijd is het grootste element. Decor loopt nooit door cijfers, datum of melding.
8. Elk thema heeft een eigen hoofdbeeld, eigen decor bij de klok en een eigen rustige beweging. Alleen andere kleuren is niet genoeg.
9. Zonder de tekst te lezen is te zien welke feestdag het is.
10. Vormen zijn zelf getekend (SVG of canvas), in één stijl. Geen emoji of plaatjes van buiten.
11. 4 mei en Goede Vrijdag hebben geen versiering. Op 4 mei staat er nooit een andere melding bij.
12. Symbolen en groeten kloppen en zijn respectvol, volgens het onderzoek met bron.
13. Gewone dagen: alleen tijd en datum.

## Scherm sparen
14. Achtergrond puur zwart, gedempte kleuren, weinig verlicht oppervlak.
15. De klok staat stil. Alleen onderdelen van de tekening bewegen rustig.
16. Tussen 22:00 en 7:00 is alles veel donkerder.

## Techniek
17. Eén los bestand, `index.html`, zonder bibliotheken.
18. Niets valt buiten beeld op 1340x800, 1005x600, 1195x714 en 1340x752 (met een balk in beeld). Staand blijft het heel.
19. Hoogstens ongeveer 25 beelden per seconde. Geen fouten in de console. Werkt door zonder internet.
20. Om middernacht wisselen datum en thema vanzelf, zonder herladen.
21. Verschuivende dagen worden uitgerekend. Vallen twee feestdagen samen, dan staan beide teksten er, elk op een eigen regel, en wisselen de thema's elk uur.
22. `?t=2027-02-14T14:30` toont een andere datum, voor controle.
