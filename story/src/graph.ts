// Builds the full node/edge specification for the seven-track machine.
// Geometry is authored, content is data-driven.
import {
  BUNDLES,
  IDEAS,
  PILLARS,
  SOURCE_META,
  STATS,
  VERDICT_COLORS,
  WALLS,
  WHY_SHIPS,
  pillarByKey,
  type Idea,
  type PillarKey,
} from './data';

export type PanelSection = { heading: string; body?: string; items?: string[] };
export type Panel = {
  icon: string;
  title: string;
  stat?: string;
  accent: string;
  sections: PanelSection[];
  source?: string;
};

export type NodeSpec = {
  id: string;
  kind: 'stage' | 'problem' | 'idea' | 'gate' | 'bin' | 'hub' | 'laneBg' | 'colLabel';
  x: number;
  y: number;
  w: number;
  h: number;
  tags: string[];
  accent: string;
  title: string;
  icon?: string;
  stat?: string;
  blurb?: string;
  idea?: Idea;
  overlay?: 'bundles' | 'walls';
  panel?: Panel;
};

export type EdgeSpec = {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  tags: string[];
  accent: string;
  mode: 'token' | 'dash';
  tokens?: string[];
  duration?: number;
  dashed?: boolean;
  loop?: boolean;
  overlay?: 'bundles' | 'walls';
};

// ---- geometry ----
const IDEA_W = 216;
const IDEA_DY = 74;
const IDEA_COL_GAP = 18;
const LANE_GAP = 90;
const X = {
  map: 0,
  pillar: 430,
  gateExperts: 790,
  problem: 960,
  research: 1400,
  gateWeekend: 1740,
  demo: 1930,
  hub: 2450,
  gateDiscovery: 2490,
  gen: 2680,
  gateReview: 3230,
  bin: 3440,
  outreach: 3800,
};

const IDEAS_DIR: Record<PillarKey, string> = {
  'city-hall': 'thriving-city-hall',
  neighborhoods: 'thriving-neighborhoods',
  families: 'thriving-families',
  economy: 'thriving-economy',
  inclusive: 'thriving-inclusive-communities',
  'built-env': 'thriving-built-environment',
  storytelling: 'city-storytelling',
};

const byRealityDesc = (a: Idea, b: Idea) => (b.reality ?? -1) - (a.reality ?? -1);

type Lane = {
  pillar: (typeof PILLARS)[number];
  demos: Idea[];
  gens: Idea[];
  top: number;
  height: number;
  center: number;
};

// Ideas stack in two sub-columns per lane, so lane height grows by ceil(n/2).
const rowsFor = (n: number) => Math.ceil(n / 2);

function computeLanes(): { lanes: Lane[]; totalHeight: number } {
  let y = 0;
  const lanes: Lane[] = [];
  for (const pillar of PILLARS) {
    const mine = IDEAS.filter((i) => i.pillar === pillar.key);
    const demos = mine.filter((i) => i.source === 'Demo').sort(byRealityDesc);
    const gens = mine.filter((i) => i.source !== 'Demo').sort(byRealityDesc);
    const height = Math.max(rowsFor(demos.length), rowsFor(gens.length), 2.5) * IDEA_DY;
    lanes.push({ pillar, demos, gens, top: y, height, center: y + height / 2 });
    y += height + LANE_GAP;
  }
  return { lanes, totalHeight: y - LANE_GAP };
}

const { lanes, totalHeight } = computeLanes();
export const CANVAS_HEIGHT = totalHeight;
export const laneByPillar = new Map(lanes.map((l) => [l.pillar.key, l]));

// ---- panel builders ----

