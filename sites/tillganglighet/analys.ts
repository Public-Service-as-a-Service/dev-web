// Resultatet av tillgänglighetsanalysen. Bedömningen bygger på en automatisk
// granskning av alla byggda sidor med axe-core (dator- och mobilbredd) och på
// kompletterande kontroller av tangentbord, förstoring, textavstånd och
// struktur. Uppdatera datumet, siffrorna och bedömningarna när analysen görs om.

export const granskningsdatum = '15 december 2026';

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
    rubrik: 'Huvudmenyn försvinner i smala fönster',
    allvar: 'Allvarlig',
    kriterier: ['1.4.4', '1.4.10'],
    var: 'Alla sidor, när fönstret är smalare än 768 pixlar.',
    problem:
      'Menyn i sidhuvudet döljs helt och det finns ingen menyknapp i stället. Det gäller i mobilen, men också på en dator när du zoomar till 200 procent eller mer. Länkarna till sektionerna finns kvar i sidfoten, men genvägarna till avsnitten på sidan försvinner.',
    paverkar:
      'Dig som använder mobil eller förstorar sidan för att se bättre. Du måste rulla till sidfoten för att byta sektion.',
    atgard:
      'Vi lägger till en mobilmeny med designsystemets sidhuvud, som har stöd för det (egenskapen mobileMenu i Header). Ändringen görs i @sundsvall/chrome och gäller då alla sidor.',
  },
  {
    rubrik: 'Knappar och kort blir bredare än skärmen',
    allvar: 'Allvarlig',
    kriterier: ['1.4.10'],
    var: 'Webbkatalogens och API-katalogens startsidor, målarkitekturens startsida och alla API-sidor, i 320 pixlars bredd.',
    problem:
      'Knappar med lång text, som "Ladda ner OpenAPI-specifikationen (YAML)" och "Besök Sundsvalls kommun på GitHub", bryts inte till flera rader. De sticker ut till höger och klipps, och hela sidan får en vågrät rullist. Korten i katalogerna blir också några pixlar för breda.',
    paverkar: 'Dig som har en liten skärm eller zoomar till 400 procent.',
    atgard:
      'Vi låter knapptexten radbrytas i smala fönster och ser till att korten aldrig blir bredare än sin behållare.',
  },
  {
    rubrik: 'Swagger UI har låg kontrast och fel struktur',
    allvar: 'Allvarlig',
    kriterier: ['1.3.1', '1.4.3', '2.5.8', '3.1.2', '4.1.2'],
    var: 'Alla 70 sidor med interaktiv API-dokumentation (Swagger UI) i API-katalogen.',
    problem:
      'Swagger UI är ett färdigt verktyg från en annan leverantör. Det ger 1 531 element med för låg textkontrast, till exempel versionsmärken och grå beskrivningstexter. Sidan får två huvudlandmärken (main) och två H1-rubriker, och rubriknivåerna hoppar från H1 till H3. Knapparna som fäller ut ett anrop innehåller andra knappar och länkar, vilket förvirrar skärmläsare (1 222 fall). Gränssnittet är på engelska men inte märkt som engelska, så en svensk skärmläsarröst läser upp det. På två sidor är vissa knappar mindre än 24 × 24 pixlar.',
    paverkar:
      'Dig som använder skärmläsare, har nedsatt syn eller använder röststyrning. Utvecklare är den huvudsakliga målgruppen för sidorna.',
    atgard:
      'Vi märker Swagger UI-delen med lang="en" och ersätter dess huvudlandmärke och dubbla rubrik med egna komponenter. Kontrastbristerna går inte att rätta utan att skriva egen CSS för verktyget. Vi utreder därför om vi i stället ska visa API:ernas anrop med designsystemets komponenter. Tills vidare finns hela specifikationen att ladda ner som YAML-fil från varje API-sida.',
  },
  {
    rubrik: 'Rullbara ytor går inte att nå med tangentbord i alla webbläsare',
    allvar: 'Måttlig',
    kriterier: ['2.1.1'],
    var: 'Tabellerna på tjänste-, API- och SBOM-sidorna i mobilbredd (162 sidor) och diagrammet på sidan om ekosystemet.',
    problem:
      'När en tabell eller ett diagram är bredare än skärmen kan du rulla i sidled med mus eller finger. Ytan kan inte få tangentbordsfokus, så i webbläsare som inte gör det automatiskt, till exempel Safari, kan du inte rulla med piltangenterna.',
    paverkar: 'Dig som bara använder tangentbord, särskilt i Safari.',
    atgard:
      'Vi gör rullbara ytor fokuserbara och ger dem ett namn som beskriver innehållet, så att de också går att hitta med skärmläsare.',
  },
  {
    rubrik: 'Det finns ingen länk för att hoppa direkt till innehållet',
    allvar: 'Förbättring',
    kriterier: ['2.4.1'],
    var: 'Alla sidor.',
    problem:
      'Sidorna har landmärken, så skärmläsare kan hoppa till huvudinnehållet. Men den som använder tangentbord utan skärmläsare måste tabba förbi logotypen och menyn – upp till nio länkar – på varje sida.',
    paverkar: 'Dig som använder tangentbord eller kontaktstyrning.',
    atgard:
      'Vi lägger till en länk "Hoppa till innehållet" som första element i sidhuvudet, synlig när den får fokus.',
  },
  {
    rubrik: 'Länkar öppnar nytt fönster utan förvarning',
    allvar: 'Förbättring',
    kriterier: ['3.2.5 (nivå AAA)'],
    var: 'Länken "Öppna bilden i full storlek" på sidorna om ekosystemet och designprinciperna.',
    problem:
      'Länken öppnar diagrammet i en ny flik utan att tala om det. Det kan vara svårt att hitta tillbaka, särskilt med skärmläsare. Övriga länkar som öppnar nytt fönster är märkta.',
    paverkar: 'Dig som använder skärmläsare eller har kognitiva svårigheter.',
    atgard: 'Vi låter länkarna öppnas i samma flik eller märker dem med "öppnas i ny flik".',
  },
  {
    rubrik: 'Sidhuvudet är inte märkt som sidhuvud',
    allvar: 'Förbättring',
    kriterier: ['1.3.1', '2.5.3'],
    var: 'Alla sidor.',
    problem:
      'Sidhuvudet är ett navigationslandmärke utan namn i stället för ett sidhuvud (banner). Logotypens text "Utveckling" och "Sundsvalls kommun" ligger dessutom utan mellanrum i koden, vilket gör att testverktyg varnar för att länkens namn inte matchar texten. Vår bedömning är att kriteriet ändå är uppfyllt, eftersom namnet innehåller den synliga texten.',
    paverkar: 'Dig som navigerar med skärmläsare via landmärken.',
    atgard:
      'Vi tar upp sidhuvudets landmärke och logotypens text med designsystemet, eftersom båda kommer från dess komponenter.',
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
  { nummer: '1.3.1', namn: 'Information och relationer', niva: 'A', resultat: 'Delvis', kommentar: 'Rubriker, listor och tabeller är rätt kodade. Swagger UI har två main-landmärken och rubriknivåer som hoppar. Se brist 3 och 7.' },
  { nummer: '1.3.2', namn: 'Meningsfull ordningsföljd', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Läsordningen i koden följer den visuella ordningen.' },
  { nummer: '1.3.3', namn: 'Sensoriska kännetecken', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Instruktioner bygger inte på form, färg eller placering.' },
  { nummer: '1.3.4', namn: 'Visningsriktning', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Sidorna fungerar både stående och liggande.' },
  { nummer: '1.3.5', namn: 'Identifiera inmatningens syfte', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen frågar inte efter personuppgifter.' },
  { nummer: '1.4.1', namn: 'Användning av färg', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Färg används aldrig som enda sätt att förmedla information. Länkar i text är understrukna.' },
  { nummer: '1.4.2', namn: 'Ljudkontroll', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Inget ljud spelas upp.' },
  { nummer: '1.4.3', namn: 'Kontrast (minimum)', niva: 'AA', resultat: 'Delvis', kommentar: 'Uppfyllt på alla sidor utom de 70 med Swagger UI. Se brist 3.' },
  { nummer: '1.4.4', namn: 'Ändra textstorlek', niva: 'AA', resultat: 'Delvis', kommentar: 'Texten går att förstora till 200 procent, men då försvinner huvudmenyn. Se brist 1.' },
  { nummer: '1.4.5', namn: 'Bilder av text', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Text visas som text. Diagrammens etiketter är en del av grafiken och beskrivs i alt-texten.' },
  { nummer: '1.4.10', namn: 'Anpassning till skärmstorlek', niva: 'AA', resultat: 'Ej uppfyllt', kommentar: 'I 320 pixlars bredd döljs menyn och knappar klipps. Se brist 1 och 2.' },
  { nummer: '1.4.11', namn: 'Kontrast för icke-textinnehåll', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Fokusmarkeringar, kortkanter och formulärfält har tillräcklig kontrast (stickprov).' },
  { nummer: '1.4.12', namn: 'Textavstånd', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Ingen text klipps eller överlappar med ökat rad-, stycke-, ord- och teckenavstånd.' },
  { nummer: '1.4.13', namn: 'Innehåll vid hovring eller fokus', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Webbplatsen visar inga verktygstips eller menyer vid hovring.' },
  // 2. Hanterbar
  { nummer: '2.1.1', namn: 'Tangentbord', niva: 'A', resultat: 'Delvis', kommentar: 'Allt går att använda med tangentbord, men rullbara tabeller och diagram kan inte få fokus i alla webbläsare. Se brist 4.' },
  { nummer: '2.1.2', namn: 'Ingen tangentbordsfälla', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Fokus kan alltid flyttas vidare, även genom Swagger UI.' },
  { nummer: '2.1.4', namn: 'Kortkommandon med tecken', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inga kortkommandon.' },
  { nummer: '2.2.1', namn: 'Justerbar tidsgräns', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Webbplatsen har inga tidsgränser.' },
  { nummer: '2.2.2', namn: 'Pausa, stoppa, dölj', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Inget innehåll rör sig eller uppdateras automatiskt.' },
  { nummer: '2.3.1', namn: 'Tre blinkningar eller under tröskelvärdet', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Inget innehåll blinkar.' },
  { nummer: '2.4.1', namn: 'Hoppa förbi block', niva: 'A', resultat: 'Uppfyllt med anmärkning', kommentar: 'Landmärken gör det möjligt att hoppa förbi menyn, men en synlig hopplänk saknas. Se brist 5.' },
  { nummer: '2.4.2', namn: 'Sidans titel', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Alla sidor har en unik titel som beskriver sidan och sektionen.' },
  { nummer: '2.4.3', namn: 'Fokusordning', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Fokus följer sidans visuella ordning.' },
  { nummer: '2.4.4', namn: 'Länkars syfte (i sitt sammanhang)', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Länktexterna beskriver målet.' },
  { nummer: '2.4.5', namn: 'Flera sätt', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Meny, sidfot, brödsmulor och sökning i katalogerna.' },
  { nummer: '2.4.6', namn: 'Rubriker och etiketter', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Rubriker och etiketter beskriver innehållet.' },
  { nummer: '2.4.7', namn: 'Synligt fokus', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Alla interaktiva element får en tydlig fokusram.' },
  { nummer: '2.4.11', namn: 'Fokus inte dolt (minimum)', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Inga fasta sidhuvuden eller rutor döljer elementet med fokus.' },
  { nummer: '2.5.1', namn: 'Pekargester', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Inga funktioner kräver gester med flera fingrar eller banor.' },
  { nummer: '2.5.2', namn: 'Avbryta pekarinteraktion', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Knappar och länkar aktiveras när du släpper, som standard.' },
  { nummer: '2.5.3', namn: 'Etikett i namn', niva: 'A', resultat: 'Uppfyllt med anmärkning', kommentar: 'Logotyplänkens namn innehåller den synliga texten, men testverktyg varnar. Se brist 7.' },
  { nummer: '2.5.4', namn: 'Rörelseaktivering', niva: 'A', resultat: 'Ej tillämpligt', kommentar: 'Inga funktioner styrs av att du rör eller skakar enheten.' },
  { nummer: '2.5.7', namn: 'Dragrörelser', niva: 'AA', resultat: 'Ej tillämpligt', kommentar: 'Inga funktioner kräver att du drar.' },
  { nummer: '2.5.8', namn: 'Målstorlek (minimum)', niva: 'AA', resultat: 'Delvis', kommentar: 'Uppfyllt utom för små knappar i Swagger UI på två sidor. Länkar i löptext är undantagna. Se brist 3.' },
  // 3. Begriplig
  { nummer: '3.1.1', namn: 'Språk på sidan', niva: 'A', resultat: 'Uppfyllt', kommentar: 'Alla sidor är märkta med lang="sv".' },
  { nummer: '3.1.2', namn: 'Språk för textdelar', niva: 'AA', resultat: 'Ej uppfyllt', kommentar: 'Swagger UI och API-beskrivningarna på engelska är inte märkta som engelska. Se brist 3.' },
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
  { nummer: '4.1.2', namn: 'Namn, roll, värde', niva: 'A', resultat: 'Delvis', kommentar: 'Uppfyllt utom i Swagger UI, där knappar innehåller andra interaktiva element. Se brist 3.' },
  { nummer: '4.1.3', namn: 'Statusmeddelanden', niva: 'AA', resultat: 'Uppfyllt', kommentar: 'Antalet sökträffar meddelas skärmläsare via en statusregion.' },
];
