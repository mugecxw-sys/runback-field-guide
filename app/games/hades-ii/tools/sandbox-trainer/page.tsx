import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Keyboard,
  ShieldCheck,
  Sliders,
  Wrench,
} from 'lucide-react';
import { GameBreadcrumb, GameWikiShell } from '@/components/game-wiki/game-wiki';
import {
  hadesIIPaths,
  hadesIIWikiConfig,
} from '@/components/game-wiki/hades-ii-wiki-config';
import styles from '@/components/game-wiki/hades-ii-wiki.module.css';
import { siteUrl } from '@/lib/repo-guide-pages';

const TOOL_VERSION = 'v2.1.0';
const VERIFIED_GAME_BUILD = 'Hades II 1.0 (Build 143476)';
const DOWNLOAD_FILENAME = 'Hades-II-Sandbox-Trainer-Plus14-v2.1.0.zip';
const DOWNLOAD_URL = `https://media.roguelikegame.org/downloads/hades-ii/${DOWNLOAD_FILENAME}`;
const ZIP_SIZE_LABEL = '3.73 MB (ZIP)';
const EXE_SIZE_LABEL = '3.81 MB (EXE)';
const ZIP_SHA256 =
  '7aa4799596032db03f8254c6064387a6ecbdd21e410f93648d2e7f9d9c80775d';
const EXE_SHA256 =
  'e171253183c9fc000fdd0942c93f69b31e12c3e687bbba5abaedd51c944067e4';
const RELEASE_DATE = '2026-12-06';

const pagePath = `${hadesIIPaths.tools}/sandbox-trainer`;
const canonical = `${siteUrl}${pagePath}`;
const pageTitle = 'Hades II Sandbox Trainer (Plus 14) — Single-Player Testing Tool | RUNBACK';
const pageDescription =
  'Free single-player Hades II Sandbox Trainer (Plus 14, v2.1.0) for Windows PC (Build 143476). Includes God Mode, Infinite Health & Mana, Speed & Damage Multipliers, Reroll & Resource editors, built-in ReturnOfModding setup, EN/CN UI, and automatic ~3s vanilla restore.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    'Hades II trainer',
    'Hades 2 trainer',
    'Hades II Plus 14 trainer',
    'Hades II sandbox tool',
    'Hades II build testing tool',
    'Hades II god mode',
    'Hades II infinite mana',
    'Hades II reroll editor',
    'Hades 2 single player trainer',
    'Hades II Build 143476',
  ],
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: 'website',
    url: canonical,
    siteName: 'RUNBACK',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
  },
};

const specs = [
  ['Tool Version', TOOL_VERSION],
  ['Verified Build', 'Hades II 1.0 · #143476'],
  ['Platform', 'Windows 10/11 x64 (Steam)'],
  ['Game Mode', 'Single-Player Only'],
  ['Runtime', 'Built-In Loader + Bridge'],
  ['UI Languages', 'English (Default) / 中文'],
  ['Auto-Restore', 'Vanilla in ~3s on Close'],
  ['Package Size', ZIP_SIZE_LABEL],
];

type TrainerOption = {
  hotkey: string;
  name: string;
  mode: string;
  range: string;
  detail: string;
  group: 'Combat & Movement' | 'Resources & Rerolls';
};