function ideaPanel(idea: Idea): Panel {
  const pillar = pillarByKey.get(idea.pillar)!;
  const sections: PanelSection[] = [];
  const src = SOURCE_META[idea.source];

  sections.push({
    heading: 'Origin',
    body:
      idea.source === 'Demo'
        ? `Built by a team during the 48-hour hackathon, answering: \u201c${idea.ps !== null ? pillar.problems[idea.ps] : 'unknown problem statement'}.\u201d`
        : idea.source === 'NEW'
          ? `Generated after the event by the opportunity-discovery pipeline (JTBD \u2192 pain points \u2192 prior art), answering: \u201c${idea.ps !== null ? pillar.problems[idea.ps] : 'unknown problem statement'}.\u201d`
          : `Created by Blue Ocean ERRC reframing (Eliminate / Reduce / Raise / Create) of the pillar\u2019s research, answering: \u201c${idea.ps !== null ? pillar.problems[idea.ps] : 'unknown problem statement'}.\u201d`,
  });

  if (idea.reality !== null) {
    sections.push({
      heading: 'Implementation reality',
      body: `Scored ${idea.reality}/25 (Tier ${idea.tier}) across five survivability dimensions \u2014 ownership clarity, data readiness, tech stack fit, integration surface, maintenance burden \u2014 against Richmond\u2019s verified tech stack.${idea.rank ? ` Ranked #${idea.rank} of 71 scoreable ideas.` : ''}`,
    });
  }

  if (idea.verdict) {
    const scores = [
      idea.mc !== null ? `Mayor\u2019s Choice ${idea.mc}` : null,
      idea.pa !== null ? `Pillar Award ${idea.pa}` : null,
      idea.ms !== null ? `Moonshot ${idea.ms}` : null,
    ].filter(Boolean);
    sections.push({
      heading: 'Roundtable verdict',
      body: `${idea.verdict}${scores.length ? ` \u00b7 ${scores.join(' \u00b7 ')}` : ''}. Persona assessments, tensions, and the fatal-flaw test live in roundtables/${idea.slug}.md.`,
    });
  }

  if (WHY_SHIPS[idea.slug]) {
    sections.push({ heading: 'Why it ships (top 10)', body: WHY_SHIPS[idea.slug] });
  }

  const bundles = BUNDLES.filter((b) => b.members.includes(idea.slug));
  if (bundles.length) {
    sections.push({
      heading: 'Shared infrastructure',
      items: bundles.map((b) => `${b.icon} ${b.name} \u2014 avg ${b.avg}/25 across ${b.members.length} ideas`),
    });
  }

  const walls = WALLS.filter((w) => w.blocks.includes(idea.slug));
  if (walls.length) {
    sections.push({
      heading: 'Blocked by',
      items: walls.map((w) => `${w.icon} ${w.name} \u2014 ${w.systems}`),
    });
  }

  if (idea.note) sections.push({ heading: 'Note', body: idea.note });

  return {
    icon: src.glyph === 'D' ? '\u{1F6E0}\u{FE0F}' : src.glyph === 'N' ? '\u{1F4A1}' : '\u{1F30A}',
    title: idea.name,
    stat: `${src.label}${idea.reality !== null ? ` \u00b7 ${idea.reality}/25 Tier ${idea.tier}` : ''}${idea.verdict ? ` \u00b7 ${idea.verdict}` : ''}`,
    accent: pillar.accent,
    sections,
    source: `ideas/${IDEAS_DIR[idea.pillar]}/${idea.slug}/ \u00b7 roundtables/${idea.slug}.md`,
  };
}

// ---- build nodes ----

export const NODES: NodeSpec[] = [];
export const EDGES: EdgeSpec[] = [];

// lane background tint bands
for (const lane of lanes) {
  NODES.push({
    id: `lanebg-${lane.pillar.key}`,
    kind: 'laneBg',
    x: X.pillar - 60,
    y: lane.top - 34,
    w: X.gateReview + 124 - (X.pillar - 60),
    h: lane.height + 68,
    tags: ['lanebg', `lane-${lane.pillar.key}`],
    accent: lane.pillar.accent,
    title: '',
  });
}

// MAP
NODES.push({
  id: 'map',
  kind: 'stage',
  x: X.map,
  y: totalHeight / 2 - 60,
  w: 250,
  h: 120,
  tags: ['backbone'],
  accent: '#93c5fd',
  icon: '\u{1F4D8}',
  title: "Mayor's Action Plan",
  stat: '7 pillars \u00b7 7 tracks',
  blurb: 'Richmond\u2019s strategic agenda set the frame before anyone said \u201chackathon.\u201d',
  panel: {
    icon: '\u{1F4D8}',
    title: "Mayor's Action Plan",
    stat: 'The source of the seven tracks',
    accent: '#93c5fd',
    sections: [
      {
        heading: 'The starting point',
        body: 'RVA Hacks 2026 did not invent its own themes. It borrowed the seven civic pillars of the Mayor\u2019s Action Plan \u2014 the city\u2019s actual strategic agenda \u2014 so every project would land on something Richmond already committed to. Each pillar became a full track through this machine.',
      },
      {
        heading: 'Why it matters',
        body: 'A hackathon aligned to the city\u2019s own plan has a customer on day one. Every demo on this map is an answer to a question City Hall was already asking.',
      },
    ],
    source: 'PILLARS.md',
  },
});

