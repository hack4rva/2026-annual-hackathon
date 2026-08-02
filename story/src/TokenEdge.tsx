import { BaseEdge, getBezierPath, getSmoothStepPath, type Edge, type EdgeProps } from '@xyflow/react';

export type TokenEdgeData = {
  tokens: string[];
  duration: number;
  accent: string;
  active: boolean;
  dimmed: boolean;
  loop?: boolean;
};

export type TokenEdgeType = Edge<TokenEdgeData, 'token'>;

export function TokenEdge(props: EdgeProps<TokenEdgeType>) {
  const { id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data } = props;
  const { tokens = [], duration = 4, accent = '#94a3b8', active = false, dimmed = false, loop = false } = data ?? {};

  const [path] = loop
    ? getSmoothStepPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
        borderRadius: 24,
        offset: 340,
      })
    : getBezierPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition });

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        style={{
          stroke: active ? accent : '#3b4a63',
          strokeWidth: active ? 2 : 1.25,
          opacity: dimmed ? 0.15 : active ? 0.9 : 0.55,
          transition: 'stroke 0.5s, opacity 0.5s, stroke-width 0.5s',
          strokeDasharray: loop ? '6 6' : undefined,
        }}
      />
      {active &&
        tokens.map((token, i) => (
          <g key={`${id}-token-${i}`} className="edge-token">
            <circle r={12} fill="#0b1120" stroke={accent} strokeWidth={1.5} />
            <text textAnchor="middle" dy={4.5} fontSize={13}>
              {token}
            </text>
            {/* negative begin spreads tokens along the path immediately */}
            <animateMotion
              dur={`${duration}s`}
              begin={`${(-i * duration) / tokens.length}s`}
              repeatCount="indefinite"
              path={path}
            />
          </g>
        ))}
    </>
  );
}
