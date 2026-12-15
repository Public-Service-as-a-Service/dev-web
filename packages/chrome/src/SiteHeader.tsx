import { Button, Header, Link, Logo } from '@sk-web-gui/react';
import { Menu, X } from 'lucide-react';
import React from 'react';
import { MAIN_ID } from './blocks';
import { SITE_NAME } from './navigation';

export interface MenuItem {
  label: string;
  href: string;
  external?: boolean;
  /** Sätts på den sektion besökaren befinner sig i. */
  current?: boolean;
}

function MenuLinks({ menu, onNavigate }: { menu: MenuItem[]; onNavigate?: () => void }) {
  return (
    <>
      {menu.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          external={item.external}
          variant="tertiary"
          aria-current={item.current ? 'page' : undefined}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function SiteHeader({
  menu,
  prefix = './',
}: {
  menu: MenuItem[];
  /** Relativ sökväg till webbplatsens rot – samma prefix som sectionLinks(). */
  prefix?: string;
}) {
  const [oppen, setOppen] = React.useState(false);
  const knapp = React.useRef<HTMLButtonElement>(null);
  const menyId = React.useId();

  const stang = (tillbakaTillKnappen: boolean) => {
    setOppen(false);
    if (tillbakaTillKnappen) knapp.current?.focus();
  };

  return (
    // Designsystemets Header är ett nav-element. Det byggs om till en neutral
    // behållare i ett header-element, så att sidhuvudet blir ett eget landmärke
    // och huvudmenyn det enda navigationslandmärket i det.
    <header>
      {/* Hoppa förbi logotyp och meny (WCAG 2.4.1). Syns när den får fokus. */}
      <Link
        href={`#${MAIN_ID}`}
        className="sr-only focus:not-sr-only focus:absolute focus:left-16 focus:top-16 focus:z-50 focus:rounded-utility-md focus:bg-background-content focus:p-12"
      >
        Hoppa till innehållet
      </Link>
      <Header
        role="none"
        // I de smalaste fönstren får menyknappen inte plats bredvid
        // logotypen och flyttar då ned under den i stället för att sticka ut.
        className="flex-wrap gap-y-8"
        logo={
          <Link
            href={`${prefix}index.html`}
            className="no-underline"
            aria-label={`${SITE_NAME} Sundsvalls kommun. Gå till startsidan.`}
          >
            {/* Mellanslaget efter titeln gör att den synliga texten blir
                "Utveckling Sundsvalls kommun" även för hjälpmedel (WCAG 2.5.3). */}
            <Logo variant="service" title={`${SITE_NAME} `} subtitle="Sundsvalls kommun" />
          </Link>
        }
        mainMenu={
          <nav aria-label="Huvudmeny" className="flex flex-wrap items-center gap-x-24 gap-y-8 py-12">
            <MenuLinks menu={menu} />
          </nav>
        }
        // Designsystemet döljer huvudmenyn i smala fönster. Mobilmenyn ersätter
        // den där – i mobilen och när sidan förstoras (WCAG 1.4.4 och 1.4.10).
        mobileMenu={
          <Button
            ref={knapp}
            variant="tertiary"
            size="sm"
            aria-expanded={oppen}
            aria-controls={menyId}
            leftIcon={oppen ? <X aria-hidden /> : <Menu aria-hidden />}
            onClick={() => setOppen(!oppen)}
          >
            {oppen ? 'Stäng menyn' : 'Visa menyn'}
          </Button>
        }
      />
      <nav
        id={menyId}
        aria-label="Huvudmeny"
        hidden={!oppen}
        className="border-t-1 border-divider bg-background-content px-16 py-16 md:hidden"
        onKeyDown={(event) => {
          if (event.key === 'Escape') stang(true);
        }}
      >
        <div className="flex flex-col items-start gap-16">
          <MenuLinks menu={menu} onNavigate={() => stang(false)} />
        </div>
      </nav>
    </header>
  );
}