// gates
const gates: { id: string; x: number; icon: string; title: string; panel: Panel }[] = [
  {
    id: 'gate-experts',
    x: X.gateExperts,
    icon: '\u{1F9E0}',
    title: 'EXPERT BREAKOUTS',
    panel: {
      icon: '\u{1F9E0}',
      title: 'Expert Breakouts',
      stat: 'City staff \u00b7 nonprofits \u00b7 residents',
      accent: '#93c5fd',
      sections: [
        {
          heading: 'The people who own the problems wrote the questions',
          body: 'For each pillar, subject-matter experts \u2014 city department staff, nonprofit leaders, organizers \u2014 convened in breakout sessions and distilled the pillar into two concrete problem statements. Breakout transcripts were preserved and became a source of truth that every later review is judged against.',
        },
        {
          heading: 'Source-of-truth rule',
          body: 'The pipeline\u2019s first rule: work backward from the problem statements and breakout transcripts at all times. If a submission does not solve the problem as actually stated, it fails.',
        },
      ],
      source: 'CONTACTS.md \u00b7 skills/pillar-pipeline/SKILL.md (Phase 0)',
    },
  },
  {
    id: 'gate-weekend',
    x: X.gateWeekend,
    icon: '\u26A1',
    title: 'THE WEEKEND \u00b7 48 HOURS',
    panel: {
      icon: '\u26A1',
      title: 'The Weekend',
      stat: 'March 27\u201329, 2026 \u00b7 VCU Snead Hall \u00b7 38 demos',
      accent: '#fbbf24',
      sections: [
        {
          heading: 'What happened',
          body: 'Teams picked a problem statement, cloned their pillar\u2019s research repo, and built. 38 demos shipped across all seven tracks in one weekend.',
        },
        {
          heading: 'How they were judged live',
          body: 'Six rubric categories \u2014 Impact, Feasibility, User Value, Execution, Innovation, Equity & Inclusion \u2014 weighted three ways: Mayor\u2019s Choice (most implementable), Moonshot (most visionary), and seven Pillar Awards.',
        },
      ],
      source: 'RUBRIC.md \u00b7 JUDGE_SHEET.md',
    },
  },
  {
    id: 'gate-discovery',
    x: X.gateDiscovery,
    icon: '\u{1F4A1}',
    title: 'THE SECOND PIPELINE',
    panel: {
      icon: '\u{1F4A1}',
      title: 'Opportunity Discovery',
      stat: 'JTBD \u2192 pain points \u2192 prior art \u2192 36 new ideas',
      accent: '#34d399',
      sections: [
        {
          heading: 'Independent by design',
          body: 'Some teams built shiny side quests. So a parallel pipeline ignored the demos entirely and went back to the 14 problem statements: three jobs-to-be-done per statement, pain-point research, and a mandatory prior-art scan before any ideation.',
        },
        {
          heading: 'Two flavors',
          body: `${STATS.news} NEW ideas were designed directly from the research; ${STATS.bluesky} more came from Blue Ocean ERRC reframing (Eliminate / Reduce / Raise / Create). None of these existed at the hackathon \u2014 they enter the machine here, through the dashed edges.`,
        },
      ],
      source: 'ideas/*/NEW_IDEAS.md \u00b7 ideas/*/NEW_IDEAS_BLUESKY.md',
    },
  },
  {
    id: 'gate-review',
    x: X.gateReview,
    icon: '\u2696\uFE0F',
    title: 'THE REVIEW MACHINE',
    panel: {
      icon: '\u2696\uFE0F',
      title: 'The Review Machine',
      stat: '10-stage lifecycle \u00b7 5-dimension reality scoring',
      accent: '#34d399',
      sections: [
        {
          heading: '10-stage lifecycle review',
          body: 'Every demo was forced through problem understanding, stakeholder understanding, questions & unknowns, evidence, prior art, data reality, concept refinement, feasibility, validation plan, and pilot readiness \u2014 with hard fail flags (FAIL_MISALIGNED, FAIL_DEMO_DATA, FAIL_NO_SME_PATH\u2026) and a decision gate: Adopt, Repair, Reframe, Archive, or Spin out.',
        },
        {
          heading: 'Implementation reality scoring',
          body: 'Then all 73 ideas were scored 1\u20135 on five survivability dimensions \u2014 ownership clarity, data readiness, tech stack fit, integration surface, maintenance burden \u2014 against a verified reference of Richmond\u2019s actual systems and AI policy. 16 reached Tier S.',
        },
        {
          heading: 'The discriminator',
          body: 'Integration Surface separates winners from casualties: standalone ideas average 19.1/25; deep-integration ideas average 11.4. The single highest-leverage architectural decision is building standalone tools on public APIs.',
        },
      ],
      source: 'skills/pillar-pipeline/SKILL.md \u00b7 ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md',
    },
  },
];

