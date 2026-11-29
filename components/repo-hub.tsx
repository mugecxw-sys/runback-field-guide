import {
  GameWikiCategoryCard,
  type GameWikiLink,
} from '@/components/game-wiki/game-wiki';
import { repoGuidePages, siteUrl } from '@/lib/repo-guide-pages';
import { GameDisclosure } from '@/components/game-disclosure';

function guideLink(
  id: string,
  label: string,
  description: string,
): GameWikiLink {
  const guide = repoGuidePages.find((page) => page.id === id && !page.noindex);
  if (!guide) throw new Error(`Missing public R.E.P.O. Hub guide: ${id}`);
  return { href: '/guides/' + guide.slug, label, description };
}

// Curated pillars: new long-tail articles do not automatically become Hub cards.
// Add dedicated, published solo guides here as they become available.
const soloGuides: GameWikiLink[] = [];

const referenceCategories: GameWikiLink[] = [
  {
    href: '/games/repo/enemies',
    label: 'Enemies',
    description:
      'Open the Enemy Index for recognition cues, first responses and individual dossiers.',
  },
  guideLink(
    'P1-11',
    'Items & Tools',
    'Look up the documented Zero Gravity, Roll and Void Staff effects.',
  ),
  guideLink(
    'P1-20',
    'Maps & Routes',
    'Open the Headman Manor guide for route risks and extraction planning.',
  ),
];

const essentialGuides = [
  guideLink(
    'P0-1',
    'First Run Guide',
    'Start with the controls, core loop and first-run checklist.',
  ),
  guideLink(
    'P0-2',
    'Meet Quota',
    'Understand the quota display and plan what to carry out.',
  ),
  guideLink(
    'P0-3',
    'Extraction Guide',
    'What to do after reaching quota, through to leaving in the truck.',
  ),
  guideLink(
    'P0-4',
    'Upgrade & Shop Priority',
    'Decide what to buy and what to save for the next run.',
  ),
  guideLink(
    'CART',
    'C.A.R.T. Guide',
    'Load, move and protect valuables along your route.',
  ),
  guideLink(
    'P2-26',
    'Upgrade Planner',
    'Choose a role and a run problem to compare upgrade priorities.',
  ),
];

const multiplayerGuides = [
  guideLink(
    'P1-17',
    'Player Count & Team Roles',
    'Check the co-op player limit and plan roles for your group.',
  ),
  guideLink(
    'P2-30',
    'Console & Crossplay Status',
    'Read the console availability and crossplay status guide.',
  ),
];

const patchNotes = repoGuidePages.find(
  (page) => page.id === 'P2-24' && !page.noindex,
);

function GuideCard({
  item,
  compact = false,
}: {
  item: GameWikiLink;
  compact?: boolean;
}) {
  return (
    <a
      href={item.href}
      className={`flex min-w-0 flex-col border border-[var(--gold-border)]/25 bg-[var(--surface)] hover:border-[var(--orange-text)]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange-text)] ${compact ? 'p-4' : 'p-5 sm:p-6'}`}
    >
      <h3
        className={`font-serif font-semibold leading-snug text-[var(--heading)] ${compact ? 'text-lg' : 'text-2xl'}`}
      >
        {item.label}
      </h3>
      <p
        className={`text-sm leading-6 text-[var(--body-soft)] ${compact ? 'mb-4 mt-2' : 'mb-6 mt-3'}`}
      >
        {item.description}
      </p>
      <span className="mt-auto text-sm text-[var(--gold-label)]">
        Read guide <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}

function SectionHeading({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-[var(--gold-border)]/25 pb-4">
      <h2 id={id} className="font-serif text-3xl font-semibold text-[var(--heading)]">
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          {description}
        </p>
      )}
    </div>
  );
}