const trainerOptions: TrainerOption[] = [
  {
    hotkey: 'Num 1',
    name: 'God Mode',
    mode: 'Toggle',
    range: 'ON / OFF',
    detail:
      'Blocks incoming damage during single-player combat encounters so you can test Boon rotations and 32 Fear boss patterns without dying.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Num 2',
    name: 'Infinite Health',
    mode: 'Toggle',
    range: 'ON / OFF',
    detail:
      'Continuously restores Melinoe’s HP to maximum while allowing hit detection and on-hit effects to trigger.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Num 3',
    name: 'Infinite Mana',
    mode: 'Toggle',
    range: 'ON / OFF',
    detail:
      'Keeps Magick topped up for uninterrupted Omega Attack, Omega Special, and Omega Cast DPS testing.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Num 4',
    name: 'Movement Speed',
    mode: 'Toggle + Multiplier',
    range: '1.00x – 5.00x (default 1.50x)',
    detail:
      'Scales Melinoe’s movement speed for faster room traversal and Surface or Underworld route scouting.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Num 5',
    name: 'Game Speed',
    mode: 'Toggle + Multiplier',
    range: '0.50x – 3.00x (default 1.50x)',
    detail:
      'Slows down boss telegraphs (down to 0.50x) to practice dodge windows, or speeds up testing runs up to 3.00x.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Num 6',
    name: '100% Critical Chance',
    mode: 'Toggle',
    range: 'ON / OFF',
    detail:
      'Forces eligible hits to critically strike so you can verify upper-bound Boon and Aspect crit scaling.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Num 7',
    name: 'Super Damage / One Hit Kill',
    mode: 'Toggle',
    range: 'ON / OFF',
    detail:
      'Applies massive outgoing hit damage to clear rooms rapidly and skip straight to later biomes or guardians.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Num 8',
    name: 'Damage Multiplier',
    mode: 'Toggle + Multiplier',
    range: '1.00x – 100.00x (default 2.00x)',
    detail:
      'Multiplies outgoing damage by a custom factor to benchmark build breakpoints against high-Fear HP pools.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Num 9',
    name: 'Defense Multiplier',
    mode: 'Toggle + Multiplier',
    range: '1.00x – 100.00x (default 2.00x)',
    detail:
      'Reduces incoming damage by your chosen multiplier for controlled survivability testing without full invincibility.',
    group: 'Combat & Movement',
  },
  {
    hotkey: 'Ctrl + Num 1',
    name: 'Edit Money',
    mode: 'One-Shot Value',
    range: 'Default 9,999,999',
    detail:
      'Sets your current run Gold Crowns so you can buy every Charon shop offer and Well of Charon item immediately.',
    group: 'Resources & Rerolls',
  },
  {
    hotkey: 'Ctrl + Num 2',
    name: 'Money Multiplier',
    mode: 'Toggle + Multiplier',
    range: '1.00x – 100.00x (default 2.00x)',
    detail:
      'Multiplies Gold Crowns earned during a run without overwriting your base balance.',
    group: 'Resources & Rerolls',
  },
  {
    hotkey: 'Ctrl + Num 3',
    name: 'Obtain All Resources',
    mode: 'One-Shot Value',
    range: 'Default 500,000',
    detail:
      'Grants Crossroads crafting and meta-progression materials to unlock Arcana, Keepsakes, and Weapon Aspects quickly. Back up your save first.',
    group: 'Resources & Rerolls',
  },
  {
    hotkey: 'Ctrl + Num 4',
    name: 'Resource Pickup Multiplier',
    mode: 'Toggle + Multiplier',
    range: '1.00x – 100.00x (default 2.00x)',
    detail:
      'Multiplies resource gains when gathering herbs, minerals, Ashes, Psyche, or guardian drops.',
    group: 'Resources & Rerolls',
  },
  {
    hotkey: 'Ctrl + Num 5',
    name: 'Edit Rerolls',
    mode: 'One-Shot Value',
    range: 'Default 99',
    detail:
      'Sets Change of Fate reroll charges so you can force exact God Boon and Duo Boon combinations in a single run.',
    group: 'Resources & Rerolls',
  },
];

