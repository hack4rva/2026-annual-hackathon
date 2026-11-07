import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
  type NodeTypes,
  type EdgeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { STATS } from './data';
import { EDGES, NODES, nodeSpecById, type NodeSpec, type Panel } from './graph';
import { CHAPTERS } from './chapters';
import {
  BinNode,
  ColLabelNode,
  GateNode,
  HubNode,
  IdeaNode,
  LaneBgNode,
  ProblemNode,
  StageNode,
} from './nodes';
import { TokenEdge } from './TokenEdge';
import { StoryPanel } from './StoryPanel';
import { DetailPanel } from './DetailPanel';
import { FilterBar, type Filters, emptyFilters, ideaMatchesFilters } from './FilterBar';

const CHAPTER_MS = 14000;

const nodeTypes: NodeTypes = {
  stage: StageNode,
  problem: ProblemNode,
  idea: IdeaNode,
  gate: GateNode,
  bin: BinNode,
  hub: HubNode,
  laneBg: LaneBgNode,
  colLabel: ColLabelNode,
};
const edgeTypes: EdgeTypes = { token: TokenEdge };

const matchesFocus = (tags: string[], focus: string[], ids: string[] | undefined, id: string) => {
  if (ids?.includes(id)) return true;
  return focus.some((expr) => expr.split('+').every((t) => tags.includes(t)));
};

