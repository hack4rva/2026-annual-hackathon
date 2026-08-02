// All numbers here are sourced from this repository:
// PILLARS.md, INDEX.md, ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md,
// roundtables/SUMMARY.md, outreach/emails/, output-reviews/.

export type DetailSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type StageDef = {
  id: string;
  title: string;
  icon: string;
  stat?: string;
  blurb: string;
  act: 1 | 2 | 3;
  x: number;
  y: number;
  accent: string;
  small?: boolean;
  details: DetailSection[];
  source?: string; // where in the repo this node's facts live
};

export type FlowDef = {
  id: string;
  source: string;
  target: string;
  tokens: string[];
  duration?: number;
  loop?: boolean; // routed along the bottom, back to the start
};

export type Chapter = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  focusNodes: string[];
  focusEdges: string[];
};

export const ACT_COLORS = { 1: '#60a5fa', 2: '#fbbf24', 3: '#34d399' } as const;

export const PILLARS = [
  {
    id: 'city-hall',
    icon: '\u{1F3DB}\u{FE0F}',
    title: 'A Thriving City Hall',
    accent: '#60a5fa',
    problems: ['Resident Service Navigation', 'Procurement Risk & Opportunity Review'],
    repo: 'pillar-thriving-city-hall',
  },
  {
    id: 'neighborhoods',
    icon: '\u{1F3D8}\u{FE0F}',
    title: 'Thriving Neighborhoods',
    accent: '#34d399',
    problems: ['Neighborhood Development Discovery', 'Affordable Housing Compliance Monitoring'],
    repo: 'pillar-thriving-neighborhoods',
  },
  {
    id: 'families',
    icon: '\u{1F46A}',
    title: 'Thriving Families',
    accent: '#fbbf24',
    problems: ['Youth Employment Pathways', 'Maternal Health Data Coordination'],
    repo: 'pillar-thriving-families',
  },
  {
    id: 'economy',
    icon: '\u{1F4BC}',
    title: 'A Thriving Economy',
    accent: '#f472b6',
    problems: ['MBE Contracting Discovery', 'Small Business Navigation'],
    repo: 'pillar-thriving-economy',
  },
  {
    id: 'inclusive',
    icon: '\u{1F91D}',
    title: 'Thriving & Inclusive Communities',
    accent: '#a78bfa',
    problems: ['Immigrant Service Discovery', 'Cross-Agency Service Navigation'],
    repo: 'pillar-thriving-inclusive-communities',
  },
  {
    id: 'built-env',
    icon: '\u{1F3D7}\u{FE0F}',
    title: 'Thriving Built Environment',
    accent: '#fb923c',
    problems: ['Infrastructure Project Visibility', 'Fleet Operations & Street Service Tracking'],
    repo: 'pillar-thriving-built-environment',
  },
  {
    id: 'storytelling',
    icon: '\u{1F3A8}',
    title: 'A City That Tells Its Stories',
    accent: '#22d3ee',
    problems: ['Arts & Cultural Event Discovery', 'Resident Stories as Civic Insight'],
    repo: 'pillar-city-storytelling',
  },
];

const PILLAR_X = 340;
const PILLAR_GAP = 104;
const MID_Y = 330;