const quickStartSteps = [
  {
    step: '01',
    title: 'Download & Extract Anywhere',
    body: 'Download Hades-II-Sandbox-Trainer-Plus14-v2.1.0.zip above and extract Hades II Trainer.exe to any folder on your PC (such as your Desktop). No manual mod loader downloads are required.',
  },
  {
    step: '02',
    title: 'Launch Trainer & Auto-Install Receiver',
    body: 'Run Hades II Trainer.exe. It automatically detects your Steam Hades II installation (or click Browse to pick the folder containing Ship\\Hades2.exe). On first launch it deploys the bundled ReturnOfModding loader (Ship\\d3d12.dll, backing up any existing non-modloader DLL to d3d12.dll.h2bak) and the Local-H2CheatBridge v2.1.0 receiver plugin.',
  },
  {
    step: '03',
    title: 'Restart Hades II Once (First Install Only)',
    body: 'If Hades II was already open during first-time installation, close and relaunch the game once so d3d12.dll loads cleanly. Once in-game, the top-right status badge switches from Waiting / Receiver Ready to Live · Receiver Connected.',
  },
  {
    step: '04',
    title: 'Toggle Options or Close to Auto-Restore',
    body: 'Use the global Numpad hotkeys (Num 1–9, Ctrl + Num 1–5) or click rows directly in the window. Adjust multipliers or target values in the right-hand input boxes. When you close the trainer window, it writes an all-off state and stops its heartbeat so Hades II automatically restores vanilla behavior within ~3 seconds.',
  },
];

const faqs = [
  {
    q: 'Which Hades II version does the Sandbox Trainer (Plus 14) support?',
    a: `v2.1.0 is verified on ${VERIFIED_GAME_BUILD} on Windows 10/11 x64 (Steam PC). Future major Supergiant patches that refactor Lua combat hooks may require a receiver update—if a patch breaks connectivity, report your build number on our Contact page.`,
  },
  {
    q: 'Do I need to install ReturnOfModding or Hell2Modding separately?',
    a: 'No. Both the ReturnOfModding loader (d3d12.dll) and the Local-H2CheatBridge v2.1.0 receiver plugin (with its required SGG_Modding and LuaENVY dependencies) are bundled inside the single Hades II Trainer.exe executable and installed automatically on first run.',
  },
  {
    q: 'Does closing the trainer return the game to vanilla behavior?',
    a: 'Yes. The trainer uses a passive 250 ms heartbeat protocol between the desktop window and Local-H2CheatBridge. When you close the trainer, it sends an all-off state and a stale heartbeat so every active toggle shuts down and vanilla values resume within about 3 seconds—even without restarting the game.',
  },
  {
    q: 'Will this permanently alter my Hades II save file?',
    a: 'Combat toggles (God Mode, Infinite Health/Mana, Speed, Crit, Damage/Defense Multipliers) only affect live gameplay while enabled. However, one-shot resource actions—especially Ctrl+Num 3 (Obtain All Resources)—modify your inventory counts, which get saved by the game. Always back up %USERPROFILE%\\Saved Games\\Hades II before testing resource editors.',
  },
  {
    q: 'Why does Windows Defender SmartScreen show a warning on first launch?',
    a: 'Hades II Trainer.exe is an independent, unsigned .NET Windows executable, so Windows SmartScreen may display an "unrecognized app" prompt on first run. Verify the SHA-256 checksum listed on this page using PowerShell Get-FileHash before choosing More info → Run anyway.',
  },
  {
    q: 'How do I completely uninstall the receiver and restore a clean game folder?',
    a: 'Close Hades II and the trainer. Inside your Hades II\\Ship folder: (1) delete d3d12.dll (if d3d12.dll.h2bak exists, rename it back to d3d12.dll); (2) delete Ship\\ReturnOfModding\\plugins\\Local-H2CheatBridge and Ship\\ReturnOfModding\\.h2trainer_ready; (3) optionally delete %LOCALAPPDATA%\\Hades2Trainer. You can also run Steam "Verify integrity of game files".',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'Hades II Sandbox Trainer (Plus 14)',
      alternateName: 'RUNBACK Hades II Single-Player Sandbox Trainer',
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'Game Testing Utility',
      operatingSystem: 'Windows 10, Windows 11 (x64)',
      softwareVersion: '2.1.0',
      datePublished: RELEASE_DATE,
      dateModified: RELEASE_DATE,
      fileSize: '3.73 MB',
      downloadUrl: DOWNLOAD_URL,
      url: canonical,
      description: pageDescription,
      inLanguage: ['en', 'zh-CN'],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: {
        '@type': 'Organization',
        name: 'RUNBACK',
        url: siteUrl,
      },
    },
    {
      '@type': 'HowTo',
      name: 'How to Use Hades II Sandbox Trainer (Plus 14)',
      description:
        'Install the built-in receiver and test Hades II single-player builds using the Plus 14 Sandbox Trainer on Windows PC.',
      totalTime: 'PT2M',
      step: quickStartSteps.map((item, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: item.title,
        text: item.body,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Games', item: `${siteUrl}/#game-library` },
        { '@type': 'ListItem', position: 3, name: 'Hades II', item: `${siteUrl}${hadesIIPaths.overview}` },
        { '@type': 'ListItem', position: 4, name: 'Tools', item: `${siteUrl}${hadesIIPaths.tools}` },
        { '@type': 'ListItem', position: 5, name: 'Sandbox Trainer (Plus 14)', item: canonical },
      ],
    },
  ],
};

