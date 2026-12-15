// Resultatet av tillgänglighetsanalysen. Bedömningen bygger på en automatisk
// granskning av alla byggda sidor med axe-core (dator- och mobilbredd) och på
// kompletterande kontroller av tangentbord, förstoring, textavstånd och
// struktur. Bristerna som hittades är åtgärdade och testerna körda om.
// Uppdatera datumen, siffrorna och bedömningarna när analysen görs om.

export const granskningsdatum = '15 december 2026';
export const atgardsdatum = '15 december 2026';
/** Antal sidor som testades om efter åtgärderna, den här sidan inräknad. */
export const antalSidor = 304;

export type Resultat =
  | 'Uppfyllt'
  | 'Uppfyllt med anmärkning'
  | 'Delvis'
  | 'Ej uppfyllt'
  | 'Ej tillämpligt';

export interface Kriterium {
  nummer: string;
  namn: string;
  niva: 'A' | 'AA';
  resultat: Resultat;
  kommentar: string;
}

export interface Brist {
  rubrik: string;
  status: 'Åtgärdad' | 'Kvarstår';
  allvar: 'Allvarlig' | 'Måttlig' | 'Förbättring';
  kriterier: string[];
  var: string;
  problem: string;
  paverkar: string;
  atgard: string;
}

export const principer = [
  {
    nummer: 1,
    namn: 'Möjlig att uppfatta',
    beskrivning: 'Information och gränssnitt ska gå att uppfatta, oavsett vilket sinne du använder.',
  },
  {
    nummer: 2,
    namn: 'Hanterbar',
    beskrivning: 'Allt ska gå att använda, oavsett om du använder mus, tangentbord, pekskärm eller röst.',
  },
  {
    nummer: 3,
    namn: 'Begriplig',
    beskrivning: 'Innehåll och funktioner ska vara lätta att förstå och bete sig förutsägbart.',
  },
  {
    nummer: 4,
    namn: 'Robust',
    beskrivning: 'Koden ska fungera med olika webbläsare och hjälpmedel, som skärmläsare.',
  },
];