for (const g of gates) {
  NODES.push({
    id: g.id,
    kind: 'gate',
    x: g.x,
    y: -70,
    w: 84,
    h: totalHeight + 140,
    tags: ['gate'],
    accent: '#7c9bd4',
    icon: g.icon,
    title: g.title,
    panel: g.panel,
  });
}

// column labels
const COL_LABELS = [
  { id: 'col-problems', x: X.problem, title: '14 PROBLEM STATEMENTS', w: 220 },
  { id: 'col-research', x: X.research, title: 'RESEARCH CORPUS', w: 240 },
  { id: 'col-demos', x: X.demo, title: '38 DEMOS \u00b7 BUILT IN 48H', w: IDEA_W * 2 + IDEA_COL_GAP },
  { id: 'col-gens', x: X.gen, title: '36 IDEAS \u00b7 BUILT FROM RESEARCH', w: IDEA_W * 2 + IDEA_COL_GAP },
  { id: 'col-bins', x: X.bin, title: 'ROUNDTABLE VERDICTS', w: 230 },
];
for (const c of COL_LABELS) {
  NODES.push({
    id: c.id,
    kind: 'colLabel',
    x: c.x,
    y: -160,
    w: c.w,
    h: 30,
    tags: ['collabel'],
    accent: '#64748b',
    title: c.title,
  });
}

