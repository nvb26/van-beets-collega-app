# Collega-app Van Beets: zo zet je hem aan

De collega-app is een losse website. Collega's loggen in met hun Microsoft-werkaccount. De agenda en de rapportages staan in drie lijsten op een eigen SharePoint-site van Van Beets. De website zelf bevat alleen code, geen gegevens.

Het adres wordt: **https://nvb26.github.io/van-beets-collega-app/**

Je doet dit één keer. Reken op een half uur. Voor stap 2 en 3 heb je iemand met beheerdersrechten voor Microsoft 365 nodig.

---

## 1. SharePoint-site maken

1. Ga naar https://www.office.com en open **SharePoint**.
2. Klik **+ Site maken** → **Teamsite**.
3. Naam: `Collega-app`. Privacy: **Privé**.
4. Voeg de collega's toe die de app gaan gebruiken als **Lid**. Leden mogen lezen en schrijven. Wie geen lid is, kan de app niet gebruiken.
5. Noteer het adres van de site, bijvoorbeeld `https://vanbeets.sharepoint.com/sites/collega-app`.

## 2. De app aanmelden bij Microsoft

1. Ga naar https://entra.microsoft.com.
2. Kies **Identiteit → Toepassingen → App-registraties → Nieuwe registratie**.
3. Naam: `Van Beets collega-app`.
4. Ondersteunde accounttypen: **Alleen accounts in deze organisatiemap**.
5. Omleidings-URI: kies het platform **Single-page application (SPA)** en vul in:
   `https://nvb26.github.io/van-beets-collega-app/` (met de slash aan het eind).
6. Klik **Registreren**.
7. Noteer op het overzicht twee waarden:
   - **Toepassings-id (client)**
   - **Map-id (tenant)**

## 3. Toestemming geven (beheerder)

1. Open in dezelfde app-registratie **API-machtigingen → Een machtiging toevoegen → Microsoft Graph → Gedelegeerde machtigingen**.
2. Vink aan: `Sites.ReadWrite.All` en `Sites.Manage.All`. (`User.Read` staat er al.)
3. Klik **Machtigingen toevoegen**.
4. Klik **Beheerderstoestemming verlenen voor …** en bevestig.

De app werkt altijd met de rechten van de collega die is ingelogd. Een collega kan dus alleen bij sites waar hij zelf al bij mag.

## 4. Online zetten op GitHub

1. Log in op https://github.com met het account nvb26 en klik **New repository**.
2. Naam: `van-beets-collega-app`. Zet hem op **Public** (dat is nodig voor gratis GitHub Pages; er staan geen gegevens in, alleen code).
3. Klik **uploading an existing file** en sleep alle bestanden uit deze map erin: `index.html`, `config.js`, `msal-browser.min.js`, `.nojekyll`, `LEESMIJ.md`. Klik **Commit changes**.
4. Ga naar **Settings → Pages**. Bij Source: **Deploy from a branch**, branch `main`, map `/ (root)`. Klik **Save**.
5. Na een paar minuten staat de app op https://nvb26.github.io/van-beets-collega-app/.

## 5. config.js invullen

Open `config.js` op GitHub en klik op het potloodje. Vul in:

- `tenantId`: de Map-id uit stap 2
- `clientId`: de Toepassings-id uit stap 2
- `siteHost` en `sitePath`: het adres uit stap 1, in twee delen (`vanbeets.sharepoint.com` en `/sites/collega-app`)
- `beheerders`: jouw werk-e-mailadres, in kleine letters, bijvoorbeeld `['niels@vanbeets.nl']`

Klik **Commit changes**. Na een minuut is de app bijgewerkt.

## 6. Eerste keer openen

1. Open de app en log in met je werkaccount.
2. Onderaan staat **Beheer → Lijsten aanmaken**. Klik erop. De app maakt drie lijsten op de SharePoint-site: CollegaTeam, CollegaAgenda en CollegaRapporten.
3. Maak in de dossier-app onder **Collega-app → Maak code** een agendacode en plak die in **Beheer → Agenda bijwerken**.
4. Zorg dat in de dossier-app bij **Teamgenoten** het Microsoft-werkadres van elke collega staat. Dan ziet iedereen meteen zijn eigen afspraken.