function Diagram() {
  const [mode, setMode] = useState<'story' | 'explore'>('story');
  const [chapterIndex, setChapterIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<Panel | null>(null);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [exploreOverlay, setExploreOverlay] = useState<'none' | 'bundles' | 'walls'>('none');
  const { fitView } = useReactFlow();

  const chapter = CHAPTERS[chapterIndex];
  const storyMode = mode === 'story';
  const overlay = storyMode ? (chapter.overlay ?? 'none') : exploreOverlay;
  const revealed = !storyMode || Boolean(chapter.reveal);
  const filtering = !storyMode && (filters.source.size > 0 || filters.verdict.size > 0 || filters.tier.size > 0);

  // Which spec is visible/dimmed/focused given mode, chapter, overlay, filters
  const nodeState = useCallback(
    (spec: NodeSpec) => {
      if (spec.overlay && spec.overlay !== overlay) return { hidden: true, dimmed: false, focused: false };
      if (storyMode) {
        const hasFocus = chapter.nodeFocus.length > 0 || (chapter.nodeIds?.length ?? 0) > 0;
        const inFocus = hasFocus && matchesFocus(spec.tags, chapter.nodeFocus, chapter.nodeIds, spec.id);
        return { hidden: false, dimmed: hasFocus && !inFocus, focused: inFocus };
      }
      if (filtering && spec.kind === 'idea') {
        const ok = ideaMatchesFilters(spec.idea!, filters);
        return { hidden: false, dimmed: !ok, focused: ok };
      }
      return { hidden: false, dimmed: false, focused: false };
    },
    [storyMode, chapter, overlay, filtering, filters],
  );

  const nodes: Node[] = useMemo(
    () =>
      NODES.filter((spec) => !(spec.overlay && spec.overlay !== overlay)).map((spec) => {
        const st = nodeState(spec);
        return {
          id: spec.id,
          type: spec.kind,
          position: { x: spec.x, y: spec.y },
          draggable: false,
          selectable: spec.kind !== 'laneBg' && spec.kind !== 'colLabel',
          focusable: false,
          zIndex: spec.kind === 'laneBg' ? -20 : spec.kind === 'gate' ? -10 : spec.kind === 'hub' ? 30 : 0,
          data: { spec, dimmed: st.dimmed, focused: st.focused, revealed },
        };
      }),
    [nodeState, overlay, revealed],
  );

  const edges: Edge[] = useMemo(
    () =>
      EDGES.filter((e) => !(e.overlay && e.overlay !== overlay)).map((e) => {
        let active: boolean;
        let dimmed: boolean;
        if (storyMode) {
          const hasFocus = chapter.edgeFocus.length > 0 || (chapter.edgeIds?.length ?? 0) > 0;
          active = hasFocus && matchesFocus(e.tags, chapter.edgeFocus, chapter.edgeIds, e.id);
          dimmed = hasFocus && !active;
        } else if (filtering) {
          const src = nodeSpecById.get(e.source);
          const tgt = nodeSpecById.get(e.target);
          const srcOk = src?.kind !== 'idea' || ideaMatchesFilters(src.idea!, filters);
          const tgtOk = tgt?.kind !== 'idea' || ideaMatchesFilters(tgt.idea!, filters);
          const touchesIdea = src?.kind === 'idea' || tgt?.kind === 'idea';
          active = touchesIdea && srcOk && tgtOk;
          dimmed = !active;
        } else {
          // explore, no filter: everything gently alive
          active = e.overlay ? e.overlay === overlay : true;
          dimmed = false;
        }
        return {
          id: e.id,
          source: e.source,
          target: e.target,
          sourceHandle: e.sourceHandle ?? 'out',
          targetHandle: e.targetHandle ?? 'in',
          type: 'token',
          data: {
            mode: e.mode,
            tokens: e.tokens,
            duration: e.duration,
            accent: e.accent,
            active,
            dimmed,
            dashed: e.dashed,
            loop: e.loop,
          },
        };
      }),
    [storyMode, chapter, overlay, filtering, filters],
  );

  // Camera follows the story.
  useEffect(() => {
    if (!storyMode) return;
    const focusIds = NODES.filter(
      (spec) =>
        !(spec.overlay && spec.overlay !== (chapter.overlay ?? 'none')) &&
        spec.kind !== 'laneBg' &&
        matchesFocus(spec.tags, chapter.nodeFocus, chapter.nodeIds, spec.id),
    ).map((s) => ({ id: s.id }));
    const target = focusIds.length > 0 && !chapter.zoomOut ? { nodes: focusIds } : {};
    const t = setTimeout(() => {
      fitView({ ...target, duration: 1100, padding: focusIds.length > 0 && !chapter.zoomOut ? 0.25 : 0.06, maxZoom: 1.1 });
    }, 60);
    return () => clearTimeout(t);
  }, [storyMode, chapter, fitView]);

  // Auto-advance while playing.
  useEffect(() => {
    if (!playing || !storyMode) return;
    if (chapterIndex >= CHAPTERS.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setChapterIndex((i) => i + 1), CHAPTER_MS);
    return () => clearTimeout(t);
  }, [playing, storyMode, chapterIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!storyMode) return;
      if (e.key === 'ArrowRight') setChapterIndex((i) => Math.min(CHAPTERS.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setChapterIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [storyMode]);

  const onTogglePlay = useCallback(() => {
    if (chapterIndex >= CHAPTERS.length - 1) {
      setChapterIndex(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  }, [chapterIndex]);

  const enterExplore = useCallback(() => {
    setMode('explore');
    setPlaying(false);
    fitView({ duration: 900, padding: 0.04 });
  }, [fitView]);

  const enterStory = useCallback(() => {
    setMode('story');
    setSelected(null);
    setExploreOverlay('none');
    setFilters(emptyFilters);
  }, []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>48 Hours Was the Easy Part</h1>
          <p>
            {`7 tracks \u00b7 14 expert briefs \u00b7 ${STATS.demos} demos \u00b7 ${STATS.total} ideas \u00b7 ${STATS.ship} SHIP \u00b7 ${STATS.kill} KILL \u2014 RVA Hacks 2026, end to end`}
          </p>
        </div>
        <div className="mode-toggle">
          <button className={`btn ${storyMode ? 'btn-primary' : ''}`} onClick={enterStory}>
            Story
          </button>
          <button className={`btn ${!storyMode ? 'btn-primary' : ''}`} onClick={enterExplore}>
            Explore
          </button>
        </div>
      </header>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={(_, node) => {
          const spec = nodeSpecById.get(node.id);
          if (spec?.panel) setSelected(spec.panel);
        }}
        onPaneClick={() => setSelected(null)}
        fitView
        fitViewOptions={{ padding: 0.06 }}
        minZoom={0.08}
        maxZoom={2}
        nodesConnectable={false}
        elementsSelectable
      >
        <Background variant={BackgroundVariant.Dots} gap={32} size={1.5} color="#1a2438" />
      </ReactFlow>

      {!storyMode && (
        <FilterBar
          filters={filters}
          onChange={setFilters}
          overlay={exploreOverlay}
          onOverlay={setExploreOverlay}
        />
      )}

      {storyMode && (
        <StoryPanel
          chapterIndex={chapterIndex}
          playing={playing}
          onSeek={(i) => {
            setChapterIndex(i);
            setPlaying(false);
          }}
          onTogglePlay={onTogglePlay}
          onExit={enterExplore}
        />
      )}

      {selected && <DetailPanel panel={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <Diagram />
    </ReactFlowProvider>
  );
}
