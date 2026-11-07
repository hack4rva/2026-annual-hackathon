import { STATS } from './data';

// A focus expression like 'idea+lane-city-hall' matches anything tagged with ALL its parts.
// Chapters focus the union of their expressions, plus any explicit ids.
export type Chapter = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  nodeFocus: string[]; // tag expressions
  nodeIds?: string[];
  edgeFocus: string[];
  edgeIds?: string[];
  overlay?: 'bundles' | 'walls';
  reveal?: boolean; // idea nodes show scores + verdicts from this chapter on
  zoomOut?: boolean;
};

export const CHAPTERS: Chapter[] = [
  {
    id: 'intro',
    kicker: 'RVA Hacks 2026 \u00b7 Richmond, Virginia',
    title: '48 hours was the easy part',
    body: `What you\u2019re looking at is the whole machine: seven color-coded tracks \u2014 one per civic pillar \u2014 carrying ${STATS.total} ideas from the Mayor\u2019s desk, through expert briefings and a research engine, into one frantic weekend, and out the other side through a review machine that refuses to throw work away.`,
    nodeFocus: [],
    edgeFocus: [],
    zoomOut: true,
  },
  {
    id: 'plan',
    kicker: 'Act I \u00b7 Before the weekend',
    title: 'One plan, seven tracks',
    body: 'The hackathon borrowed its structure from the Mayor\u2019s Action Plan \u2014 Richmond\u2019s actual strategic agenda. Each of its seven pillars became a full track through this machine, with its own color, its own experts, its own research corpus, and its own teams. Follow any color and you follow one civic priority end to end.',
    nodeFocus: ['pillar'],
    nodeIds: ['map'],
    edgeFocus: ['map'],
  },
  {
    id: 'experts',
    kicker: 'Act I \u00b7 Before the weekend',
    title: 'Experts wrote the questions \u2014 fourteen of them',
    body: 'Every track passes through the first gate: breakout sessions where the people who own the problems \u2014 city staff, nonprofit leaders, residents \u2014 distilled each pillar into two precise problem statements. Not themes; briefs. Each names a real user, a real friction, a real system. Click any card to see exactly which demos and ideas answered it.',
    nodeFocus: ['problem', 'pillar'],
    nodeIds: ['gate-experts'],
    edgeFocus: ['frame'],
  },
  {
    id: 'research',
    kicker: 'Act I \u00b7 Before the weekend',
    title: 'Seven research engines ran before the first line of code',
    body: 'Each track got its own GitHub repository: 51\u201370 deep research reports, data inventories, prior art, build guides \u2014 and Hackbot, an AI assistant that knows the pillar inside and out. Months of groundwork, one per track, compressed into a clone-able starting point.',
    nodeFocus: ['research', 'problem'],
    edgeFocus: ['corpus'],
  },
  {
    id: 'weekend',
    kicker: 'Act II \u00b7 March 27\u201329, 2026 \u00b7 VCU Snead Hall',
    title: `Then the gate opens: ${STATS.demos} demos in 48 hours`,
    body: 'Teams entered the weekend holding an expert-written brief and a research corpus \u2014 they never faced a blank page. Every card that now appears is a real demo, in its track\u2019s color, sorted by how implementable it later proved to be. The weekend is one gate on this map. It is not the map.',
    nodeFocus: ['demo', 'research'],
    nodeIds: ['gate-weekend'],
    edgeFocus: ['build'],
  },
  {
    id: 'deep-dive',
    kicker: 'Follow one track',
    title: 'The City Hall line, end to end',
    body: 'One track, in full: the Mayor\u2019s plan \u2192 two expert briefs (\u201croute service requests correctly the first time\u201d, \u201cless manual PDF hunting in procurement\u201d) \u2192 a 60-report research repo \u2192 nine weekend demos \u2192 six more ideas built later from the same research. Every other track on this map has the same anatomy.',
    nodeFocus: ['lane-city-hall'],
    edgeFocus: ['lane-city-hall'],
  },
  {
    id: 'discovery',
    kicker: 'Act III \u00b7 After the weekend',
    title: `The second pipeline: ${STATS.news + STATS.bluesky} ideas the weekend never saw`,
    body: 'Here is the machine\u2019s quietest subtlety: a parallel pipeline ignored the demos entirely and went back to the problem statements \u2014 jobs-to-be-done, pain-point research, mandatory prior-art scans \u2014 then generated new ideas directly from the research. They enter through the dashed edges: ideas with no team, no demo table, and (it turns out) better survival odds.',
    nodeFocus: ['gen', 'problem'],
    nodeIds: ['gate-discovery'],
    edgeFocus: ['discover'],
  },
  {
    id: 'review',
    kicker: 'Act III \u00b7 After the weekend',
    title: 'The review machine turns the lights on',
    body: `Every idea \u2014 demo or generated \u2014 now shows its score: a 10-stage lifecycle review with hard fail flags, then five survivability dimensions graded against Richmond\u2019s verified tech stack. ${STATS.tierS} of 73 reached Tier S: launchable with public data and commodity hosting. Watch the scores as you scroll \u2014 they are about to explain something uncomfortable.`,
    nodeFocus: ['idea'],
    nodeIds: ['gate-review'],
    edgeFocus: [],
    reveal: true,
  },
  {
    id: 'uncomfortable',
    kicker: 'The uncomfortable pattern',
    title: 'The ideas nobody demoed score higher',
    body: 'Compare the columns. Weekend demos average 14.6/25. Researched ideas average 18.0. Blue Ocean reframings average 20.1. Not because AI ideates better \u2014 because the generated ideas were designed after the tech-stack research existed, knowing which data is open and which is locked. Teams built for impression in 48 hours without that knowledge. The fix isn\u2019t better hackers; it\u2019s better pre-hackathon data briefings.',
    nodeFocus: ['idea'],
    edgeFocus: [],
    reveal: true,
  },
  {
    id: 'bundles',
    kicker: 'Hidden connections',
    title: 'Ideas that secretly want to be built together',
    body: 'The review found seven infrastructure bundles \u2014 ideas on different tracks that independently discovered the same data source or architecture. Five procurement ideas share one Socrata pipeline. Four ideas across three pillars converged on zero-server PDF tools. Four more all need \u201chow do I get there by bus?\u201d answered. Build the infrastructure once, serve them all.',
    nodeFocus: ['hub-bundle', 'bundled'],
    edgeFocus: ['bundle-edge'],
    overlay: 'bundles',
    reveal: true,
    zoomOut: true,
  },
  {
    id: 'walls',
    kicker: 'The five walls',
    title: 'Where good ideas go to be blocked',
    body: 'Five city systems form structural walls no engineering can bypass: the 311/AvePoint intake, OnBase contract PDFs, Tyler EnerGov permits, the B2GNow vendor directory, and DPW fleet GPS. Fourteen ideas hit them. The synthesis names a workaround for each wall \u2014 and the outreach emails ask the exact person who could open a door.',
    nodeFocus: ['hub-wall', 'walled'],
    edgeFocus: ['wall-edge'],
    overlay: 'walls',
    reveal: true,
    zoomOut: true,
  },
  {
    id: 'verdicts',
    kicker: 'Act III \u00b7 The braid',
    title: `Verdicts, not vibes: ${STATS.ship} SHIP \u00b7 ${STATS.cond} conditional \u00b7 ${STATS.kill} KILL`,
    body: 'Community roundtables debated 73 ideas and ruled on the record \u2014 every idea\u2019s thread braids into a verdict bin, colored by its fate. Two demo threads end abruptly before the braid: one duplicate, one corrupted video. The kill list is public, with reasons. That is what makes the 31 SHIP verdicts credible.',
    nodeFocus: ['bin', 'idea'],
    edgeFocus: ['judge'],
    reveal: true,
    zoomOut: true,
  },
  {
    id: 'disagreement',
    kicker: 'The subtlety judges argue about',
    title: 'When the two rubrics disagree',
    body: 'The machine\u2019s most honest moment: its own instruments conflict. HUD Rent-Cap Validator scores 22/25 on implementation reality \u2014 roundtable verdict: KILL. First Job SMS Kit posts a 96 Mayor\u2019s Choice score \u2014 KILL. Meanwhile Multi-Pillar AI survives with the worst reality score on the board (7/25). Feasibility and desirability are different questions, and this map refuses to pretend otherwise.',
    nodeFocus: [],
    nodeIds: [
      'idea-hud-rent-cap-validator',
      'idea-first-job-sms-kit',
      'idea-cross-agency-handoff-memo',
      'idea-snow-tier-compass',
      'idea-multi-pillar-ai',
      'bin-kill',
      'bin-ship',
    ],
    edgeFocus: [],
    edgeIds: [
      'judge-hud-rent-cap-validator',
      'judge-first-job-sms-kit',
      'judge-cross-agency-handoff-memo',
      'judge-snow-tier-compass',
      'judge-multi-pillar-ai',
    ],
    reveal: true,
  },
  {
    id: 'loop',
    kicker: 'Act III \u00b7 Closing the loop',
    title: 'The evidence returns to the experts',
    body: '20 research-grounded outreach drafts and seven SME review packages carry prototypes, verdicts, funding options, and specific asks back to the very people who wrote the problem statements \u2014 along the dashed return line at the bottom of the map. Their answers seed the next cycle\u2019s source of truth.',
    nodeFocus: ['bin'],
    nodeIds: ['outreach', 'gate-experts'],
    edgeFocus: ['report', 'loop'],
    reveal: true,
  },
  {
    id: 'finale',
    kicker: 'The whole machine',
    title: 'This is what it takes to point a weekend at a city',
    body: `One plan. Seven tracks. Fourteen expert briefs. Seven research engines. ${STATS.demos} demos in 48 hours, ${STATS.news + STATS.bluesky} more ideas from the research, five walls, seven hidden bundles, 73 public verdicts, and a loop that hands everything back to the experts who started it. Switch to Explore \u2014 every node opens its real artifacts.`,
    nodeFocus: [],
    edgeFocus: ['map', 'frame', 'corpus', 'build', 'discover', 'judge', 'report', 'loop'],
    reveal: true,
    zoomOut: true,
  },
];
