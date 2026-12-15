import { Label, Link } from '@sk-web-gui/react';
import {
  PageHero,
  PageSection,
} from '@sundsvall/chrome';
import { useEffect, useRef } from 'react';
import { SwaggerUIBundle } from 'swagger-ui-dist';
import 'swagger-ui-dist/swagger-ui.css';
import { SubpageChrome } from '../components/SubpageChrome';

export interface SwaggerPageData {
  api: { slug: string; namn: string; kategori: string; apiVersion?: string | null };
}

// Tailwind-klasser som ger Swagger UI:s element designsystemets textfärger.
// String.raw behövs för att understrecken i klassnamnen ska bevaras.
const swaggerKlasser = [
  '[&_.opblock-summary-method]:!text-dark-primary',
  '[&_.opblock-deprecated]:!opacity-100',
  '[&_.json-schema-2020-12-expand-deep-button]:!text-dark-secondary',
  String.raw`[&_.parameter\_\_in]:!text-dark-secondary`,
  String.raw`[&_.parameter\_\_deprecated]:!text-error-text-primary`,
  // Informationsblocket är dolt (se InfoContainer) – dölj även dess tomma ram.
  '[&_.information-container]:hidden',
  // Långa taggnamn får brytas i stället för att göra sidan för bred.
  '[&_.opblock-tag_.nostyle]:min-w-0',
  '[&_.opblock-tag_.nostyle]:break-words',
].join(' ');

export function SwaggerPage({ data }: { data: SwaggerPageData }) {
  const { api } = data;
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    SwaggerUIBundle({
      url: `assets/openapi/${api.slug}.yml`,
      domNode: container.current,
      // Djuplänkar lägger en länk inuti varje knapp som fäller ut ett anrop.
      // Nästlade interaktiva element förvirrar skärmläsare (WCAG 4.1.2).
      deepLinking: false,
      presets: [SwaggerUIBundle.presets.apis],
      // Serverlistan och Authorize-knappen döljs: specens server-URL är en
      // genererad localhost-adress – riktiga anrop går via api.sundsvall.se.
      plugins: [
        () => ({
          components: {
            ServersContainer: () => null,
            AuthorizeBtnContainer: () => null,
            // Hänglåset per anrop är för litet (WCAG 2.5.8) och gör ingenting
            // utan Authorize-knappen.
            authorizeOperationBtn: () => null,
            // Rubriken, versionen och licensen visas redan i sidans eget
            // sidhuvud. Swagger UI:s egen H1 skulle ge sidan två H1-rubriker.
            InfoContainer: () => null,
          },
        }),
      ],
      layout: 'BaseLayout',
      docExpansion: 'list',
      defaultModelsExpandDepth: 0,
      validatorUrl: null,
      // Syntaxmarkeringens färger har för låg kontrast mot den mörka
      // bakgrunden (WCAG 1.4.3). Utan den visas koden som vit text.
      syntaxHighlight: false,
      tryItOutEnabled: false,
      supportedSubmitMethods: [],
    });
  }, [api.slug]);

  // Swagger UI:s egen kod har några brister som rättas när den ritas ut:
  // - anropen ligger i ett eget main-element, men sidan har redan ett
  //   huvudlandmärke – det görs om till en namngiven region (WCAG 1.3.1)
  // - rullbara kodexempel kan inte få fokus (WCAG 2.1.1)
  // - avstängda fält i exemplen saknar namn (WCAG 4.1.2)
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const ratta = () => {
      for (const main of el.querySelectorAll('main:not([role])')) {
        main.setAttribute('role', 'region');
        main.setAttribute('aria-label', 'Operations');
      }
      // Svarstabellerna är regioner med samma namn – ge dem anropets namn.
      for (const tabell of el.querySelectorAll('.responses-table[role="region"]:not([aria-label])')) {
        const anrop = tabell.closest('.opblock')?.querySelector('.opblock-summary-path')?.textContent;
        tabell.setAttribute('aria-label', `Responses ${anrop ?? ''}`.trim());
      }
      for (const pre of el.querySelectorAll('pre:not([tabindex])')) {
        pre.setAttribute('tabindex', '0');
      }
      for (const falt of el.querySelectorAll(
        'select:not([aria-label]), textarea:not([aria-label]), input:not([aria-label])',
      )) {
        const rad = falt.closest('tr[data-param-name]');
        const namn = rad?.getAttribute('data-param-name') ?? (falt.tagName === 'TEXTAREA' ? 'Request body' : null);
        if (namn) falt.setAttribute('aria-label', namn);
      }
    };
    ratta();
    const observer = new MutationObserver(ratta);
    observer.observe(el, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <SubpageChrome>
      <PageHero
        crumbs={[
          { label: 'Start', href: '../index.html' },
          { label: 'API:er', href: '../index.html#apier' },
          { label: api.namn, href: `${api.slug}.html` },
          { label: 'Swagger UI' },
        ]}
        tags={
          <Label inverted color="vattjom">
            {api.kategori}
          </Label>
        }
        title={`${api.namn} ${api.apiVersion ?? ''}`.trim()}
        lead="Interaktiv API-dokumentation, genererad ur tjänstens OpenAPI-specifikation. Anrop i produktion görs via kommunens API-plattform på api.sundsvall.se."
      />
      <PageSection>
        <h2 className="font-header">Anrop och datamodeller</h2>
        <p>
          Dokumentationen nedan kommer från tjänstens OpenAPI-specifikation och är på engelska.
          Du kan också{' '}
          <Link href={`assets/openapi/${api.slug}.yml`}>ladda ner specifikationen som YAML</Link>.
        </p>
        {/* Swagger UI:s gränssnitt och specifikationens texter är på engelska.
            Metodmärkena (GET, POST …) har vit text på ljus bakgrund, under
            kravet på 4,5:1 (WCAG 1.4.3). Designsystemets mörka textfärg ger
            tillräcklig kontrast mot alla metodfärger. Utfasade anrop tonas ned
            med genomskinlighet, vilket också ger för låg kontrast – de är
            ändå märkta med genomstruken sökväg. Parametrarnas placering,
            utfasningsmärken och knapparna "Expand all" får designsystemets
            textfärger av samma skäl. */}
        <div ref={container} lang="en" className={swaggerKlasser} />
        <noscript>
          <p>
            Swagger UI kräver JavaScript. Specifikationen kan i stället läsas som{' '}
            <Link href={`assets/openapi/${api.slug}.yml`}>YAML</Link>.
          </p>
        </noscript>
      </PageSection>
    </SubpageChrome>
  );
}