export default function HadesIISandboxTrainerPage() {
  const combatOptions = trainerOptions.filter(
    (option) => option.group === 'Combat & Movement',
  );
  const resourceOptions = trainerOptions.filter(
    (option) => option.group === 'Resources & Rerolls',
  );

  return (
    <GameWikiShell
      config={{
        ...hadesIIWikiConfig,
        version: `Tool ${TOOL_VERSION} · Build 143476`,
      }}
      activeHref={pagePath}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Hades II', href: hadesIIPaths.overview },
            { label: 'Tools', href: hadesIIPaths.tools },
            { label: 'Sandbox Trainer (Plus 14)' },
          ]}
        />
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>
                HADES II TOOL · {TOOL_VERSION} · SINGLE-PLAYER PC
              </p>
              <Link className={styles.backLink} href={hadesIIPaths.tools}>
                <ArrowLeft size={14} aria-hidden="true" /> All Hades II Tools
              </Link>
            </div>
            <h1>
              <Wrench
                size={24}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }}
              />
              Hades II Sandbox Trainer (Plus 14)
            </h1>
            <p className={styles.lead}>
              Standalone single-player Windows testing utility for{' '}
              <strong>{VERIFIED_GAME_BUILD}</strong>. Test 32 Fear encounters,
              Boon &amp; Duo synergies, Weapon Aspects, and boss timings with 14
              real-time hotkeys, zero-setup embedded mod loader, English &amp;
              Chinese UI, and automatic ~3-second vanilla restore on exit.
            </p>
            <div className={styles.statStrip}>
              <span className={styles.statPill}>
                <strong>14</strong> Hotkey Options
              </span>
              <span className={styles.statPill}>
                <strong>{TOOL_VERSION}</strong> Verified Build 143476
              </span>
              <span className={styles.statPill}>
                <strong>EN / 中文</strong> Bilingual UI
              </span>
              <span className={styles.statPill}>
                <strong>~3s</strong> Passive Vanilla Restore
              </span>
            </div>
          </header>

          <div className={styles.sectionStack}>
            {/* Direct Download & Integrity Verification */}
            <section
              id="download"
              className={styles.sectionCard}
              aria-labelledby="download-heading"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--stroke)] pb-4">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--mint)]">
                    Direct Download · Cloudflare R2 CDN
                  </p>
                  <h2
                    id="download-heading"
                    className="!m-0 !mt-1 !border-0 !p-0"
                  >
                    {DOWNLOAD_FILENAME}
                  </h2>
                  <p className="mt-2 max-w-2xl text-xs leading-5 text-[var(--soft)]">
                    Contains <code className="font-mono text-[var(--ink)]">Hades II Trainer.exe</code>{' '}
                    ({EXE_SIZE_LABEL}) and <code className="font-mono text-[var(--ink)]">README.txt</code>.
                    Bundles ReturnOfModding (<code className="font-mono text-[var(--ink)]">d3d12.dll</code>)
                    and <code className="font-mono text-[var(--ink)]">Local-H2CheatBridge v2.1.0</code>{' '}
                    inside a single executable—no extra folders next to the app.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={DOWNLOAD_URL}
                    download={DOWNLOAD_FILENAME}
                    className="inline-flex min-h-11 items-center gap-2 border border-[var(--mint)] bg-[var(--over)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download {TOOL_VERSION} ({ZIP_SIZE_LABEL})
                  </a>
                  <Link
                    href={hadesIIPaths.builds}
                    className="inline-flex min-h-11 items-center gap-1.5 border border-[var(--stroke)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--soft)] transition-colors hover:border-[var(--mint)] hover:text-[var(--ink)]"
                  >
                    Browse Hades II Builds
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-px border border-[var(--stroke)] bg-[var(--stroke)] sm:grid-cols-4">
                {specs.map(([label, value]) => (
                  <div
                    key={label}
                    className="bg-[var(--surface)] px-3 py-2.5"
                  >
                    <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--mint)]">
                      {label}
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-[var(--ink)]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 grid gap-3 border border-[var(--stroke)] bg-[var(--surface)] p-3.5 md:grid-cols-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--mint)]">
                    SHA-256 · {DOWNLOAD_FILENAME}
                  </p>
                  <code className="mt-1.5 block break-all font-mono text-[11px] text-[var(--ink)]">
                    {ZIP_SHA256}
                  </code>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--mint)]">
                    SHA-256 · Hades II Trainer.exe
                  </p>
                  <code className="mt-1.5 block break-all font-mono text-[11px] text-[var(--ink)]">
                    {EXE_SHA256}
                  </code>
                </div>
                <p className="text-xs text-[var(--soft)] md:col-span-2">
                  Verify in Windows PowerShell:{' '}
                  <code className="font-mono text-[var(--ink)]">
                    Get-FileHash .\{DOWNLOAD_FILENAME} -Algorithm SHA256
                  </code>
                </p>
              </div>
            </section>

            {/* All 14 Options & Hotkey Reference */}
            <section
              id="hotkeys"
              className={styles.sectionCard}
              aria-labelledby="hotkeys-heading"
            >
              <h2 id="hotkeys-heading">
                <Keyboard
                  size={18}
                  aria-hidden="true"
                  style={{ display: 'inline', verticalAlign: '-3px', marginRight: 7 }}
                />
                All 14 Options &amp; Global Hotkey Reference
              </h2>
              <p className="mb-3 text-xs leading-5 text-[var(--soft)]">
                Global hotkeys work while Hades II is in focus (keep{' '}
                <strong className="text-[var(--ink)]">Num Lock ON</strong>).
                You can also toggle any option or trigger one-shot edits by
                clicking directly inside the trainer window.
              </p>

              <div className="space-y-4">
                {[
                  { title: 'Combat & Movement (Num 1 – Num 9)', rows: combatOptions },
                  { title: 'Resources & Rerolls (Ctrl + Num 1 – Ctrl + Num 5)', rows: resourceOptions },
                ].map((group) => (
                  <div key={group.title}>
                    <h3 className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--mint)]">
                      {group.title}
                    </h3>
                    <div className="overflow-x-auto border border-[var(--stroke)]">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--stroke)] bg-[var(--surface)] text-[10px] uppercase tracking-[0.1em] text-[var(--mint)]">
                            <th className="px-3 py-2 font-bold">Hotkey</th>
                            <th className="px-3 py-2 font-bold">Option</th>
                            <th className="px-3 py-2 font-bold">Control</th>
                            <th className="px-3 py-2 font-bold">Range / Default</th>
                            <th className="px-3 py-2 font-bold">What It Does</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--stroke)] bg-[var(--inset)]">
                          {group.rows.map((row) => (
                            <tr
                              key={row.hotkey}
                              className="transition-colors hover:bg-[var(--over)]"
                            >
                              <td className="whitespace-nowrap px-3 py-2.5">
                                <kbd className="inline-block border border-[var(--stroke)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--mint)]">
                                  {row.hotkey}
                                </kbd>
                              </td>
                              <td className="whitespace-nowrap px-3 py-2.5 font-semibold text-[var(--ink)]">
                                {row.name}
                              </td>
                              <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] text-[var(--soft)]">
                                {row.mode}
                              </td>
                              <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] text-[var(--ink)]">
                                {row.range}
                              </td>
                              <td className="min-w-[240px] px-3 py-2.5 leading-5 text-[var(--soft)]">
                                {row.detail}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Start Setup Guide */}
            <section
              id="quick-start"
              className={styles.sectionCard}
              aria-labelledby="quickstart-heading"
            >
              <h2 id="quickstart-heading">
                <Sliders
                  size={18}
                  aria-hidden="true"
                  style={{ display: 'inline', verticalAlign: '-3px', marginRight: 7 }}
                />
                Quick Start Guide (Zero Manual Mod Setup)
              </h2>
              <ol className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
                {quickStartSteps.map((item) => (
                  <li
                    key={item.step}
                    className="flex gap-3 border border-[var(--stroke)] bg-[var(--surface)] p-3.5"
                  >
                    <span className="shrink-0 font-mono text-sm font-bold text-[var(--mint)]">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <h3 className="m-0 text-sm font-semibold text-[var(--ink)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-[var(--soft)]">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Important Safety Notes & Uninstall */}
            <section
              id="safety-uninstall"
              className={styles.sectionCard}
              aria-labelledby="safety-heading"
            >
              <h2 id="safety-heading">
                <ShieldCheck
                  size={18}
                  aria-hidden="true"
                  style={{ display: 'inline', verticalAlign: '-3px', marginRight: 7 }}
                />
                Safety, Save Backups &amp; Clean Uninstall
              </h2>
              <ul className="m-0 list-disc space-y-2.5 pl-5 text-xs leading-6 text-[var(--soft)]">
                <li>
                  <strong className="text-[var(--ink)]">Back up your save before editing resources:</strong>{' '}
                  Combat toggles leave your save untouched, but{' '}
                  <code className="font-mono text-[var(--ink)]">Ctrl + Num 3</code>{' '}
                  (Obtain All Resources) writes large material amounts that persist on save. Copy{' '}
                  <code className="font-mono text-[var(--ink)]">
                    %USERPROFILE%\Saved Games\Hades II
                  </code>{' '}
                  before testing resource edits.
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Passive ~3-second vanilla restore:</strong>{' '}
                  The desktop app writes{' '}
                  <code className="font-mono text-[var(--ink)]">state.json</code> and{' '}
                  <code className="font-mono text-[var(--ink)]">heartbeat.txt</code>{' '}
                  every 250 ms. Closing the trainer automatically disables all active toggles and
                  restores normal game behavior within ~3 seconds.
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Safe existing-DLL backup:</strong>{' '}
                  If your <code className="font-mono text-[var(--ink)]">Ship\</code> folder already
                  contained a custom non-modloader{' '}
                  <code className="font-mono text-[var(--ink)]">d3d12.dll</code> (for example,
                  ReShade or an overlay hook), the installer automatically backs it up to{' '}
                  <code className="font-mono text-[var(--ink)]">Ship\d3d12.dll.h2bak</code> before
                  writing ReturnOfModding.
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Windows SmartScreen &amp; unsigned binary notice:</strong>{' '}
                  Because <code className="font-mono text-[var(--ink)]">Hades II Trainer.exe</code>{' '}
                  is an independent, unsigned .NET executable, Windows Defender SmartScreen may flag
                  it as unrecognized on first launch. Verify the SHA-256 hash above before selecting{' '}
                  <em>More info → Run anyway</em>.
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Full manual uninstall:</strong>{' '}
                  Close Hades II and the trainer, then remove{' '}
                  <code className="font-mono text-[var(--ink)]">Ship\d3d12.dll</code> (rename{' '}
                  <code className="font-mono text-[var(--ink)]">d3d12.dll.h2bak</code> back if present),
                  delete{' '}
                  <code className="font-mono text-[var(--ink)]">
                    Ship\ReturnOfModding\plugins\Local-H2CheatBridge
                  </code>{' '}
                  and{' '}
                  <code className="font-mono text-[var(--ink)]">
                    Ship\ReturnOfModding\.h2trainer_ready
                  </code>
                  , and optionally remove{' '}
                  <code className="font-mono text-[var(--ink)]">
                    %LOCALAPPDATA%\Hades2Trainer
                  </code>
                  .
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Broken after a Hades II update?</strong>{' '}
                  If a new Supergiant patch changes Lua hooks and the badge stops connecting, send us
                  your Hades II build number via our{' '}
                  <Link
                    href="/contact"
                    className="font-semibold text-[var(--mint)] underline underline-offset-4 hover:text-[var(--ink)]"
                  >
                    Contact page
                  </Link>{' '}
                  (
                  <a
                    href="mailto:contact@roguelikegame.org"
                    className="font-mono text-[var(--mint)] underline underline-offset-4 hover:text-[var(--ink)]"
                  >
                    contact@roguelikegame.org
                  </a>
                  ).
                </li>
              </ul>
            </section>

            {/* FAQ Section */}
            <section
              id="faq"
              className={styles.sectionCard}
              aria-labelledby="faq-heading"
            >
              <h2 id="faq-heading">Frequently Asked Questions</h2>
              <div className="divide-y divide-[var(--stroke)]">
                {faqs.map((item) => (
                  <article key={item.q} className="py-3 first:pt-0 last:pb-0">
                    <h3 className="m-0 text-sm font-semibold text-[var(--ink)]">
                      {item.q}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[var(--soft)]">
                      {item.a}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Related Hades II Wiki & Planning Links */}
            <section
              id="related-resources"
              className={styles.sectionCard}
              aria-labelledby="related-heading"
            >
              <h2 id="related-heading">Pair With Hades II Databases &amp; Guides</h2>
              <div className={styles.categoryGrid}>
                {[
                  {
                    title: 'Oath of the Unseen Vows',
                    desc: 'Compare all Vow fear levels before stress-testing 32 Fear encounters with Defense & Damage multipliers.',
                    href: `${hadesIIPaths.wiki}/vows`,
                    meta: 'Wiki Database',
                  },
                  {
                    title: 'Olympian Boons & Duos',
                    desc: 'Look up Boon prerequisites and use Edit Rerolls (Ctrl+Num 5) to assemble exact Duo builds.',
                    href: `${hadesIIPaths.wiki}/boons`,
                    meta: 'Wiki Database',
                  },
                  {
                    title: 'Weapon Builds & 32 Fear',
                    desc: 'Reference tested Underworld and Surface weapon loadouts to benchmark in sandbox runs.',
                    href: hadesIIPaths.builds,
                    meta: 'Build Hub',
                  },
                ].map((card) => (
                  <Link
                    key={card.href}
                    href={card.href}
                    className={styles.categoryCard}
                  >
                    <div className={styles.categoryTop}>
                      <h3>{card.title}</h3>
                    </div>
                    <p className={styles.categoryDesc}>{card.desc}</p>
                    <div className={styles.categoryFooter}>
                      <span>{card.meta}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </GameWikiShell>
  );
}