export const brister: Brist[] = [
  {
    rubrik: 'Huvudmenyn försvann i smala fönster',
    status: 'Åtgärdad',
    allvar: 'Allvarlig',
    kriterier: ['1.4.4', '1.4.10'],
    var: 'Alla sidor, när fönstret var smalare än 768 pixlar.',
    problem:
      'Menyn i sidhuvudet doldes helt och det fanns ingen menyknapp i stället. Det gällde i mobilen, men också på en dator när du zoomade till 200 procent eller mer.',
    paverkar: 'Dig som använder mobil eller förstorar sidan för att se bättre.',
    atgard:
      'Sidhuvudet har nu en knapp, "Visa menyn", som fäller ut samma länkar som huvudmenyn. Knappen berättar för skärmläsare om menyn är öppen, och Esc stänger menyn och flyttar fokus tillbaka till knappen.',
  },
  {
    rubrik: 'Knappar, kort och text blev bredare än skärmen',
    status: 'Åtgärdad',
    allvar: 'Allvarlig',
    kriterier: ['1.4.10'],
    var: 'Katalogernas startsidor, målarkitekturens startsida, alla API-sidor och ett fyrtiotal tjänste- och SBOM-sidor, i 320 pixlars bredd.',
    problem:
      'Knappar med lång text, som "Ladda ner OpenAPI-specifikationen (YAML)", radbröts inte utan klipptes. Kort, brödsmulor, faktarutor och långa ord som konfigurationsnamn gjorde sidan bredare än skärmen, så att du fick rulla i sidled.',
    paverkar: 'Dig som har en liten skärm eller zoomar till 400 procent.',
    atgard:
      'Knapptexter, brödsmulor och långa ord radbryts nu, och kort och faktarutor krymper med skärmen. Alla sidor får plats i 320 pixlars bredd utan sidledsrullning.',
  },
  {
    rubrik: 'Swagger UI hade låg kontrast och fel struktur',
    status: 'Åtgärdad',
    allvar: 'Allvarlig',
    kriterier: ['1.3.1', '1.4.3', '2.1.1', '2.5.8', '3.1.2', '4.1.2'],
    var: 'Alla 70 sidor med interaktiv API-dokumentation (Swagger UI) i API-katalogen.',
    problem:
      'Swagger UI är ett färdigt verktyg från en annan leverantör. Metodmärken, parametertexter, kodexempel och utfasade anrop hade för låg kontrast. Sidan fick två huvudlandmärken och två H1-rubriker. Knapparna som fäller ut ett anrop innehöll länkar, vissa knappar var mindre än 24 × 24 pixlar, kodexemplen gick inte att rulla med tangentbord och avstängda fält saknade namn. Det engelska gränssnittet var inte märkt som engelska.',
    paverkar: 'Dig som använder skärmläsare, har nedsatt syn eller bara använder tangentbord.',
    atgard:
      'Swagger UI-delen är märkt som engelska och har fått en egen H2-rubrik. Dubbletterna av rubrik och huvudlandmärke är borttagna, liksom länkarna i knapparna och de små hänglåsknapparna. Texterna har fått designsystemets textfärger och syntaxmarkeringen är avstängd. Kodexempel kan få fokus och fält har fått namn.',
  },
  {
    rubrik: 'Rullbara ytor gick inte att nå med tangentbord',
    status: 'Åtgärdad',
    allvar: 'Måttlig',
    kriterier: ['2.1.1'],
    var: 'Tabellerna på tjänste-, API- och SBOM-sidorna i mobilbredd och diagrammet på sidan om ekosystemet.',
    problem:
      'När en tabell eller ett diagram var bredare än skärmen kunde ytan inte få tangentbordsfokus, så i till exempel Safari gick det inte att rulla med piltangenterna.',
    paverkar: 'Dig som bara använder tangentbord.',
    atgard:
      'En yta som är bredare än skärmen kan nu få fokus och har ett namn som beskriver innehållet, till exempel "Tredjepartskomponenter i Agreement". Får innehållet plats är ytan en vanlig behållare.',
  },
  {
    rubrik: 'Det fanns ingen länk för att hoppa direkt till innehållet',
    status: 'Åtgärdad',
    allvar: 'Förbättring',
    kriterier: ['2.4.1'],
    var: 'Alla sidor.',
    problem:
      'Den som använder tangentbord utan skärmläsare fick tabba förbi logotypen och menyn – upp till nio länkar – på varje sida.',
    paverkar: 'Dig som använder tangentbord eller kontaktstyrning.',
    atgard:
      'Första tabbstoppet på varje sida är nu länken "Hoppa till innehållet". Den syns när den får fokus och flyttar fokus till sidans huvudinnehåll.',
  },
  {
    rubrik: 'Länkar öppnade nytt fönster utan förvarning',
    status: 'Åtgärdad',
    allvar: 'Förbättring',
    kriterier: ['3.2.5 (nivå AAA)'],
    var: 'Länken "Öppna bilden i full storlek" på sidorna om ekosystemet och designprinciperna.',
    problem: 'Länken öppnade diagrammet i en ny flik utan att tala om det.',
    paverkar: 'Dig som använder skärmläsare eller har kognitiva svårigheter.',
    atgard: 'Länkarna öppnas nu i samma flik. Du kommer tillbaka med webbläsarens bakåtknapp.',
  },
  {
    rubrik: 'Sidhuvudet var inte märkt som sidhuvud',
    status: 'Åtgärdad',
    allvar: 'Förbättring',
    kriterier: ['1.3.1', '2.5.3'],
    var: 'Alla sidor.',
    problem:
      'Sidhuvudet var ett navigationslandmärke utan namn i stället för ett sidhuvud. Logotypens text "Utveckling" och "Sundsvalls kommun" låg utan mellanrum i koden, så testverktyg varnade för att länkens namn inte matchade texten.',
    paverkar: 'Dig som navigerar med skärmläsare via landmärken eller styr med rösten.',
    atgard:
      'Sidhuvudet är nu ett eget landmärke med huvudmenyn som enda navigation i sig, och logotypens text har ett mellanslag.',
  },
];