// per-lane nodes
for (const lane of lanes) {
  const p = lane.pillar;
  const laneTag = `lane-${p.key}`;

  NODES.push({
    id: `pillar-${p.key}`,
    kind: 'stage',
    x: X.pillar,
    y: lane.center - 50,
    w: 240,
    h: 100,
    tags: ['pillar', laneTag],
    accent: p.accent,
    icon: p.icon,
    title: p.title,
    stat: `${lane.demos.length} demos \u00b7 ${lane.gens.length} generated ideas`,
    panel: {
      icon: p.icon,
      title: p.title,
      stat: `Track ${PILLARS.indexOf(p) + 1} of 7`,
      accent: p.accent,
      sections: [
        { heading: 'Problem statements written for this track', items: p.problems.slice() },
        {
          heading: 'What ran on this track',
          body: `${lane.demos.length} hackathon demos and ${lane.gens.length} post-event ideas (researched + Blue Ocean), every one traceable to a problem statement.`,
        },
        {
          heading: 'Deep research',
          body: `hack4rva/${p.repo} holds this pillar\u2019s full corpus \u2014 51\u201370 deep research reports, data inventories, prior art, build guides, and Hackbot.`,
        },
      ],
      source: `PILLARS.md \u00b7 ideas/${IDEAS_DIR[p.key]}/`,
    },
  });

  EDGES.push({
    id: `map-${p.key}`,
    source: 'map',
    target: `pillar-${p.key}`,
    tags: ['map', laneTag],
    accent: p.accent,
    mode: 'token',
    tokens: ['\u{1F4D8}'],
    duration: 5,
  });

  // problem statements
  p.problems.forEach((prob, i) => {
    const id = `ps-${p.key}-${i}`;
    NODES.push({
      id,
      kind: 'problem',
      x: X.problem,
      y: lane.center - 78 + i * 82,
      w: 220,
      h: 66,
      tags: ['problem', laneTag],
      accent: p.accent,
      icon: '\u{1F4CB}',
      title: prob,
      panel: {
        icon: '\u{1F4CB}',
        title: prob,
        stat: `${p.title} \u00b7 problem statement ${i + 1} of 2`,
        accent: p.accent,
        sections: [
          {
            heading: 'Written by experts, given to hackers',
            body: 'Distilled in this pillar\u2019s expert breakout from the Mayor\u2019s Action Plan. Each statement names a real user, a real friction, and a real system \u2014 these are briefs, not themes.',
          },
          {
            heading: 'What answered it',
            items: IDEAS.filter((x) => x.pillar === p.key && x.ps === i).map(
              (x) => `${x.name} (${SOURCE_META[x.source].glyph}${x.reality !== null ? ` \u00b7 ${x.reality}/25` : ''}${x.verdict ? ` \u00b7 ${x.verdict}` : ''})`,
            ),
          },
        ],
        source: 'PILLARS.md',
      },
    });
    EDGES.push({
      id: `frame-${p.key}-${i}`,
      source: `pillar-${p.key}`,
      target: id,
      tags: ['frame', laneTag],
      accent: p.accent,
      mode: 'token',
      tokens: ['\u{1F4CB}'],
      duration: 4,
    });
    EDGES.push({
      id: `corpus-${p.key}-${i}`,
      source: id,
      target: `research-${p.key}`,
      tags: ['corpus', laneTag],
      accent: p.accent,
      mode: 'token',
      tokens: ['\u{1F50D}'],
      duration: 4,
    });
  });

  // research node
  NODES.push({
    id: `research-${p.key}`,
    kind: 'stage',
    x: X.research,
    y: lane.center - 52,
    w: 240,
    h: 104,
    tags: ['research', laneTag],
    accent: p.accent,
    icon: '\u{1F4DA}',
    title: `hack4rva/${p.repo}`,
    stat: '51\u201370 reports \u00b7 Hackbot',
    panel: {
      icon: '\u{1F4DA}',
      title: `hack4rva/${p.repo}`,
      stat: 'This track\u2019s research corpus',
      accent: p.accent,
      sections: [
        {
          heading: 'Built before the first line of code',
          body: 'A dedicated GitHub repository holding 51\u201370 deep research reports: problem landscapes, user research, service inventories, data indexes, prior art, risks, and MVP guidance \u2014 plus a QUICKSTART and Hackbot, an AI assistant that knows the pillar inside and out.',
        },
        {
          heading: 'The point',
          body: 'Hackers on this track never faced a blank page. The creative work of the weekend started where most hackathons end: with the problem already understood.',
        },
      ],
      source: `github.com/hack4rva/${p.repo}`,
    },
  });

  // ideas: two sub-columns, filled left-to-right in score order
  const place = (list: Idea[], x: number, extraTag: string, edge: (idea: Idea) => void) => {
    const rows = rowsFor(list.length);
    const start = lane.center - (rows * IDEA_DY) / 2 + (IDEA_DY - 60) / 2;
    list.forEach((idea, i) => {
      NODES.push({
        id: `idea-${idea.slug}`,
        kind: 'idea',
        x: x + (i % 2) * (IDEA_W + IDEA_COL_GAP),
        y: start + Math.floor(i / 2) * IDEA_DY,
        w: IDEA_W,
        h: 60,
        tags: [
          'idea',
          extraTag,
          laneTag,
          `source-${idea.source.toLowerCase()}`,
          idea.tier ? `tier-${idea.tier}` : 'tier-none',
          idea.verdict ? `verdict-${idea.verdict.replace(/\s+/g, '-').toLowerCase()}` : 'verdict-none',
          ...(BUNDLES.some((b) => b.members.includes(idea.slug)) ? ['bundled'] : []),
          ...(WALLS.some((w) => w.blocks.includes(idea.slug)) ? ['walled'] : []),
        ],
        accent: p.accent,
        title: idea.name,
        idea,
        panel: ideaPanel(idea),
      });
      edge(idea);
    });
  };

  place(lane.demos, X.demo, 'demo', (idea) => {
    EDGES.push({
      id: `build-${idea.slug}`,
      source: `research-${p.key}`,
      target: `idea-${idea.slug}`,
      tags: ['build', laneTag],
      accent: p.accent,
      mode: 'token',
      tokens: ['\u26A1'],
      duration: 4,
    });
  });

  place(lane.gens, X.gen, 'gen', (idea) => {
    EDGES.push({
      id: `discover-${idea.slug}`,
      source: idea.ps !== null ? `ps-${p.key}-${idea.ps}` : `research-${p.key}`,
      target: `idea-${idea.slug}`,
      tags: ['discover', laneTag],
      accent: p.accent,
      mode: 'token',
      tokens: ['\u{1F4A1}'],
      duration: 6,
      dashed: true,
    });
  });
}