## 7. Vaardigheden (checklijst ISO 7.2)

Begeleiders scoren elke twee maanden de vaardigheden van hun deelnemers (0–4, leeg = niet beoordeeld). Zie werkinstructie KWA-VC-001.

1. Klik onder **Beheer** op **Lijst voor vaardigheden aanmaken**. De app maakt de lijst `CollegaVaardigheden`. De dagrapportage verandert niet.
2. Tot 1 januari 2027 zien alleen beheerders het onderdeel (proef). Vanaf januari ziet iedereen bovenaan **Dagrapportage | Vaardigheden**.
3. Begeleider van een deelnemer = wie van de laatste 5 rapportages het vaakst schreef. De app legt dit aan het begin van elke periode vast (in CollegaTeam, regel `begeleiders-JJJJ-MM`).
4. Vanaf twee weken voor het einde van de periode staat er een melding bovenaan zolang er deelnemers open staan. Na de periode staat er "te laat".
5. Een nieuwe scoring begint met de scores van de vorige keer al ingevuld.
6. **Beheer → Vaardighedenlijst aanpassen**: namen, groepen, nieuwe vaardigheden, archiveren. Oude scores blijven bewaard.
7. **Beheer → Rapportages kopiëren** neemt de vaardigheden mee in dezelfde code voor de dossier-app.

## Wie je bent en wie Beheer ziet

- Staat je werkadres bij de teamgenoten (dossier-app), dan ben je automatisch die naam en kun je niet wisselen.
- Staat het er (nog) niet bij, dan kies je je naam, maar alleen uit namen zonder werkadres.
- Beheer zie je alleen als je account in `beheerders` (config.js) staat én je onder je eigen naam bent ingelogd. Zolang er nog geen teamlijst is (eerste inrichting), volstaat het account.

## Als het niet werkt

| Melding | Oplossing |
|---|---|
| "Je hebt nog geen toegang tot de SharePoint-site" | Voeg de collega toe als Lid van de site (stap 1). |
| Inlogscherm zegt dat de omleidings-URI niet klopt | Controleer stap 2.5: precies hetzelfde adres, met slash, platform SPA. |
| "Toestemming van beheerder vereist" | Stap 3.4 is nog niet gedaan. |
| "Lijsten aanmaken" mislukt | Je moet eigenaar van de SharePoint-site zijn, en stap 3 moet klaar zijn. |


## 8. Teamoverleg 17 december (versie 18 december 2026)

- **Melden in een pop-up.** Op elk kaartje staan direct Aanwezig, Afgemeld en No show. Een tik opent een pop-up: bij Aanwezig "Hoe ging het?" en de locatie (Loods, Hiddema State, Begraafplaats, Buitenteam); bij No show "Wel afgemeld, te laat?". Afgemeld = meer dan 24 uur van tevoren.
- **Eerdere rapportages.** In de pop-up staan de berichten uit de collega-app van de laatste 14 dagen. Ruim daarom niet korter op dan 14 dagen.
- **Al gemeld.** Gemelde deelnemers schuiven naar het blok "Al gemeld" onderaan. Na opslaan blijft het scherm staan waar je was.
- **Deelnemer toevoegen.** Zoekt in de lijst actieve deelnemers die met de agenda-code meekomt (alleen id en voornaam + voorletter). De deelnemer komt als extra afspraak in de agenda van die dag; Agenda bijwerken laat die staan.
- **Twee antwoorden.** Vult een tweede collega iets anders in, dan wordt het laatste bewaard en staat er "let op: twee antwoorden" met wie eerder wat invulde.
- **Kolom Extra.** Locatie, te laat afgemeld, toegevoegd en twee antwoorden staan in de kolom Extra van CollegaRapporten. Ontbreekt die, dan toont Beheer de knop "Lijst bijwerken".
- **Vaardigheden.** Schaal 0–5 (1 = kan ermee werken onder begeleiding). Zichtbaar voor iedereen; nov–dec 2026 is proef en telt niet mee voor ISO. Oud-collega's worden geen begeleider.
- **Beheerders.** `config.js`: `beheerders` (Pepijn, André) en `opruimers` (alleen Pepijn).
