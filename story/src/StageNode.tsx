import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import type { StageDef } from './data';

export type StageNodeData = {
  stage: StageDef;
  dimmed: boolean;
  focused: boolean;
};

export type StageNodeType = Node<StageNodeData, 'stage'>;

export function StageNode({ data }: NodeProps<StageNodeType>) {
  const { stage, dimmed, focused } = data;
  const cls = [
    'stage-node',
    stage.small ? 'stage-node-small' : '',
    dimmed ? 'stage-node-dimmed' : '',
    focused ? 'stage-node-focused' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} style={{ ['--accent' as string]: stage.accent }}>
      <Handle type="target" position={Position.Left} id="in" />
      <Handle type="source" position={Position.Right} id="out" />
      {/* extra handles for the vertical branches and the feedback loop */}
      <Handle type="source" position={Position.Bottom} id="out-bottom" />
      <Handle type="target" position={Position.Top} id="in-top" />
      <Handle type="target" position={Position.Bottom} id="in-bottom" />

      <div className="stage-node-head">
        <span className="stage-node-icon">{stage.icon}</span>
        <span className="stage-node-title">{stage.title}</span>
      </div>
      {stage.stat && <div className="stage-node-stat">{stage.stat}</div>}
      {stage.blurb && !stage.small && <div className="stage-node-blurb">{stage.blurb}</div>}
    </div>
  );
}
