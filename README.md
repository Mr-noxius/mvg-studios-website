# MVG Studios website

Website van MVG Studios, in het Nederlands (`/`) en Engels (`/en`). Gebouwd met React en Vite, gehost op Vercel. Elke pagina wordt bij het bouwen als kant-en-klare HTML opgeslagen, zodat zoekmachines en linkvoorbeelden de volledige tekst zien.

## Lokaal werken

```bash
npm install
npm run dev      # site op http://localhost:5173, editor op http://localhost:5173/dev
npm run build    # maakt de map dist
npm run lint
```

## Inhoud aanpassen

Alle teksten en projecten staan in `src/content.json`. Pas het bestand direct aan of gebruik de editor op `/dev`. De editor werkt alleen lokaal en zit niet in de gepubliceerde site.

| Veld onder `site` | Wat het doet |
|---|---|
| `instagram`, `vimeo`, `linkedin` | Volledige link. Leeg: niet zichtbaar |
| `phone`, `legalName`, `address`, `kvk`, `btw` | Verschijnt in de footer zodra het is ingevuld |
| `heroImage` | Naam van het openingsbeeld in `public/media`, gelijk aan het eerste beeld van de video |
| `heroVideo`, `heroVideoSmall` | Lus zonder geluid op de homepage, voor desktop en telefoon. Leeg: alleen het beeld |
| `heroFilm` | `id` van de film die de knop bovenaan opent |
| `guideImage` | Beeld in het formaatkader op de homepage |

### Project toevoegen

1. Zet twee versies van een still (16:9) in `public/media`: `naam-1280.webp` en `naam-640.webp`.
2. Voeg een project toe aan `projects`. `youtubeId` is het deel na `v=` in de YouTube-link. Staat de film niet op YouTube, zet hem dan in `public/media` en vul `video` in, bijvoorbeeld `/media/film.mp4`. `duration` is `minuten:seconden` en `published` is `jjjj-mm-dd`.
3. Zet extra beelden in `stills`. Elke film krijgt vanzelf een eigen pagina op `/work/<id>`. Voor het deelbeeld maak je `public/og-<id>.jpg` (1200x630).
4. De eerste twee projecten in de lijst staan op de homepage.

### Bewegend beeld

- Openingslus: 10 tot 15 seconden, H.264, zonder geluidsspoor, liefst onder 5 MB. De telefoonversie onder 2 MB.
- Dienstclips: `public/media/<clip>.mp4` met `<clip>.webp` als eerste beeld. De naam staat bij elke dienst in `clip`.
- Montagetijdlijn: `src/montages.json`. `cuts` zijn de starttijden van de shots in seconden, `strip` is een beeld van 2400x180 waarin elk shot zo breed is als het lang duurt. Geef de video elke 20 beelden een keyframe, anders hapert het slepen.
- Beelden spelen alleen als ze in beeld zijn, en niet bij bezoekers die minder beweging of databesparing hebben ingesteld.

De verscherpte beelden uit *Een jaar in één tas* komen van een Instagram-download in 640x360. Vervang ze zodra de originele export er is.

## Contactformulier

`api/contact.js` verstuurt aanvragen via [Resend](https://resend.com). Stel in Vercel bij Environment Variables in:

| Variabele | Waarde |
|---|---|
| `RESEND_API_KEY` | Sleutel van Resend |
| `CONTACT_FROM` | Afzender op een domein dat bij Resend is geverifieerd, bijvoorbeeld `MVG Studios <website@mvgstudios.nl>` |
| `CONTACT_TO` | Optioneel. Standaard `info@mvgstudios.nl` |

Zolang dit niet is ingesteld, biedt het formulier de ingevulde aanvraag aan als kant-en-klare e-mail.

## Lettertype

Mona Sans, onder de SIL Open Font License (`public/fonts/LICENSE.txt`).
