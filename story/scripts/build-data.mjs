// Builds src/ideas-data.json by joining three sources in the parent repo:
//   1. ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md  -> name, pillar, source, reality score
//   2. roundtables/SUMMARY.md                     -> verdict, MC/PA/MS scores
//   3. ideas/*/*/README.md                        -> which problem statement each project answers
// Run from story/: node scripts/build-data.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const ROOT = new URL('../..', import.meta.url).pathname;

const PILLAR_KEYS = {
  'City Hall': 'city-hall',
  Neighborhoods: 'neighborhoods',
  Families: 'families',
  Economy: 'economy',
  Inclusive: 'inclusive',
  'Built Env': 'built-env',
  Storytelling: 'storytelling',
};

// Synthesis display name -> roundtable/dir slug, where simple normalization fails.
const SLUG_ALIASES = {
  'contract-expiry-alerts': 'expiry-alerts',
  'deterministic-service-wizard': 'service-wizard',
  'hud-rent-cap-auto-validator': 'hud-rent-cap-validator',
  'site-sign-case-number-text-back': 'site-sign-text-back',
  'renter-aware-notification-system': 'renter-aware-notifications',
  'whatsapp-service-finder-bot': 'whatsapp-service-finder',
  'ada-detour-digital-publisher': 'ada-detour-publisher',
  'grtc-construction-conflict-detector': 'grtc-construction-conflict-detector',
  'you-get-what-you-give-rva': 'you-get-what-you-give',
  'fulton-oral-history-map': 'fulton-oral-history',
  'community-story-pop-up-kit': 'community-story-popup-kit',
  careerbridge: 'career-bridge',
  'what-s-on-my-street': 'whats-on-my-street',
  'what-s-on-rva': 'whats-on-rva',
};

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/[\u2013\u2014]/g, '-') // en/em dashes
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const toSlug = (name) => {
  const s = slugify(name);
  return SLUG_ALIASES[s] ?? s;
};

// --- 1. Parse the synthesis master ranking ---
const synth = readFileSync(`${ROOT}/ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md`, 'utf8');
const ideas = new Map();
for (const m of synth.matchAll(/^\| (\d+) \| (.+?) \| (.+?) \| (Demo|NEW|BLUESKY) \| \*\*(\d+)\*\* \|$/gm)) {
  const [, rank, name, pillar, source, score] = m;
  const cleanName = name.replace(/^"|"$/g, '');
  const slug = toSlug(cleanName);
  ideas.set(slug, {
    slug,
    name: cleanName,
    pillar: PILLAR_KEYS[pillar.trim()],
    source,
    rank: Number(rank),
    reality: Number(score),
    tier: score >= 21 ? 'S' : score >= 16 ? 'A' : score >= 11 ? 'B' : 'C',
  });
}

// Not-scoreable rows (duplicate + corrupted) — kept for honesty.
ideas.set('rva-neighborhood-watch', {
  slug: 'rva-neighborhood-watch',
  name: 'RVA Neighborhood Watch',
  pillar: 'neighborhoods',
  source: 'Demo',
  reality: null,
  tier: null,
  note: 'Not scoreable: duplicate of RVA Plotlines (same team/project)',
});
ideas.set('unknown-corrupted', {
  slug: 'unknown-corrupted',
  name: 'Unknown (corrupted)',
  pillar: 'families',
  source: 'Demo',
  reality: null,
  tier: null,
  note: 'Not scoreable: demo video file corrupted; unrecoverable',
});
// A 74th idea: added to the pipeline after the reality synthesis, evaluated at roundtables only.
ideas.set('city-activity-transparency-system', {
  slug: 'city-activity-transparency-system',
  name: 'City Activity Transparency System',
  pillar: 'city-hall',
  source: 'NEW',
  reality: null,
  tier: null,
  note: 'Added after the Implementation Reality synthesis; evaluated at the roundtables only. Dedicated architecture and prior-art research lives in research/cats-*.md.',
});
ideas.set('roadway-repairs-along-route', {
  slug: 'roadway-repairs-along-route',
  name: 'Roadway Repairs Along Route',
  pillar: 'built-env',
  source: 'Demo',
  reality: null,
  tier: null,
  note: 'Late Devpost submission ingested after the event; evaluated at the roundtables only, so it carries award scores but no Implementation Reality score.',
});