export const STAGES: StageDef[] = [
  {
    id: 'map',
    title: "Mayor's Action Plan",
    icon: '\u{1F4D8}',
    stat: '7 pillars',
    blurb: "Richmond's strategic plan set the frame before anyone talked about a hackathon.",
    act: 1,
    x: 0,
    y: MID_Y,
    accent: ACT_COLORS[1],
    details: [
      {
        heading: 'The starting point',
        body: 'RVA Hacks 2026 did not invent its own themes. It borrowed the seven civic pillars of the Mayor\u2019s Action Plan (MAP) \u2014 the city\u2019s actual strategic agenda \u2014 so every weekend project would map onto something Richmond already committed to doing.',
      },
      {
        heading: 'Why it matters',
        body: 'A hackathon aligned to the city\u2019s own plan has a customer on day one. The demos were answers to questions City Hall was already asking.',
      },
    ],
    source: 'PILLARS.md',
  },
  ...PILLARS.map((p, i) => ({
    id: `pillar-${p.id}`,
    title: p.title,
    icon: p.icon,
    blurb: '',
    act: 1 as const,
    x: PILLAR_X,
    y: MID_Y - 3 * PILLAR_GAP + i * PILLAR_GAP,
    accent: p.accent,
    small: true,
    details: [
      {
        heading: 'Problem statements written for this pillar',
        items: p.problems,
      },
      {
        heading: 'Deep research',
        body: `A dedicated GitHub repository (hack4rva/${p.repo}) holds this pillar\u2019s full research corpus.`,
      },
    ],
    source: 'PILLARS.md',
  })),
  {
    id: 'breakouts',
    title: 'Expert Breakouts',
    icon: '\u{1F9E0}',
    stat: 'City staff \u00b7 nonprofits \u00b7 residents',
    blurb: 'The people who own the problems wrote the questions.',
    act: 1,
    x: 700,
    y: MID_Y,
    accent: ACT_COLORS[1],
    details: [
      {
        heading: 'Who was in the room',
        body: 'For each pillar, subject-matter experts \u2014 city department staff, nonprofit leaders, and organizers \u2014 convened in breakout sessions to distill each pillar into concrete, workable problem statements. Breakout transcripts were preserved and became a source of truth for every later review.',
      },
      {
        heading: 'The organizing team',
        items: [
          'Programming & pillar coordination \u00b7 platform & city relationships',
          'Operations & logistics \u00b7 entrepreneurial ecosystems',
          'Partnerships & community \u00b7 sponsorships \u00b7 communications',
        ],
      },
    ],
    source: 'CONTACTS.md \u00b7 skills/pillar-pipeline/SKILL.md',
  },
  {
    id: 'problems',
    title: '14 Problem Statements',
    icon: '\u{1F4CB}',
    stat: '2 per pillar',
    blurb: 'Precise enough to build against. Real enough to matter.',
    act: 1,
    x: 1010,
    y: MID_Y,
    accent: ACT_COLORS[1],
    details: [
      {
        heading: 'Every statement, expert-written',
        items: PILLARS.flatMap((p) => p.problems.map((pr) => `${p.icon} ${pr}`)),
      },
      {
        heading: 'The design rule',
        body: 'Each statement names a real user, a real friction, and a real system \u2014 "so requests get routed correctly the first time," "with less manual PDF hunting." These are not themes. They are briefs.',
      },
    ],
    source: 'PILLARS.md',
  },
  {
    id: 'research',
    title: 'The Research Engine',
    icon: '\u{1F4DA}',
    stat: '7 repos \u00b7 51\u201370 reports each',
    blurb: 'Hundreds of deep research reports, built before the first line of code.',
    act: 1,
    x: 1330,
    y: MID_Y - 170,
    accent: ACT_COLORS[1],
    details: [
      {
        heading: 'One research repository per pillar',
        body: 'Each pillar got its own GitHub repo with 51\u201370 deep research reports: problem landscapes, user research, service inventories, data indexes, prior art, risks, and MVP guidance.',
      },
      {
        heading: 'Hackbot',
        body: 'Every repo shipped with Hackbot \u2014 an AI assistant that knows its pillar inside and out \u2014 plus a QUICKSTART so teams could be productive in minutes.',
      },
      {
        heading: 'The point',
        body: 'Hackers did not start from a blank page. They started from a curated corpus that would take an individual months to assemble.',
      },
    ],
    source: 'INDEX.md \u00b7 pillar research repos (hack4rva/pillar-*)',
  },
  {
    id: 'weekend',
    title: 'The Weekend',
    icon: '\u26A1',
    stat: '48 hours \u00b7 38 demos',
    blurb: 'March 27\u201329, 2026 \u00b7 VCU Snead Hall',
    act: 2,
    x: 1650,
    y: MID_Y,
    accent: ACT_COLORS[2],
    details: [
      {
        heading: 'What happened',
        body: 'Teams picked a problem statement, cloned their pillar\u2019s research repo, and built. 38 demos shipped across all seven pillars in one weekend.',
      },
      {
        heading: 'How they were judged',
        body: 'Six rubric categories \u2014 Impact, Feasibility, User Value, Execution, Innovation, Equity & Inclusion \u2014 weighted differently for three awards: Mayor\u2019s Choice (most implementable), Moonshot (most visionary), and seven Pillar Awards.',
      },
    ],
    source: 'RUBRIC.md \u00b7 JUDGE_SHEET.md \u00b7 ideas/',
  },
  {
    id: 'lifecycle',
    title: '10-Stage Lifecycle Review',
    icon: '\u{1F52C}',
    stat: 'Every demo, no exceptions',
    blurb: 'From problem understanding to pilot readiness \u2014 with hard fail flags.',
    act: 3,
    x: 1980,
    y: MID_Y - 170,
    accent: ACT_COLORS[3],
    details: [
      {
        heading: 'The ten stages',
        items: [
          'Problem understanding \u00b7 stakeholder understanding',
          'Questions & unknowns \u00b7 evidence gathering',
          'Prior art scan \u00b7 data reality check',
          'Concept refinement \u00b7 feasibility path',
          'Validation plan \u00b7 pilot readiness',
        ],
      },
      {
        heading: 'Hard fail rules',
        body: 'Demos that solved the wrong problem, relied on fake data, or had no path to a real pilot were flagged: FAIL_MISALIGNED, FAIL_DEMO_DATA, FAIL_NO_SME_PATH. A flag is not death \u2014 it says what must be fixed first.',
      },
      {
        heading: 'Decision gate',
        body: 'Every project was classified: Adopt, Repair, Reframe, Archive, or Spin out. Without the gate, the pipeline is a museum of markdown files.',
      },
    ],
    source: 'skills/pillar-pipeline/SKILL.md \u00b7 LIFECYCLE_RUBRIC.md',
  },
  {
    id: 'discovery',
    title: 'Opportunity Discovery',
    icon: '\u{1F4A1}',
    stat: '+35 new ideas',
    blurb: 'A second pipeline started from the problems \u2014 not the demos.',
    act: 3,
    x: 1650,
    y: MID_Y + 240,
    accent: ACT_COLORS[3],
    details: [
      {
        heading: 'Independent by design',
        body: 'Some teams built shiny side quests. So a parallel pipeline ignored the demos entirely and asked: given these 14 problem statements, what are the highest-leverage solutions?',
      },
      {
        heading: 'The method',
        body: 'Three jobs-to-be-done per problem statement, pain-point research, and a mandatory prior-art scan \u2014 before any ideation. It produced 21 NEW ideas plus 14 Blue Ocean ideas from Eliminate/Reduce/Raise/Create reframing.',
      },
    ],
    source: 'ideas/*/NEW_IDEAS.md \u00b7 ideas/*/NEW_IDEAS_BLUESKY.md',
  },
  {
    id: 'reality',
    title: 'Implementation Reality',
    icon: '\u2696\uFE0F',
    stat: '73 ideas scored',
    blurb: 'Every idea graded against Richmond\u2019s actual tech stack.',
    act: 3,
    x: 2310,
    y: MID_Y,
    accent: ACT_COLORS[3],
    details: [
      {
        heading: 'Five survivability dimensions',
        items: [
          'Ownership clarity \u00b7 data readiness',
          'Tech stack fit \u00b7 integration surface',
          'Maintenance burden',
        ],
      },
      {
        heading: 'The result',
        body: '38 demos + 21 NEW + 14 Blue Ocean = 73 ideas, each scored 1\u20135 on five dimensions against a verified reference of Richmond\u2019s real systems and AI policy. 16 ideas (22%) reached Tier S \u2014 launchable with public data and commodity hosting.',
      },
      {
        heading: 'Tier S examples',
        items: [
          'Contract Expiry Dashboard (24/25)',
          'Richmond Spend Mirror (23/25)',
          'HUD Rent-Cap Auto-Validator (22/25)',
          'Core Eligibility Pack Builder (22/25)',
        ],
      },
    ],
    source: 'ideas/IMPLEMENTATION_REALITY_SYNTHESIS.md \u00b7 ideas/RICHMOND_TECH_STACK_2026.md',
  },
  {
    id: 'roundtables',
    title: 'Community Roundtables',
    icon: '\u{1F5E3}\uFE0F',
    stat: '31 SHIP \u00b7 17 conditional \u00b7 20 KILL',
    blurb: '72 ideas debated. Verdicts, not vibes.',
    act: 3,
    x: 2630,
    y: MID_Y,
    accent: ACT_COLORS[3],
    details: [
      {
        heading: 'The verdicts',
        body: '72 ideas were evaluated in roundtable sessions and scored for Mayor\u2019s Choice, Pillar Award, and Moonshot potential. 31 got SHIP, 17 got SHIP WITH CONDITIONS, 1 HOLD, 20 KILL.',
      },
      {
        heading: 'Top of the board',
        items: [
          'Richmond Spend Mirror \u2014 SHIP (101)',
          'RVA People Data \u2014 SHIP (99)',
          'Renter-Aware Notifications \u2014 SHIP (98)',
          'Contract Expiry Dashboard \u2014 conditional (99)',
        ],
      },
      {
        heading: 'Killing ideas is the feature',
        body: 'Twenty ideas were killed on the record, with reasons. That is what makes the 31 SHIP verdicts credible.',
      },
    ],
    source: 'roundtables/SUMMARY.md',
  },
  {
    id: 'outreach',
    title: 'Back to the Experts',
    icon: '\u2709\uFE0F',
    stat: '33 outreach drafts \u00b7 7 SME packages',
    blurb: 'The evidence returns to the people who framed the problems.',
    act: 3,
    x: 2950,
    y: MID_Y,
    accent: ACT_COLORS[3],
    details: [
      {
        heading: 'Research-grounded outreach',
        body: '33 outreach email drafts across the seven pillars, each leading with confirmed findings and asking only the questions research could not answer \u2014 backed by detailed question pages.',
      },
      {
        heading: 'Output review packages',
        body: 'Each pillar has a full SME pre-read: outputs inventory, what\u2019s worth preserving, continuation paths, and a verified funding landscape \u2014 plus a cross-pillar executive summary with a 30/60/90-day plan.',
      },
      {
        heading: 'The loop closes',
        body: 'The experts who wrote the problem statements now receive prototypes, evidence, and specific asks. Their answers become the next cycle\u2019s source of truth.',
      },
    ],
    source: 'outreach/ \u00b7 output-reviews/ \u00b7 POST_HACKATHON_CONTACTS.md',
  },
];

