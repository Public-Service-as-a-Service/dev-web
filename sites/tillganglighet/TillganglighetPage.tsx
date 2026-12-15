import { Label, Link } from '@sk-web-gui/react';
import {
  FactBox,
  Hero,
  NoteBox,
  PageSection,
  SiteFooter,
  SiteHeader,
  TwoColumns,
  footerLinks,
  sectionLinks,
} from '@sundsvall/chrome';
import React from 'react';
import { brister, granskningsdatum, kriterier, principer, type Resultat } from './analys';

const menu = [
  ...sectionLinks(),
  { label: 'Sammanfattning', href: '#sammanfattning' },
  { label: 'Brister', href: '#brister' },
  { label: 'Alla kriterier', href: '#kriterier' },
  { label: 'Rapportera', href: '#rapportera' },
];

const resultatfarg: Record<Resultat, string> = {
  Uppfyllt: 'gronsta',
  'Uppfyllt med anmärkning': 'vattjom',
  Delvis: 'warning',
  'Ej uppfyllt': 'error',
  'Ej tillämpligt': 'tertiary',
};

const allvarfarg = { Allvarlig: 'error', Måttlig: 'warning', Förbättring: 'vattjom' } as const;

function antal(resultat: Resultat) {
  return kriterier.filter((k) => k.resultat === resultat).length;
}

function Stycke({ rubrik, children }: { rubrik: string; children: React.ReactNode }) {
  return (
    <p className="mt-8 mb-0">
      <strong>{rubrik}</strong> {children}
    </p>
  );
}