export function RepoHub() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'R.E.P.O.',
        item: siteUrl + '/games/repo',
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[var(--wiki-page-bg)] px-5 py-8 text-[var(--text)] sm:py-10">
      <div className="mx-auto max-w-6xl">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
        <nav
          aria-label="Breadcrumb"
          className="flex gap-2 text-sm text-[var(--muted)]"
        >
          <a href="/" className="hover:text-[var(--orange-hover)]">
            Home
          </a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">R.E.P.O.</span>
        </nav>

        <header className="border-b border-[var(--gold-border)]/25 pb-9 pt-10 sm:pb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold-label)]">
            RUNBACK FIELD GUIDE
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-tight text-[var(--heading)] sm:text-5xl">
            R.E.P.O. Wiki & Guides
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--body-soft)]">
            Use the Wiki for enemies, equipment and game mechanics. Dedicated
            Solo Guides are in development for surviving and progressing alone.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a
              href="#solo-guides"
              className="text-[var(--gold-label)] hover:text-[var(--orange-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange-text)]"
            >
              Solo Guides <span aria-hidden="true">→</span>
            </a>
            <a
              href="#wiki"
              className="text-[var(--gold-label)] hover:text-[var(--orange-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange-text)]"
            >
              Browse Wiki <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="mt-5 text-xs leading-6 text-[var(--muted)] sm:text-sm">
            Current coverage: v0.4.4 · 4 levels · 29 enemies
          </p>
        </header>
        <GameDisclosure gameHref="/games/repo" position="hub" className="mt-3 max-w-3xl" />

        <section aria-labelledby="solo-guides" className="mt-10 sm:mt-12">
          <SectionHeading id="solo-guides" title="Solo Guides" />
          {soloGuides.length > 0 ? (
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {soloGuides.map((item) => (
                <GuideCard key={item.href} item={item} />
              ))}
            </div>
          ) : (
            <div className="mt-4 max-w-2xl text-sm leading-6">
              <p className="text-[var(--body-soft)]">
                Playing R.E.P.O. alone? Dedicated solo guides are being built
                around survival, upgrades, equipment, enemies and long-run
                progression.
              </p>
              <a
                href="#essential-guides"
                className="mt-3 inline-block text-[var(--gold-label)] hover:text-[var(--orange-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange-text)]"
              >
                New to the game? Start with Essential Guides{' '}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          )}
        </section>

        <section
          id="wiki"
          aria-labelledby="wiki-reference"
          className="mt-10 sm:mt-12"
        >
          <SectionHeading
            id="wiki-reference"
            title="Wiki & Reference"
            description="Choose a subject to find the index or reference you need."
          />
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {referenceCategories.map((item) => (
              <GameWikiCategoryCard key={item.href} item={item} />
            ))}
          </div>
        </section>

        <section aria-labelledby="essential-guides" className="mt-10 sm:mt-12">
          <SectionHeading
            id="essential-guides"
            title="Essential Guides"
            description="Practical help with carrying, purchases and upgrade decisions."
          />
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {essentialGuides.map((item) => (
              <GuideCard key={item.href} item={item} compact />
            ))}
          </div>
        </section>

        <section aria-labelledby="multiplayer" className="mt-10 sm:mt-12">
          <SectionHeading
            id="multiplayer"
            title="Multiplayer"
            description="Plan for your group and check where you can play."
          />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {multiplayerGuides.map((item) => (
              <GuideCard key={item.href} item={item} compact />
            ))}
          </div>
        </section>

        {patchNotes && (
          <section
            aria-labelledby="updates"
            className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-[var(--gold-border)]/25 py-5 sm:mt-12"
          >
            <div>
              <h2 id="updates" className="text-sm font-semibold text-[var(--heading)]">
                Updates
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Latest covered update: v0.4.4
              </p>
            </div>
            <a
              href={'/guides/' + patchNotes.slug}
              className="text-sm text-[var(--gold-label)] hover:text-[var(--orange-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange-text)]"
            >
              Read patch notes <span aria-hidden="true">→</span>
            </a>
          </section>
        )}

        <footer className="mt-10 flex flex-wrap gap-5 py-6 text-sm text-[var(--muted)]">
          <a href="/about">About</a>
          <a href="/editorial">Editorial policy</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </footer>
      </div>
    </main>
  );
}