// --- 2. Parse roundtable verdicts ---
const rt = readFileSync(`${ROOT}/roundtables/SUMMARY.md`, 'utf8');
const verdicts = new Map();
for (const m of rt.matchAll(
  /^\| \d+ \| ([a-z0-9-]+) \| (SHIP WITH CONDITIONS|SHIP|HOLD|KILL|UNKNOWN) \| ([\d?]+) \| ([\d?]+) \| ([\d?]+) \|$/gm,
)) {
  const [, slug, verdict, mc, pa, ms] = m;
  verdicts.set(slug, {
    verdict,
    mc: mc === '?' ? null : Number(mc),
    pa: pa === '?' ? null : Number(pa),
    ms: ms === '?' ? null : Number(ms),
  });
}

// --- 3. Problem statement per project dir ---
const grep = execSync(
  `grep -H '^\\*\\*Problem Statement' ${ROOT}/ideas/*/*/README.md || true`,
  { encoding: 'utf8', shell: '/bin/bash' },
);
// Distinctive phrase -> [pillarKey, problem index]
const PS_MARKERS = [
  ['routed correctly', 'city-hall', 0],
  ['PDF hunting', 'city-hall', 1],
  ['development proposals', 'neighborhoods', 0],
  ['stays affordable', 'neighborhoods', 1],
  ['summer jobs', 'families', 0],
  ['maternal health', 'families', 1],
  ['minority-owned businesses', 'economy', 0],
  ['first-time entrepreneurs', 'economy', 1],
  ['without creating accounts', 'inclusive', 0],
  ['repeating their story', 'inclusive', 1],
  ['transportation and infrastructure', 'built-env', 0],
  ['snow removal', 'built-env', 1],
  ['arts and cultural events', 'storytelling', 0],
  ['lived experiences', 'storytelling', 1],
];
const problemOf = new Map();
for (const line of grep.split('\n')) {
  const m = line.match(/ideas\/[^/]+\/([^/]+)\/README\.md:(.*)$/);
  if (!m) continue;
  const [, dirSlug, text] = m;
  const hit = PS_MARKERS.find(([phrase]) => text.includes(phrase));
  if (hit) problemOf.set(dirSlug, { pillar: hit[1], ps: hit[2] });
}

// --- Join ---
const unmatchedVerdicts = [...verdicts.keys()].filter((s) => !ideas.has(s));
const out = [];
for (const idea of ideas.values()) {
  const v = verdicts.get(idea.slug);
  const p = problemOf.get(idea.slug);
  if (p && p.pillar !== idea.pillar) {
    console.warn(`PILLAR MISMATCH for ${idea.slug}: synthesis=${idea.pillar} readme=${p.pillar}`);
  }
  out.push({
    ...idea,
    verdict: v?.verdict ?? null,
    mc: v?.mc ?? null,
    pa: v?.pa ?? null,
    ms: v?.ms ?? null,
    ps: p?.ps ?? null,
  });
}

console.log(`ideas: ${out.length}`);
console.log(`with verdicts: ${out.filter((i) => i.verdict).length}`);
console.log(`with problem mapping: ${out.filter((i) => i.ps !== null).length}`);
console.log(`roundtable slugs not in synthesis: ${JSON.stringify(unmatchedVerdicts)}`);
console.log(
  `synthesis ideas without verdict: ${JSON.stringify(out.filter((i) => !i.verdict).map((i) => i.slug))}`,
);

writeFileSync(new URL('../src/ideas-data.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log('wrote src/ideas-data.json');
