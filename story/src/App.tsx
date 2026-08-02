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

import { ACT_COLORS, CHAPTERS, FLOWS, STAGES, type StageDef } from './data';
import { StageNode } from './StageNode';
import { TokenEdge } from './TokenEdge';
import { StoryPanel } from './StoryPanel';
import { DetailPanel } from './DetailPanel';

const CHAPTER_MS = 12000;

const nodeTypes: NodeTypes = { stage: StageNode };
const edgeTypes: EdgeTypes = { token: TokenEdge };

const ACT_LABELS: { id: string; label: string; x: number; y: number; act: 1 | 2 | 3 }[] = [
  { id: 'act-1', label: 'ACT I \u00b7 EXPERTS FRAME THE PROBLEMS', x: 340, y: -150, act: 1 },
  { id: 'act-2', label: 'ACT II \u00b7 THE WEEKEND', x: 1580, y: -150, act: 2 },
  { id: 'act-3', label: 'ACT III \u00b7 NOTHING IS THROWN AWAY', x: 2300, y: -150, act: 3 },
];

const stageById = new Map(STAGES.map((s) => [s.id, s]));

function Diagram() {
  const [mode, setMode] = useState<'story' | 'explore'>('story');
  const [chapterIndex, setChapterIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<StageDef | null>(null);
  const { fitView } = useReactFlow();

  const chapter = CHAPTERS[chapterIndex];
  const storyMode = mode === 'story';
  const focusNodes = useMemo(() => new Set(storyMode ? chapter.focusNodes : []), [storyMode, chapter]);
  const focusEdges = useMemo(() => new Set(storyMode ? chapter.focusEdges : []), [storyMode, chapter]);
  const hasFocus = focusNodes.size > 0;

  const nodes: Node[] = useMemo(() => {
    const stageNodes: Node[] = STAGES.map((stage) => ({
      id: stage.id,
      type: 'stage',
      position: { x: stage.x, y: stage.y },
      draggable: false,
      data: {
        stage,
        dimmed: storyMode && hasFocus && !focusNodes.has(stage.id),
        focused: storyMode && focusNodes.has(stage.id),
      },
    }));
    const labelNodes: Node[] = ACT_LABELS.map((l) => ({
      id: l.id,
      type: 'default',
      position: { x: l.x, y: l.y },
      draggable: false,
      selectable: false,
      className: 'act-label',
      style: { color: ACT_COLORS[l.act] },
      data: { label: l.label },
    }));
    return [...labelNodes, ...stageNodes];
  }, [storyMode, hasFocus, focusNodes]);

  const edges: Edge[] = useMemo(
    () =>
      FLOWS.map((flow) => {
        const active = storyMode ? focusEdges.has(flow.id) : true;
        const accent = stageById.get(flow.target)?.accent ?? '#94a3b8';
        return {
          id: flow.id,
          source: flow.source,
          target: flow.target,
          sourceHandle: flow.loop ? 'out-bottom' : 'out',
          targetHandle: flow.loop ? 'in-bottom' : 'in',
          type: 'token',
          data: {
            tokens: flow.tokens,
            duration: flow.duration ?? 4,
            accent,
            active,
            dimmed: storyMode && hasFocus && !focusEdges.has(flow.id),
            loop: flow.loop,
          },
        };
      }),
    [storyMode, hasFocus, focusEdges],
  );

  // Camera follows the story.
  useEffect(() => {
    if (!storyMode) return;
    const target = hasFocus ? { nodes: chapter.focusNodes.map((id) => ({ id })) } : {};
    const t = setTimeout(() => {
      fitView({ ...target, duration: 1000, padding: hasFocus ? 0.35 : 0.12, maxZoom: 1.05 });
    }, 60);
    return () => clearTimeout(t);
  }, [storyMode, chapter, hasFocus, fitView]);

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
    fitView({ duration: 800, padding: 0.1 });
  }, [fitView]);

  const enterStory = useCallback(() => {
    setMode('story');
    setSelected(null);
  }, []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>48 Hours Was the Easy Part</h1>
          <p>How RVA Hacks 2026 turned a weekend into a civic value chain</p>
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
          const stage = stageById.get(node.id);
          if (stage) setSelected(stage);
        }}
        onPaneClick={() => setSelected(null)}
        fitView
        minZoom={0.15}
        maxZoom={2}
        nodesConnectable={false}
        elementsSelectable
      >
        <Background variant={BackgroundVariant.Dots} gap={28} size={1.5} color="#1e293b" />
      </ReactFlow>

      {!storyMode && <div className="explore-hint">Click any node to open the real artifacts behind it.</div>}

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

      {selected && <DetailPanel stage={selected} onClose={() => setSelected(null)} />}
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