// ---- verdict bins ----
const BIN_DEFS = [
  {
    id: 'bin-ship',
    title: 'SHIP',
    count: STATS.ship,
    color: VERDICT_COLORS.SHIP,
    verdicts: ['SHIP'],
    blurb: 'Cleared for pursuit \u2014 the roundtable found no fatal flaw.',
  },
  {
    id: 'bin-cond',
    title: 'SHIP WITH CONDITIONS',
    count: STATS.cond,
    color: VERDICT_COLORS['SHIP WITH CONDITIONS'],
    verdicts: ['SHIP WITH CONDITIONS'],
    blurb: 'Viable, but a named blocker must be cleared first.',
  },
  {
    id: 'bin-hold',
    title: 'HOLD / UNKNOWN',
    count: IDEAS.filter((i) => i.verdict === 'HOLD' || i.verdict === 'UNKNOWN').length,
    color: VERDICT_COLORS.HOLD,
    verdicts: ['HOLD', 'UNKNOWN'],
    blurb: 'Unresolved \u2014 needs another look.',
  },
  {
    id: 'bin-kill',
    title: 'KILL',
    count: STATS.kill,
    color: VERDICT_COLORS.KILL,
    verdicts: ['KILL'],
    blurb: 'Killed on the record, with reasons.',
  },
];

{
  const binHeights = BIN_DEFS.map((b) => Math.max(80, b.count * 9 + 44));
  const totalBins = binHeights.reduce((a, h) => a + h, 0) + (BIN_DEFS.length - 1) * 50;
  let y = totalHeight / 2 - totalBins / 2;
  BIN_DEFS.forEach((b, i) => {
    NODES.push({
      id: b.id,
      kind: 'bin',
      x: X.bin,
      y,
      w: 230,
      h: binHeights[i],
      tags: ['bin'],
      accent: b.color,
      title: b.title,
      stat: `${b.count} ideas`,
      panel: {
        icon: '\u{1F5E3}\uFE0F',
        title: `Roundtable verdict: ${b.title}`,
        stat: `${b.count} of 73 evaluated ideas`,
        accent: b.color,
        sections: [
          { heading: 'What it means', body: b.blurb },
          {
            heading: 'Ideas',
            items: IDEAS.filter((x) => x.verdict && b.verdicts.includes(x.verdict))
              .sort((a, z) => (z.mc ?? 0) - (a.mc ?? 0))
              .map((x) => `${x.name}${x.mc !== null ? ` \u2014 MC ${x.mc}` : ''}`),
          },
        ],
        source: 'roundtables/SUMMARY.md',
      },
    });
    y += binHeights[i] + 50;
  });
}

// judge edges: every verdicted idea -> its bin
for (const idea of IDEAS) {
  if (!idea.verdict) continue;
  const bin = BIN_DEFS.find((b) => b.verdicts.includes(idea.verdict!))!;
  EDGES.push({
    id: `judge-${idea.slug}`,
    source: `idea-${idea.slug}`,
    target: bin.id,
    tags: ['judge', `lane-${idea.pillar}`, `judge-${bin.id}`],
    accent: VERDICT_COLORS[idea.verdict],
    mode: 'dash',
  });
}

