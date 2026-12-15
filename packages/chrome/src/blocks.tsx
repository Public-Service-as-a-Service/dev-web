import { Breadcrumb, Button, Card, Label, Link } from '@sk-web-gui/react';
import React from 'react';

type ButtonLinkProps = {
  as: 'a';
  variant?: 'link' | 'primary' | 'secondary' | 'tertiary' | 'ghost';
  color?: 'vattjom' | 'gronsta' | 'bjornstigen' | 'juniskar' | 'primary';
  children?: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

// Button är polymorf (as="a") men den exporterade typen tappar ankar-attributen.
const PolymorphicButton = Button as unknown as React.FC<ButtonLinkProps>;

// Designsystemets knappar har fast höjd och radbryts aldrig. En lång knapptext
// ("Ladda ner OpenAPI-specifikationen (YAML)") sticker då ut ur skärmen i
// smala fönster (WCAG 1.4.10). Här får texten radbrytas och knappen växa på
// höjden, men aldrig bli bredare än sin behållare.
export function ButtonLink({ className, ...props }: ButtonLinkProps) {
  return (
    <PolymorphicButton
      {...props}
      className={`max-w-full h-auto max-h-none min-h-40 py-8 whitespace-normal text-center ${className ?? ''}`}
    />
  );
}

/**
 * En yta som kan rullas i sidled, till exempel en bred tabell eller ett
 * diagram. När innehållet är bredare än ytan blir den fokuserbar och får ett
 * namn, så att den går att rulla med piltangenterna och hitta med skärmläsare
 * (WCAG 2.1.1). Får innehållet plats är ytan en vanlig behållare.
 */
export function ScrollRegion({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [rullbar, setRullbar] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const kontrollera = () => setRullbar(el.scrollWidth > el.clientWidth + 1);
    kontrollera();
    const observer = new ResizeObserver(kontrollera);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`overflow-x-auto ${className ?? ''}`}
      {...(rullbar ? { role: 'region', 'aria-label': label, tabIndex: 0 } : {})}
    >
      {children}
    </div>
  );
}

/** Huvudinnehållet. Målet för länken "Hoppa till innehållet" i sidhuvudet. */
export const MAIN_ID = 'innehall';

export function SiteMain({ children }: { children: React.ReactNode }) {
  return (
    <main id={MAIN_ID} tabIndex={-1} className="focus:outline-none">
      {children}
    </main>
  );
}

export function PageSection({
  id,
  alt,
  children,
}: {
  id?: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={alt ? 'bg-background-200' : 'bg-background-content'}>
      {/* break-words: långa obrutna strängar, som konfigurationsnamn, får
          brytas i stället för att göra sidan bredare än skärmen (WCAG 1.4.10). */}
      <div className="mx-auto w-full max-w-content px-16 py-40 md:px-24 md:py-48 break-words">
        {children}
      </div>
    </section>
  );
}

export function Hero({
  kicker,
  title,
  lead,
  actions,
  back,
}: {
  kicker: string;
  title: string;
  lead: React.ReactNode;
  actions?: React.ReactNode;
  back?: { label: string; href: string };
}) {
  return (
    <section className="bg-vattjom-background-200">
      <div className="mx-auto w-full max-w-content px-16 py-48 md:px-24 md:py-64">
        {back && (
          <p className="m-0 mb-16">
            <Link href={back.href} variant="tertiary">
              ← {back.label}
            </Link>
          </p>
        )}
        <p className="text-label-medium uppercase text-vattjom-text-primary m-0">{kicker}</p>
        {/* Långa sammansatta ord (t.ex. "programvaruförteckning") får
            avstavas – annars tvingar rubriken fram sidledsscroll på små
            skärmar. break-words är reserven där avstavningsordlista saknas. */}
        <h1 className="font-header hyphens-auto break-words mt-8">{title}</h1>
        <p className="text-lead m-0">{lead}</p>
        {actions && <div className="mt-32 flex flex-wrap gap-16">{actions}</div>}
      </div>
    </section>
  );
}