const pillarFlows: FlowDef[] = PILLARS.flatMap((p) => [
  {
    id: `map-pillar-${p.id}`,
    source: 'map',
    target: `pillar-${p.id}`,
    tokens: ['\u{1F4D8}'],
    duration: 5,
  },
  {
    id: `pillar-${p.id}-breakouts`,
    source: `pillar-${p.id}`,
    target: 'breakouts',
    tokens: ['\u{1F9E0}'],
    duration: 5,
  },
]);

export const FLOWS: FlowDef[] = [
  ...pillarFlows,
  { id: 'breakouts-problems', source: 'breakouts', target: 'problems', tokens: ['\u{1F4CB}', '\u{1F4CB}'], duration: 4 },
  { id: 'problems-research', source: 'problems', target: 'research', tokens: ['\u{1F50D}', '\u{1F4CB}'], duration: 4 },
  { id: 'problems-weekend', source: 'problems', target: 'weekend', tokens: ['\u{1F4CB}', '\u{1F4CB}'], duration: 5 },
  { id: 'research-weekend', source: 'research', target: 'weekend', tokens: ['\u{1F4DA}', '\u{1F916}', '\u{1F4DA}'], duration: 4 },
  { id: 'weekend-lifecycle', source: 'weekend', target: 'lifecycle', tokens: ['\u{1F680}', '\u{1F680}', '\u{1F680}'], duration: 4 },
  { id: 'problems-discovery', source: 'problems', target: 'discovery', tokens: ['\u{1F4CB}', '\u{1F4A1}'], duration: 5 },
  { id: 'lifecycle-reality', source: 'lifecycle', target: 'reality', tokens: ['\u{1F527}', '\u{1F680}'], duration: 4 },
  { id: 'discovery-reality', source: 'discovery', target: 'reality', tokens: ['\u{1F4A1}', '\u{1F4A1}'], duration: 4 },
  { id: 'reality-roundtables', source: 'reality', target: 'roundtables', tokens: ['\u2696\uFE0F', '\u{1F4A1}', '\u{1F680}'], duration: 4 },
  { id: 'roundtables-outreach', source: 'roundtables', target: 'outreach', tokens: ['\u2705', '\u26D4', '\u2705'], duration: 4 },
  { id: 'outreach-breakouts', source: 'outreach', target: 'breakouts', tokens: ['\u2709\uFE0F', '\u2709\uFE0F', '\u2709\uFE0F'], duration: 12, loop: true },
];

