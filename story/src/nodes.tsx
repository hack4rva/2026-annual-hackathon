import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import { SOURCE_META, VERDICT_COLORS } from './data';
import type { NodeSpec } from './graph';

export type SpecNodeData = {
  spec: NodeSpec;
  dimmed: boolean;
  focused: boolean;
  revealed: boolean;
};

type SpecNode = Node<SpecNodeData>;
type Props = NodeProps<SpecNode>;

function Ports() {
  return (
    <>
      <Handle type="target" position={Position.Left} id="in" />
      <Handle type="source" position={Position.Right} id="out" />
      <Handle type="source" position={Position.Bottom} id="out-bottom" />
      <Handle type="target" position={Position.Bottom} id="in-bottom" />
    </>
  );
}

const stateClass = (d: SpecNodeData) =>
  `${d.dimmed ? 'is-dimmed' : ''} ${d.focused ? 'is-focused' : ''}`;

export function StageNode({ data }: Props) {
  const { spec } = data;
  return (
    <div
      className={`v2-stage ${stateClass(data)}`}
      style={{ width: spec.w, minHeight: spec.h, ['--accent' as string]: spec.accent }}
    >
      <Ports />
      <div className="v2-stage-head">
        <span className="v2-stage-icon">{spec.icon}</span>
        <span className="v2-stage-title">{spec.title}</span>
      </div>
      {spec.stat && <div className="v2-stage-stat">{spec.stat}</div>}
      {spec.blurb && <div className="v2-stage-blurb">{spec.blurb}</div>}
    </div>
  );
}

export function ProblemNode({ data }: Props) {
  const { spec } = data;
  return (
    <div
      className={`v2-problem ${stateClass(data)}`}
      style={{ width: spec.w, height: spec.h, ['--accent' as string]: spec.accent }}
    >
      <Ports />
      <span className="v2-problem-icon">{spec.icon}</span>
      <span className="v2-problem-title">{spec.title}</span>
    </div>
  );
}

export function IdeaNode({ data }: Props) {
  const { spec, revealed } = data;
  const idea = spec.idea!;
  const src = SOURCE_META[idea.source];
  const verdictColor = idea.verdict ? VERDICT_COLORS[idea.verdict] : '#475569';
  return (
    <div
      className={`v2-idea ${stateClass(data)} ${revealed ? 'is-revealed' : ''}`}
      style={{
        width: spec.w,
        height: spec.h,
        ['--accent' as string]: spec.accent,
        ['--verdict' as string]: verdictColor,
      }}
    >
      <Ports />
      <div className="v2-idea-row">
        <span className="v2-idea-source" style={{ color: src.color }} title={src.label}>
          {src.glyph}
        </span>
        <span className="v2-idea-name">{idea.name}</span>
      </div>
      <div className="v2-idea-meta">
        {revealed ? (
          <>
            {idea.reality !== null ? (
              <span className="v2-chip">{`${idea.reality}/25 \u00b7 ${idea.tier}`}</span>
            ) : (
              <span className="v2-chip v2-chip-muted">not scoreable</span>
            )}
            {idea.verdict && (
              <span className="v2-chip v2-chip-verdict" style={{ color: verdictColor, borderColor: verdictColor }}>
                {idea.verdict === 'SHIP WITH CONDITIONS' ? 'CONDITIONS' : idea.verdict}
              </span>
            )}
          </>
        ) : (
          <span className="v2-chip v2-chip-muted">{src.label}</span>
        )}
      </div>
    </div>
  );
}

export function GateNode({ data }: Props) {
  const { spec } = data;
  return (
    <div
      className={`v2-gate ${stateClass(data)}`}
      style={{ width: spec.w, height: spec.h, ['--accent' as string]: spec.accent }}
    >
      <Ports />
      <div className="v2-gate-label">
        <span className="v2-gate-icon">{spec.icon}</span>
        <span>{spec.title}</span>
      </div>
    </div>
  );
}

export function BinNode({ data }: Props) {
  const { spec } = data;
  return (
    <div
      className={`v2-bin ${stateClass(data)}`}
      style={{ width: spec.w, height: spec.h, ['--accent' as string]: spec.accent }}
    >
      <Ports />
      <div className="v2-bin-title">{spec.title}</div>
      <div className="v2-bin-stat">{spec.stat}</div>
    </div>
  );
}

export function HubNode({ data }: Props) {
  const { spec } = data;
  return (
    <div
      className={`v2-hub ${stateClass(data)}`}
      style={{ width: spec.w, minHeight: spec.h, ['--accent' as string]: spec.accent }}
    >
      <Ports />
      <div className="v2-stage-head">
        <span className="v2-stage-icon">{spec.icon}</span>
        <span className="v2-stage-title">{spec.title}</span>
      </div>
      {spec.stat && <div className="v2-stage-stat">{spec.stat}</div>}
    </div>
  );
}

export function LaneBgNode({ data }: Props) {
  const { spec } = data;
  return (
    <div
      className="v2-lanebg"
      style={{ width: spec.w, height: spec.h, ['--accent' as string]: spec.accent }}
    />
  );
}

export function ColLabelNode({ data }: Props) {
  const { spec } = data;
  return (
    <div className={`v2-collabel ${stateClass(data)}`} style={{ width: spec.w }}>
      {spec.title}
    </div>
  );
}