export function TeaserCard({
  tag,
  tagColor = 'vattjom',
  title,
  href,
  more,
  color = 'mono',
  children,
}: {
  tag: string;
  tagColor?: string;
  title: string;
  href?: string;
  more?: string;
  color?: 'mono' | 'vattjom';
  children: React.ReactNode;
}) {
  const body = (
    <Card.Body className="min-w-0">
      <div className="pt-8">
        <Label inverted color={tagColor}>
          {tag}
        </Label>
      </div>
      <h3 className="font-header text-h4-sm md:text-h4-md xl:text-h4-lg text-dark-primary mt-12 mb-0 hyphens-auto break-words">
        {title}
      </h3>
      <p className="mt-8 mb-0 text-dark-primary">{children}</p>
      {more && <p className="mt-12 mb-0 font-bold text-vattjom-text-primary">{more} →</p>}
    </Card.Body>
  );
  const invert = color !== 'mono';
  return href ? (
    <Card color={color} invert={invert} useHoverEffect href={href} className="min-w-0 overflow-hidden">
      {body}
    </Card>
  ) : (
    <Card color={color} invert={invert} className="min-w-0">
      {body}
    </Card>
  );
}

export function FactBox({
  title,
  items,
  links,
}: {
  title: string;
  items: React.ReactNode[];
  links?: { label: string; href: string }[];
}) {
  return (
    <Card color="vattjom" invert aria-label={title} role="complementary" className="min-w-0 hyphens-auto break-words">
      <Card.Body className="min-w-0">
        <h3 className="font-header text-h4-sm md:text-h4-md xl:text-h4-lg mt-8 mb-0">{title}</h3>
        <ul className="mt-12 mb-0 flex list-disc flex-col gap-8 pl-20">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        {links && (
          <p className="mt-16 mb-0 flex flex-col gap-4">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="font-bold text-vattjom-text-primary">
                {link.label} →
              </a>
            ))}
          </p>
        )}
      </Card.Body>
    </Card>
  );
}

export function DiagramFigure({
  src,
  alt,
  scrollable,
  children,
}: {
  src: string;
  alt: string;
  scrollable?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-32 mx-0">
      <ScrollRegion
        label={`Diagram: ${alt.split(':')[0]}`}
        className="rounded-cards border-1 border-divider bg-background-content p-16 md:p-24"
      >
        <img
          src={src}
          alt={alt}
          className={scrollable ? 'w-[2760px] max-w-none' : 'h-auto w-full'}
        />
      </ScrollRegion>
      <figcaption className="mt-12 text-small text-dark-secondary">{children}</figcaption>
    </figure>
  );
}

export function TwoColumns({
  children,
  aside,
}: {
  children: React.ReactNode;
  aside: React.ReactNode;
}) {
  return (
    // grid-cols-1 låter kolumnen krympa under sitt längsta ord, så att ett
    // långt ord i faktarutan inte gör sidan bredare än skärmen (WCAG 1.4.10).
    <div className="grid grid-cols-1 items-start gap-32 lg:grid-cols-3">
      <div className="lg:col-span-2">{children}</div>
      <div>{aside}</div>
    </div>
  );
}

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHero({
  crumbs,
  tags,
  title,
  lead,
  actions,
}: {
  crumbs: Crumb[];
  tags: React.ReactNode;
  title: string;
  lead: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <section className="bg-vattjom-background-200">
      <div className="mx-auto w-full max-w-content px-16 py-32 md:px-24 md:py-40">
        <Breadcrumb aria-label="Brödsmulor" className="mb-16">
          {crumbs.map((crumb) => (
            // Långa sidnamn får radbrytas i stället för att sticka ut.
            <Breadcrumb.Item key={crumb.label} currentPage={!crumb.href} className="whitespace-normal">
              <Breadcrumb.Link href={crumb.href ?? '#'} currentPage={!crumb.href}>
                {crumb.label}
              </Breadcrumb.Link>
            </Breadcrumb.Item>
          ))}
        </Breadcrumb>
        <div className="flex flex-wrap gap-8">{tags}</div>
        {/* Långa sammansatta ord (t.ex. "programvaruförteckning") får
            avstavas – annars tvingar rubriken fram sidledsscroll på små
            skärmar. break-words är reserven där avstavningsordlista saknas. */}
        <h1 className="font-header hyphens-auto break-words mt-12">{title}</h1>
        <p className="text-lead m-0">{lead}</p>
        {actions && <div className="mt-24 flex flex-wrap gap-16">{actions}</div>}
      </div>
    </section>
  );
}

export function NoteBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-32 rounded-cards border-1 border-divider bg-background-100 p-24" role="note">
      <p className="m-0">{children}</p>
    </div>
  );
}