const allPillarNodeIds = PILLARS.map((p) => `pillar-${p.id}`);
const mapPillarEdges = PILLARS.map((p) => `map-pillar-${p.id}`);
const pillarBreakoutEdges = PILLARS.map((p) => `pillar-${p.id}-breakouts`);

export const CHAPTERS: Chapter[] = [
  {
    id: 'intro',
    kicker: 'RVA Hacks 2026 \u00b7 Richmond, Virginia',
    title: '48 hours was the easy part',
    body: 'The demo tables get the applause. But the weekend was one link in a much longer chain \u2014 experts framing problems, a research engine running before the first line of code, and a review machine that refuses to throw work away. This is that chain, end to end.',
    focusNodes: [],
    focusEdges: [],
  },
  {
    id: 'plan',
    kicker: 'Act I \u00b7 Before the weekend',
    title: 'It started with a plan, not a prompt',
    body: 'The hackathon borrowed its structure from the Mayor\u2019s Action Plan \u2014 Richmond\u2019s actual strategic agenda \u2014 organized into seven civic pillars. Every project built that weekend would land on something the city had already committed to.',
    focusNodes: ['map', ...allPillarNodeIds],
    focusEdges: mapPillarEdges,
  },
  {
    id: 'experts',
    kicker: 'Act I \u00b7 Before the weekend',
    title: 'Experts wrote the questions',
    body: 'For each pillar, the people who own the problems \u2014 city department staff, nonprofit leaders, organizers \u2014 met in breakout sessions. Their transcripts were preserved and became the source of truth every later review would be judged against.',
    focusNodes: [...allPillarNodeIds, 'breakouts'],
    focusEdges: pillarBreakoutEdges,
  },
  {
    id: 'problems',
    kicker: 'Act I \u00b7 Before the weekend',
    title: 'Fourteen problems, precisely framed',
    body: 'Two problem statements per pillar. Not themes \u2014 briefs. Each names a real user, a real friction, and a real system: \u201cso requests get routed correctly the first time,\u201d \u201cwith less manual PDF hunting.\u201d Click the node to read all fourteen.',
    focusNodes: ['breakouts', 'problems'],
    focusEdges: ['breakouts-problems'],
  },
  {
    id: 'research',
    kicker: 'Act I \u00b7 Before the weekend',
    title: 'A research engine ran before the first line of code',
    body: 'Each pillar got a dedicated research repository: 51\u201370 deep research reports, data inventories, prior art, build guides \u2014 and Hackbot, an AI assistant that knows the pillar inside and out. Months of groundwork, compressed into a clone-able starting point.',
    focusNodes: ['problems', 'research'],
    focusEdges: ['problems-research'],
  },
  {
    id: 'handoff',
    kicker: 'The handoff',
    title: 'Hackers never faced a blank page',
    body: 'At kickoff, teams received the expert-written problem statements and the full research corpus together. The creative work of the weekend started where most hackathons end: with the problem already understood.',
    focusNodes: ['problems', 'research', 'weekend'],
    focusEdges: ['problems-weekend', 'research-weekend'],
  },
  {
    id: 'weekend',
    kicker: 'Act II \u00b7 March 27\u201329, 2026 \u00b7 VCU Snead Hall',
    title: 'Then, and only then: 48 hours',
    body: '38 demos shipped across seven pillars \u2014 judged on six categories, weighted three ways for Mayor\u2019s Choice, Moonshot, and the Pillar Awards. This is the part everyone saw. It is also the smallest box on this map.',
    focusNodes: ['weekend'],
    focusEdges: ['problems-weekend', 'research-weekend'],
  },
  {
    id: 'lifecycle',
    kicker: 'Act III \u00b7 After the weekend',
    title: 'Nothing was thrown away',
    body: 'Most hackathon demos die on Sunday night. Here, every demo was forced through a 10-stage innovation lifecycle \u2014 problem fit, evidence, data reality, pilot readiness \u2014 with hard fail flags and a decision gate: Adopt, Repair, Reframe, Archive, or Spin out.',
    focusNodes: ['weekend', 'lifecycle'],
    focusEdges: ['weekend-lifecycle'],
  },
  {
    id: 'discovery',
    kicker: 'Act III \u00b7 After the weekend',
    title: 'A second pipeline started from the problems',
    body: 'Independently of what teams built, a discovery pipeline went back to the 14 problem statements and asked what the highest-leverage solutions would be: jobs-to-be-done, pain-point research, mandatory prior-art scans. It produced 35 new ideas the weekend never touched.',
    focusNodes: ['problems', 'discovery'],
    focusEdges: ['problems-discovery'],
  },
  {
    id: 'reality',
    kicker: 'Act III \u00b7 After the weekend',
    title: 'The reality check',
    body: 'All 73 ideas \u2014 38 demos, 21 researched ideas, 14 Blue Ocean ideas \u2014 were scored on five survivability dimensions against Richmond\u2019s verified tech stack and AI policy. 16 reached Tier S: launchable with public data and commodity hosting.',
    focusNodes: ['lifecycle', 'discovery', 'reality'],
    focusEdges: ['lifecycle-reality', 'discovery-reality'],
  },
  {
    id: 'verdicts',
    kicker: 'Act III \u00b7 After the weekend',
    title: 'Verdicts, not vibes',
    body: 'Roundtables debated 72 ideas and ruled on the record: 31 SHIP, 17 SHIP WITH CONDITIONS, 20 KILL. Killing ideas publicly, with reasons, is what makes the surviving ones credible.',
    focusNodes: ['reality', 'roundtables'],
    focusEdges: ['reality-roundtables', 'roundtables-outreach'],
  },
  {
    id: 'loop',
    kicker: 'Act III \u00b7 Closing the loop',
    title: 'The evidence returns to the experts',
    body: '33 research-grounded outreach drafts and seven SME review packages carry prototypes, findings, and specific asks back to the very people who wrote the problem statements. Their answers seed the next cycle. The loop \u2014 not the weekend \u2014 is the machine.',
    focusNodes: ['roundtables', 'outreach', 'breakouts'],
    focusEdges: ['roundtables-outreach', 'outreach-breakouts'],
  },
  {
    id: 'finale',
    kicker: 'The whole machine',
    title: 'This is what it takes to point a weekend at a city',
    body: 'One plan. Seven pillars. Fourteen expert-written problems. Hundreds of research reports. 38 demos in 48 hours. 73 ideas reviewed, scored, and judged. 31 verdicts to ship. And a loop that hands it all back to the experts who started it. Explore any node to see the real artifacts.',
    focusNodes: STAGES.map((s) => s.id),
    focusEdges: FLOWS.map((f) => f.id),
  },
];