export function TillganglighetPage() {
  const tillampliga = kriterier.length - antal('Ej tillämpligt');
  const uppfyllda = antal('Uppfyllt') + antal('Uppfyllt med anmärkning');

  return (
    <>
      <SiteHeader menu={menu} />
      <main>
        <Hero
          kicker="Om webbplatsen"
          title="Tillgänglighet"
          lead="Vi vill att alla ska kunna använda webbplatsen, oavsett hur du tar del av den. Här redovisar vi en fullständig analys av webbplatsen mot WCAG 2.2 nivå AA: vad som fungerar, vad som brister och hur vi åtgärdar det."
        />

        <PageSection id="sammanfattning">
          <TwoColumns
            aside={
              <FactBox
                title="Analysen i siffror"
                items={[
                  <>
                    Granskad: <strong>{granskningsdatum}</strong>
                  </>,
                  <>
                    <strong>303 sidor</strong> testade automatiskt, i dator- och mobilbredd
                  </>,
                  <>
                    <strong>{uppfyllda} av {tillampliga}</strong> tillämpliga kriterier uppfyllda
                  </>,
                  <>
                    <strong>{antal('Delvis') + antal('Ej uppfyllt')} kriterier</strong> med brister
                  </>,
                  <>
                    <strong>{brister.length} brister</strong> beskrivna nedan
                  </>,
                ]}
                links={[
                  { label: 'Gå till bristerna', href: '#brister' },
                  { label: 'Se alla kriterier', href: '#kriterier' },
                ]}
              />
            }
          >
            <h2 className="font-header">Sammanfattning</h2>
            <p className="text-lead">
              Webbplatsen <strong>uppfyller delvis</strong> kraven i WCAG 2.2 nivå AA, som lagen
              om tillgänglighet till digital offentlig service (DOS-lagen) hänvisar till.
            </p>
            <p>
              Startsidan, målarkitekturen och katalogernas egna sidor fungerar i stort sett bra. De
              är byggda med Sundsvalls kommuns designsystem, har tydlig rubrikstruktur, språket
              är rätt angivet och allt går att använda med tangentbord. Texten har god kontrast och
              tål både förstoring och ökat textavstånd.
            </p>
            <p>De största bristerna finns på tre ställen:</p>
            <ul className="flex list-disc flex-col gap-8 pl-20">
              <li>
                <strong>Huvudmenyn försvinner i smala fönster</strong> – i mobilen och när du
                zoomar till 200 procent eller mer – och ersätts inte av någon annan meny.
              </li>
              <li>
                <strong>Vissa knappar och kort blir bredare än skärmen</strong> i mobilbredd, så att
                du måste rulla i sidled.
              </li>
              <li>
                <strong>Sidorna med Swagger UI</strong> (den interaktiva API-dokumentationen) har
                låg kontrast, fel struktur för skärmläsare och engelsk text som inte är märkt som
                engelska.
              </li>
            </ul>
          </TwoColumns>
        </PageSection>

        <PageSection id="metod" alt>
          <h2 className="font-header">Så har vi testat</h2>
          <p className="text-lead">
            Vi har testat hela webbplatsen – inte ett urval – med automatiska verktyg och
            kompletterat med kontroller som verktygen inte klarar själva.
          </p>
          <div className="mt-24 grid gap-24 md:grid-cols-2">
            <div>
              <h3 className="font-header">Automatisk granskning</h3>
              <ul className="flex list-disc flex-col gap-8 pl-20">
                <li>
                  Alla <strong>303 sidor</strong>: startsidan, målarkitekturens 3 sidor,
                  webbkatalogens 73 sidor och API-katalogens 226 sidor.
                </li>
                <li>
                  Varje sida är testad i <strong>datorbredd (1 280 pixlar)</strong> och{' '}
                  <strong>mobilbredd (375 pixlar)</strong>.
                </li>
                <li>
                  Verktyg: axe-core 4.14 i Chromium 158, med reglerna för WCAG 2.0, 2.1 och 2.2
                  på nivå A och AA samt bästa praxis.
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-header">Kompletterande kontroller</h3>
              <ul className="flex list-disc flex-col gap-8 pl-20">
                <li>Tangentbord: tabbordning, synligt fokus och att du inte fastnar någonstans.</li>
                <li>
                  Förstoring: sidorna i 320 pixlars bredd (som 400 procents zoom) och 640 pixlar
                  (som 200 procent).
                </li>
                <li>Ökat textavstånd enligt kriterium 1.4.12, och att ingen text klipps.</li>
                <li>
                  Struktur: sidtitlar, språk, rubriknivåer, landmärken, alt-texter, länktexter och
                  statusmeddelanden i sökningen.
                </li>
                <li>Bedömning av varje kriterium i WCAG 2.2 nivå A och AA – 55 stycken.</li>
              </ul>
            </div>
          </div>
          <NoteBox>
            Automatiska verktyg hittar ungefär hälften av alla tillgänglighetsproblem. Vi har inte
            testat med användare eller med skärmläsare som NVDA, JAWS eller VoiceOver. Det är
            nästa steg.
          </NoteBox>
        </PageSection>

        <PageSection id="brister">
          <h2 className="font-header">Brister vi har hittat</h2>
          <p className="text-lead">
            Bristerna står i den ordning vi tänker åtgärda dem. Allvarliga brister hindrar någon
            från att använda en del av webbplatsen. Måttliga brister gör det svårare. Förbättringar
            bryter inte mot kraven men gör webbplatsen bättre.
          </p>
          <ol className="mt-32 flex flex-col gap-24 pl-0 list-none">
            {brister.map((brist, index) => (
              <li
                key={brist.rubrik}
                className="rounded-cards border-1 border-divider bg-background-content p-24"
              >
                <div className="flex flex-wrap gap-8">
                  <Label inverted color={allvarfarg[brist.allvar]}>
                    {brist.allvar}
                  </Label>
                  {brist.kriterier.map((k) => (
                    <Label key={k} inverted color="tertiary">
                      {k}
                    </Label>
                  ))}
                </div>
                <h3 className="font-header mt-12 mb-0">
                  {index + 1}. {brist.rubrik}
                </h3>
                <Stycke rubrik="Var:">{brist.var}</Stycke>
                <Stycke rubrik="Vad händer:">{brist.problem}</Stycke>
                <Stycke rubrik="Vem påverkas:">{brist.paverkar}</Stycke>
                <Stycke rubrik="Så åtgärdar vi det:">{brist.atgard}</Stycke>
              </li>
            ))}
          </ol>
        </PageSection>

        <PageSection id="fungerar" alt>
          <h2 className="font-header">Det här fungerar bra</h2>
          <ul className="mt-16 grid list-disc gap-x-32 gap-y-8 pl-20 md:grid-cols-2">
            <li>Alla sidor har en unik, beskrivande sidtitel och är märkta som svenska.</li>
            <li>Varje sida har en H1 och rubriknivåer som följer varandra.</li>
            <li>
              Alla bilder har alt-text och diagrammen har bildtext. På tjänste- och API-sidorna finns
              diagrammens uppgifter också som text och tabeller.
            </li>
            <li>Brödtext och rubriker har tillräcklig kontrast överallt utom i Swagger UI.</li>
            <li>Allt går att nå och använda med tangentbord, och fokus syns tydligt.</li>
            <li>Ingen text klipps när du ökar rad-, ord- och teckenavstånd.</li>
            <li>Sökfälten har synliga etiketter och filtren har beskrivande namn.</li>
            <li>Antalet träffar i sökningen läses upp av skärmläsare när det ändras.</li>
            <li>Länkar som öppnar en annan webbplats är märkta med en ikon.</li>
            <li>Kontaktuppgifterna finns på samma plats i sidfoten på alla sidor.</li>
            <li>Webbplatsen har inga tidsgränser, inget ljud och ingen video.</li>
            <li>Brödsmulor och sidfotslänkar ger fler sätt att hitta rätt.</li>
          </ul>
        </PageSection>

        <PageSection id="kriterier">
          <h2 className="font-header">Alla kriterier i WCAG 2.2 nivå A och AA</h2>
          <p className="text-lead">
            Här är vår bedömning av samtliga 55 kriterier, ordnade efter WCAG:s fyra principer.
          </p>
          <p>
            <strong>{antal('Uppfyllt')}</strong> uppfyllda,{' '}
            <strong>{antal('Uppfyllt med anmärkning')}</strong> uppfyllda med anmärkning,{' '}
            <strong>{antal('Delvis')}</strong> delvis uppfyllda,{' '}
            <strong>{antal('Ej uppfyllt')}</strong> ej uppfyllda och{' '}
            <strong>{antal('Ej tillämpligt')}</strong> ej tillämpliga.
          </p>
          {principer.map((princip) => (
            <section key={princip.nummer} aria-labelledby={`princip-${princip.nummer}`}>
              <h3 id={`princip-${princip.nummer}`} className="font-header mt-40">
                {princip.nummer}. {princip.namn}
              </h3>
              <p className="mt-0">{princip.beskrivning}</p>
              <ul className="mt-16 flex flex-col pl-0 list-none border-t-1 border-divider">
                {kriterier
                  .filter((k) => k.nummer.startsWith(`${princip.nummer}.`))
                  .map((k) => (
                    <li
                      key={k.nummer}
                      className="flex flex-col gap-8 border-b-1 border-divider py-12 md:flex-row md:gap-24"
                    >
                      <div className="md:w-1/3">
                        <strong>
                          {k.nummer} {k.namn}
                        </strong>{' '}
                        <span className="text-dark-secondary">(nivå {k.niva})</span>
                      </div>
                      <div className="md:w-1/5">
                        <Label inverted color={resultatfarg[k.resultat]}>
                          {k.resultat}
                        </Label>
                      </div>
                      <p className="m-0 md:flex-1">{k.kommentar}</p>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </PageSection>

        <PageSection id="rapportera" alt>
          <h2 className="font-header">Rapportera brister</h2>
          <p className="text-lead">
            Har du hittat något som inte fungerar, eller behöver du innehållet i ett annat format?
            Hör av dig, så hjälper vi dig.
          </p>
          <p>
            Mejla Digitalisering och Innovation på{' '}
            <Link href="mailto:diggin@sundsvall.se">diggin@sundsvall.se</Link>. Berätta vilken sida
            det gäller och vad som inte fungerar.
          </p>
          <p>
            Myndigheten för digital förvaltning (Digg) har tillsyn över DOS-lagen. Är du inte nöjd
            med hur vi har hanterat dina synpunkter kan du{' '}
            <Link href="https://www.digg.se/tdosanmalan" external>
              anmäla bristande tillgänglighet till Digg
            </Link>
            .
          </p>
        </PageSection>
      </main>
      <SiteFooter links={footerLinks()} />
    </>
  );
}