// ---- outreach + loop ----
NODES.push({
  id: 'outreach',
  kind: 'stage',
  x: X.outreach,
  y: totalHeight / 2 - 66,
  w: 250,
  h: 132,
  tags: ['backbone'],
  accent: '#34d399',
  icon: '\u2709\uFE0F',
  title: 'Back to the Experts',
  stat: '20 outreach drafts \u00b7 7 SME packages',
  blurb: 'Evidence returns to the people who framed the problems.',
  panel: {
    icon: '\u2709\uFE0F',
    title: 'Back to the Experts',
    stat: 'The loop closes',
    accent: '#34d399',
    sections: [
      {
        heading: 'Research-grounded outreach',
        body: '20 outreach email drafts across the seven pillars, each leading with confirmed findings and asking only the questions research could not answer \u2014 backed by 20 detailed question pages.',
      },
      {
        heading: 'Output review packages',
        body: 'Each pillar has a full SME pre-read: outputs inventory, what\u2019s worth preserving, continuation paths, a verified funding landscape, and a cross-pillar executive summary with a 30/60/90-day plan.',
      },
      {
        heading: 'And then it repeats',
        body: 'The experts who wrote the problem statements receive prototypes, verdicts, and specific asks. Their answers become the next cycle\u2019s source of truth. The loop \u2014 not the weekend \u2014 is the machine.',
      },
    ],
    source: 'outreach/ \u00b7 output-reviews/ \u00b7 POST_HACKATHON_CONTACTS.md',
  },
});

for (const b of BIN_DEFS) {
  EDGES.push({
    id: `report-${b.id}`,
    source: b.id,
    target: 'outreach',
    tags: ['report'],
    accent: b.color,
    mode: 'token',
    tokens: ['\u{1F4C4}'],
    duration: 4,
  });
}

EDGES.push({
  id: 'loop',
  source: 'outreach',
  target: 'gate-experts',
  sourceHandle: 'out-bottom',
  targetHandle: 'in-bottom',
  tags: ['loop'],
  accent: '#34d399',
  mode: 'token',
  tokens: ['\u2709\uFE0F', '\u2709\uFE0F', '\u2709\uFE0F'],
  duration: 14,
  dashed: true,
  loop: true,
});

// ---- overlay hubs: bundles and walls ----
{
  const spread = (n: number, i: number) => (totalHeight / (n + 1)) * (i + 1) - 50;
  BUNDLES.forEach((b, i) => {
    NODES.push({
      id: b.id,
      kind: 'hub',
      x: X.hub,
      y: spread(BUNDLES.length, i),
      w: 220,
      h: 92,
      tags: ['hub-bundle'],
      overlay: 'bundles',
      accent: '#e879f9',
      icon: b.icon,
      title: b.name,
      stat: `${b.members.length} ideas \u00b7 avg ${b.avg}/25`,
      panel: {
        icon: b.icon,
        title: b.name,
        stat: `${b.members.length} ideas share this infrastructure \u00b7 avg ${b.avg}/25`,
        accent: '#e879f9',
        sections: [
          { heading: 'The hidden connection', body: b.insight },
          {
            heading: 'Members',
            items: b.members.map((slug) => {
              const idea = IDEAS.find((x) => x.slug === slug);
              return idea ? `${idea.name} (${pillarByKey.get(idea.pillar)!.title})` : slug;
            }),
          },
        ],
        source: 'ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md \u00a7 Hidden Connections',
      },
    });
    for (const slug of b.members) {
      EDGES.push({
        id: `${b.id}-${slug}`,
        source: `idea-${slug}`,
        target: b.id,
        tags: ['bundle-edge'],
        overlay: 'bundles',
        accent: '#e879f9',
        mode: 'dash',
        dashed: true,
      });
    }
  });

  WALLS.forEach((w, i) => {
    NODES.push({
      id: w.id,
      kind: 'hub',
      x: X.hub,
      y: spread(WALLS.length, i),
      w: 220,
      h: 92,
      tags: ['hub-wall'],
      overlay: 'walls',
      accent: '#f87171',
      icon: w.icon,
      title: w.name,
      stat: `blocks ${w.blocks.length} idea${w.blocks.length > 1 ? 's' : ''}`,
      panel: {
        icon: w.icon,
        title: w.name,
        stat: w.systems,
        accent: '#f87171',
        sections: [
          {
            heading: 'What it blocks',
            items: w.blocks.map((slug) => IDEAS.find((x) => x.slug === slug)?.name ?? slug),
          },
          { heading: 'Workaround', body: w.workaround },
        ],
        source: 'ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md \u00a7 Five Structural Walls',
      },
    });
    for (const slug of w.blocks) {
      EDGES.push({
        id: `${w.id}-${slug}`,
        source: w.id,
        target: `idea-${slug}`,
        tags: ['wall-edge'],
        overlay: 'walls',
        accent: '#f87171',
        mode: 'dash',
        dashed: true,
      });
    }
  });
}

export const nodeSpecById = new Map(NODES.map((n) => [n.id, n]));
