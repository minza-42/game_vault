# 🎮 GameVault

**Ditt personliga spelbibliotek.**

GameVault är en webbapplikation byggd med React och TypeScript där du kan organisera och hålla koll på din egen spelsamling.

Jag har alltid älskat att spela spel, och gaming är ett av mina största fritidsintressen. Jag ville därför skapa ett projekt som kombinerar mitt personliga intresse för spel med det jag lär mig inom frontendutveckling.

Med GameVault kan jag samla mina spel på ett ställe, hålla koll på vad jag spelar just nu, vilka spel jag har klarat och vilka äventyr som väntar härnäst.

**Live Demo:** [GameVault](https://game-vault-rose.vercel.app/)

---

## ✨ Funktioner

- **Dashboard** – Få en överblick över din spelsamling med statistik och senast tillagda spel.
- **Spelbibliotek** – Visa och hantera alla dina spel på ett och samma ställe.
- **Lägg till spel** – Lägg till spel med titel, plattform, status, betyg, anteckningar och omslagsbild.
- **Redigera spel** – Uppdatera spelinformation, inklusive titel och omslagsbilder.
- **Ta bort spel** – Ta bort enskilda spel eller hela spelsamlingen.
- **Speldetaljer** – Se mer information om varje spel.
- **Statusfilter** – Filtrera spel efter aktuell status.
- **Plattformsfilter** – Filtrera spel efter plattform.
- **Sök och sortering** – Hitta spel och organisera biblioteket.
- **Responsiv design** – Anpassad för dator, surfplatta och mobil.

## 🕹️ Spelstatusar

Varje spel kan ha en av fyra olika statusar:

| Status       | Beskrivning                                |
| ------------ | ------------------------------------------ |
| Want to Play | Spel jag vill spela i framtiden            |
| Playing      | Spel jag spelar just nu                    |
| Completed    | Spel jag har klarat                        |
| Dropped      | Spel jag har valt att inte fortsätta spela |

## 🛠️ Tekniker

Projektet är byggt med följande tekniker:

- React
- TypeScript
- Vite
- React Router
- SCSS / Sass
- Questlog API
- Vitest
- React Testing Library
- Playwright
- ESLint
- Git och GitHub
- Vercel

## 🔌 API – Questlog

GameVault använder Questlog API för att hämta, skapa, uppdatera och ta bort spel.

API:et använder ett personligt handle för att hålla varje användares spelsamling separat.

Mitt handle är:

`gamevault-minai`

Följande HTTP-metoder används:

- **GET** – Hämta hela spelsamlingen (`/games`) eller ett enskilt spel via dess ID (`/games/:id`).
- **POST** – Lägga till nya spel.
- **PATCH** – Uppdatera befintliga spel.
- **DELETE** – Ta bort spel.

API-dokumentation: [Questlog API](https://questlog-api.vercel.app/docs)

## 🧩 Custom Hooks

För att hålla koden organiserad och separera återanvändbar logik och API-anrop från komponenterna använder GameVault egna React Hooks.

- `useGames` – Hämtar och hanterar spelsamlingen, inklusive laddnings- och felhantering.
- `useGame` – Hämtar ett enskilt spel via dess ID från Questlog API.
- `useSaveGame` – Hanterar skapandet av nya spel.
- `useUpdateGame` – Hanterar uppdatering av spelinformation.
- `useDeleteGame` – Hanterar borttagning av enskilda spel.
- `useDeleteAllGames` – Hanterar borttagning av samtliga spel.
- `useLocalStorage` – Sparar och hämtar värden från webbläsarens LocalStorage.

Genom att använda egna hooks kan jag återanvända logik och hålla komponenterna enklare. Det gör också att komponenterna kan fokusera mer på presentation och användarinteraktion istället för att hantera all logik själva.

---

# 🧪 Testning och kvalitetssäkring

Under utvecklingen av GameVault har jag arbetat med automatiserad testning för att kontrollera att applikationens funktioner fungerar som förväntat.

Målet har varit att testa både enskilda funktioner, samspelet mellan komponenter och hela användarflöden i webbläsaren.

### Testverktyg

- **Vitest** – Kör unit- och integrationstester.
- **React Testing Library** – Testar React-komponenter ur användarens perspektiv.
- **Playwright** – Automatiserar end-to-end-tester i en riktig webbläsare.
- **ESLint** – Kontrollerar kodkvalitet och identifierar potentiella problem.
- **Mocking** – Används för att simulera API-svar och kontrollera olika scenarier utan att vara beroende av ett riktigt API.

### Testöversikt

| Testtyp           | Testfil                        | Antal tester |
| ----------------- | ------------------------------ | -----------: |
| Unit tests        | `gameService.test.ts`          |            7 |
| Integration tests | `Games.integration.test.tsx`   |            3 |
| Integration tests | `AddGame.integration.test.tsx` |            2 |
| E2E tests         | `games.spec.ts`                |            6 |
| **Totalt**        |                                |       **18** |

### Unit tests

Unit-testerna kontrollerar funktionerna i `gameService`, bland annat:

- Hämta alla spel.
- Hämta ett enskilt spel.
- Hantera lyckade API-anrop.
- Hantera 404- och 500-fel.
- Skapa nya spel.
- Hantera misslyckade API-anrop.

### Integration tests

Integrationstesterna kontrollerar hur olika delar av applikationen fungerar tillsammans.

Tester för Games-sidan:

- Spel visas när API-anropet lyckas.
- Laddningsmeddelande visas medan spelen hämtas.
- Felmeddelande visas när API-anropet misslyckas.

Tester för AddGame-sidan:

- Användaren kan fylla i formuläret och spara ett nytt spel.
- Ett felmeddelande visas om det inte går att spara spelet.

### End-to-end tests (E2E)

Playwright används för att testa användarflöden i Chromium.

Följande scenarier testas:

1. Startsidan visas korrekt.
2. Spelsidan visas korrekt.
3. Användaren kan lägga till ett nytt spel.
4. Ett felmeddelande visas när API:et returnerar ett 500-fel.
5. Ett tomt bibliotek visas när API:et inte returnerar några spel.
6. Laddningsmeddelandet visas medan ett fördröjt API-anrop pågår.

API-anropen mockas med Playwrights `page.route()` för att kunna testa olika svar på ett kontrollerat sätt.

Det fördröjda API-anropet styrs med en kontrollerad Promise istället för fasta väntetider. Detta gör testet mer stabilt och minskar risken för att testresultatet påverkas av datorns hastighet.

E2E-testerna har körts tre gånger i följd utan några misslyckade tester.

### Mocking

Mocking används för att simulera funktioner och API-anrop.

I Vitest används mocking för att testa exempelvis lyckade och misslyckade API-anrop utan att behöva göra riktiga nätverksanrop.

I Playwright används nätverksmockning för att simulera:

- Lyckade svar.
- HTTP 500-fel.
- Tomma API-svar.
- Fördröjda API-svar.

Det gör det möjligt att testa både normala situationer och situationer där användaren kan stöta på problem.

### Köra testerna

Installera först projektets beroenden:

```bash
npm install
```

Installera Playwright Chromium om det behövs:

```bash
npx playwright install chromium
```

Kör unit- och integrationstester:

```bash
npm run test
```

Kör E2E-tester:

```bash
npm run test:e2e
```

Kör samtliga tester med ett enda kommando:

```bash
npm run test:all
```

Kontrollera kodkvalitet:

```bash
npm run lint
```

Kontrollera att projektet kan byggas:

```bash
npm run build
```

### Testresultat

Senaste verifierade testresultat:

- Vitest: 13 tester godkända.
- Playwright: 6 tester godkända.
- ESLint: inga fel.
- Production build: godkänd.

![Testresultat från Vitest och Playwright](gamevault_test_result.png)

Totalt 19 godkända tester vid den senaste körningen. En av dessa var ett tillfälligt exempeltest som inte ingår i projektets 18 riktiga tester.

### Buggar som upptäcktes och åtgärdades

Under testningen upptäcktes ett problem med sidans titel genom ett Playwright-test.

Testet förväntade sig att startsidans titel skulle innehålla `GameVault`, men den faktiska titeln var `game_vault`. Därför misslyckades testet.

#### 1. Rött test – buggen upptäcks

Testresultatet visar att ett av sex E2E-tester misslyckades eftersom sidtiteln var felaktig.

![Playwright hittar felaktig sidtitel](gamevault_test_result_2-2.png)

#### 2. Fix – buggen åtgärdas

Jag hittade orsaken i `index.html` och ändrade sidtiteln från `game_vault` till `GameVault`.

#### 3. Grönt test – lösningen verifieras

Efter ändringen körde jag Playwright-testerna igen. Alla sex tester passerade.

![Playwright godkänner korrekt sidtitel](gamevault_test_result_3.png)

Detta visar hur automatiserade tester kan upptäcka problem, hjälpa till att identifiera orsaken och verifiera att en lösning fungerar.

### AI i testprocessen

AI användes som stöd under utvecklingen av testmiljön och för att diskutera teststrategier, felsökning och förbättringar.

Jag använde AI för att få hjälp med teststruktur, mocking och att förstå felmeddelanden från Vitest, TypeScript och Playwright.

Förslagen granskades och testades i projektet innan de användes.

### Reflektion kring testning och AI

Genom arbetet med testning har jag fått en bättre förståelse för hur olika testnivåer kompletterar varandra. Unit-tester gör det möjligt att kontrollera enskilda funktioner, medan integrationstester visar hur komponenter och funktioner fungerar tillsammans. E2E-tester ger möjlighet att kontrollera hela användarflöden i en webbläsare. Jag har också lärt mig hur mocking kan användas för att testa olika API-scenarier utan att vara beroende av externa tjänster. Det har varit särskilt användbart för att testa felhantering och fördröjda svar. AI har varit ett användbart stöd när jag har behövt förstå felmeddelanden och hitta lösningar, men jag har också lärt mig vikten av att själv granska och testa den kod som föreslås. Sammantaget har arbetet gjort mig mer medveten om hur viktigt kvalitetssäkring är vid frontendutveckling.

---

## 🎨 Design och utvecklingsbeslut

GameVault har en mörk design med lila och blå färgdetaljer för att skapa en modern gamingkänsla.

Jag har lagt stor vikt vid att skapa ett tydligt gränssnitt som är enkelt att navigera och fungerar på olika skärmstorlekar.

### Steam Library – borttagen funktion

Under utvecklingen hade jag även en idé om att integrera Steam Library i GameVault.

Tanken var att användaren skulle kunna koppla sitt Steam-konto och automatiskt hämta sina spel och sin speltid.

Efter att ha undersökt lösningen insåg jag att det skulle krävas en separat backend med ytterligare serverfunktionalitet. Det visade sig vara mer komplicerat än jag först hade räknat med.

Jag valde därför att ta bort Steam Library och istället fokusera på projektets kärnfunktioner. På så sätt kunde jag lägga mer tid på att utveckla och förbättra CRUD-funktionaliteten, användarupplevelsen och själva spelbiblioteket.

## 🚀 Kom igång

### Förutsättningar

- Node.js
- npm

### Installation

1. Klona repot:

```bash
git clone https://github.com/minza-42/game_vault.git
```

2. Navigera till projektmappen:

```bash
cd game_vault
```

3. Installera beroenden:

```bash
npm install
```

4. Starta utvecklingsservern:

```bash
npm run dev
```

5. Öppna den lokala adressen som Vite visar i terminalen.

## 📁 Projektstruktur

```text
game_vault/
├── e2e/
│   └── games.spec.ts
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── tests/
│   │   ├── AddGame.integration.test.tsx
│   │   ├── Games.integration.test.tsx
│   │   ├── gameService.test.ts
│   │   └── setup.ts
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── playwright.config.ts
├── vite.config.ts
└── README.md
```

## 🌐 Publicering

GameVault är publicerad med Vercel.

**Webbplats:** [GameVault](https://game-vault-rose.vercel.app/)

**GitHub:** [game_vault repo](https://github.com/minza-42/game_vault)

---