export const kriterier: Kriterium[] = [
  // 1. Möjlig att uppfatta
  { nummer: '1.1.1', namn: 'Icke-textinnehåll', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Alla bilder har alt-text. Diagrammen har utförlig alt-text och bildtext.' },
  { nummer: '1.2.1', namn: 'Enbart ljud och enbart video (förinspelat)', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inget ljud eller video.' },
  { nummer: '1.2.2', namn: 'Undertexter (förinspelat)', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har ingen video.' },
  { nummer: '1.2.3', namn: 'Syntolkning eller mediaalternativ (förinspelat)', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har ingen video.' },
  { nummer: '1.2.4', namn: 'Undertexter (direktsänt)', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inga direktsändningar.' },
  { nummer: '1.2.5', namn: 'Syntolkning (förinspelat)', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har ingen video.' },
  { nummer: '1.3.1', namn: 'Information och relationer', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Rubriker, listor, tabeller och landmärken är rätt kodade, även i Swagger UI efter åtgärd 3 och 7.' },
  { nummer: '1.3.2', namn: 'Meningsfull ordningsföljd', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Läsordningen i koden följer den visuella ordningen.' },
  { nummer: '1.3.3', namn: 'Sensoriska kännetecken', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Instruktioner bygger inte på form, färg eller placering.' },
  { nummer: '1.3.4', namn: 'Visningsriktning', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Sidorna fungerar både stående och liggande.' },
  { nummer: '1.3.5', namn: 'Identifiera inmatningens syfte', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen frågar inte efter personuppgifter.' },
  { nummer: '1.4.1', namn: 'Användning av färg', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Färg används aldrig som enda sätt att förmedla information. Länkar i text är understrukna.' },
  { nummer: '1.4.2', namn: 'Ljudkontroll', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Inget ljud spelas upp.' },
  { nummer: '1.4.3', namn: 'Kontrast (minimum)', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'All text har minst 4,5:1 i kontrast, även i Swagger UI efter åtgärd 3.' },
  { nummer: '1.4.4', namn: 'Ändra textstorlek', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Texten går att förstora till 200 procent. Menyn finns kvar som mobilmeny, se åtgärd 1.' },
  { nummer: '1.4.5', namn: 'Bilder av text', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Text visas som text. Diagrammens etiketter är en del av grafiken och beskrivs i alt-texten.' },
  { nummer: '1.4.10', namn: 'Anpassning till skärmstorlek', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Alla sidor får plats i 320 pixlars bredd utan sidledsrullning. Breda tabeller och diagram rullas för sig. Se åtgärd 1 och 2.' },
  { nummer: '1.4.11', namn: 'Kontrast för icke-textinnehåll', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Fokusmarkeringar, kortkanter och formulärfält har tillräcklig kontrast (stickprov).' },
  { nummer: '1.4.12', namn: 'Textavstånd', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Ingen text klipps eller överlappar med ökat rad-, stycke-, ord- och teckenavstånd.' },
  { nummer: '1.4.13', namn: 'Innehåll vid hovring eller fokus', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Webbplatsen visar inga verktygstips eller menyer vid hovring.' },
  // 2. Hanterbar
  { nummer: '2.1.1', namn: 'Tangentbord', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Allt går att använda med tangentbord, även rullbara tabeller, diagram och kodexempel. Se åtgärd 4.' },
  { nummer: '2.1.2', namn: 'Ingen tangentbordsfälla', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Fokus kan alltid flyttas vidare, även genom Swagger UI.' },
  { nummer: '2.1.4', namn: 'Kortkommandon med tecken', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inga kortkommandon.' },
  { nummer: '2.2.1', namn: 'Justerbar tidsgräns', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inga tidsgränser.' },
  { nummer: '2.2.2', namn: 'Pausa, stoppa, dölj', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Inget innehåll rör sig eller uppdateras automatiskt.' },
  { nummer: '2.3.1', namn: 'Tre blinkningar eller under tröskelvärdet', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Inget innehåll blinkar.' },
  { nummer: '2.4.1', namn: 'Hoppa förbi block', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Länken "Hoppa till innehållet" och landmärken gör det möjligt att hoppa förbi menyn. Se åtgärd 5.' },
  { nummer: '2.4.2', namn: 'Sidans titel', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Alla sidor har en unik titel som beskriver sidan och sektionen.' },
  { nummer: '2.4.3', namn: 'Fokusordning', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Fokus följer sidans visuella ordning.' },
  { nummer: '2.4.4', namn: 'Länkars syfte (i sitt sammanhang)', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Länktexterna beskriver målet. Länkar till andra webbplatser är märkta med en ikon.' },
  { nummer: '2.4.5', namn: 'Flera sätt', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Meny, sidfot, brödsmulor och sökning i katalogerna.' },
  { nummer: '2.4.6', namn: 'Rubriker och etiketter', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Rubriker och etiketter beskriver innehållet.' },
  { nummer: '2.4.7', namn: 'Synligt fokus', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Alla interaktiva element får en tydlig fokusram.' },
  { nummer: '2.4.11', namn: 'Fokus inte dolt (minimum)', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Inga fasta sidhuvuden eller rutor döljer elementet med fokus.' },
  { nummer: '2.5.1', namn: 'Pekargester', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Inga funktioner kräver gester med flera fingrar eller banor.' },
  { nummer: '2.5.2', namn: 'Avbryta pekarinteraktion', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Knappar och länkar aktiveras när du släpper, som standard.' },
  { nummer: '2.5.3', namn: 'Etikett i namn', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Länkarnas och knapparnas namn innehåller den synliga texten. Se åtgärd 7.' },
  { nummer: '2.5.4', namn: 'Rörelseaktivering', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Inga funktioner styrs av att du rör eller skakar enheten.' },
  { nummer: '2.5.7', namn: 'Dragrörelser', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Inga funktioner kräver att du drar.' },
  { nummer: '2.5.8', namn: 'Målstorlek (minimum)', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Klickytorna är minst 24 × 24 pixlar eller har tillräckligt avstånd. Länkar i löptext är undantagna.' },
  // 3. Begriplig
  { nummer: '3.1.1', namn: 'Språk på sidan', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Alla sidor är märkta med lang="sv".' },
  { nummer: '3.1.2', namn: 'Språk för textdelar', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Swagger UI-delen, som är på engelska, är märkt som engelska. Se åtgärd 3.' },
  { nummer: '3.2.1', namn: 'Fokus', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Inget oväntat händer när ett element får fokus.' },
  { nummer: '3.2.2', namn: 'Inmatning', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Sökningen filtrerar listan på samma sida utan att flytta dig.' },
  { nummer: '3.2.3', namn: 'Konsekvent navigering', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Menyn och sidfoten ser likadana ut och ligger på samma plats på alla sidor.' },
  { nummer: '3.2.4', namn: 'Konsekvent identifiering', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Samma funktioner har samma namn överallt.' },
  { nummer: '3.2.6', namn: 'Konsekvent hjälp', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Kontaktuppgifterna ligger på samma plats i sidfoten på alla sidor.' },
  { nummer: '3.3.1', namn: 'Identifiering av fel', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inga formulär som kan ge fel.' },
  { nummer: '3.3.2', namn: 'Etiketter eller instruktioner', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Sökfält, filter och sortering har synliga etiketter.' },
  { nummer: '3.3.3', namn: 'Förslag vid fel', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inga formulär som kan ge fel.' },
  { nummer: '3.3.4', namn: 'Förhindra fel (juridiska, ekonomiska, data)', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Du kan inte skicka in uppgifter via webbplatsen.' },
  { nummer: '3.3.7', namn: 'Redundant inmatning', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inga flerstegsformulär.' },
  { nummer: '3.3.8', namn: 'Tillgänglig autentisering (minimum)', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har ingen inloggning.' },
  // 4. Robust
  { nummer: '4.1.2', namn: 'Namn, roll, värde', niva: 'A', resultat: 'Uppfyllt med anmärkning', kommentar: 'Namn, roller och tillstånd är rätt kodade. I Swagger UI rättas de efter att verktyget har ritat sidan, se avsnittet Det här återstår.' },
  { nummer: '4.1.3', namn: 'Statusmeddelanden', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Antalet sökträffar meddelas skärmläsare via en statusregion.' },
];
