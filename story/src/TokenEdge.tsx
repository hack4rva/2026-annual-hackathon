import { BaseEdge, getBezierPath, getSmoothStepPath, type Edge, type EdgeProps } from '@xyflow/react';

export type TokenEdgeData = {
  mode: 'token' | 'dash';
  tokens?: string[];
  duration?: number;
  accent: string;
  active: boolean;
  dimmed: boolean;
  dashed?: boolean;
  loop?: boolean;
};

export type TokenEdgeType = Edge<TokenEdgeData, 'token'>;

export function TokenEdge(props: EdgeProps<TokenEdgeType>) {
  const { id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data } = props;
  const {
    mode = 'token',
    tokens = [],
    duration = 4,
    accent = '#94a3b8',
    active = false,
    dimmed = false,
    dashed = false,
    loop = false,
  } = data ?? {};

  const [path] = loop
    ? getSmoothStepPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
        borderRadius: 24,
        offset: 80,
      })
    : getBezierPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition });

  const showTokens = active && mode === 'token' && tokens.length > 0;

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        className={active && mode === 'dash' ? 'edge-flowing' : undefined}
        style={{
          stroke: accent,
          strokeWidth: active ? (mode === 'dash' ? 1.8 : 2) : 1,
          opacity: dimmed ? 0.05 : active ? (mode === 'dash' ? 0.8 : 0.9) : 0.28,
          transition: 'stroke 0.5s, opacity 0.5s, stroke-width 0.5s',
          strokeDasharray: mode === 'dash' && active ? '7 5' : dashed ? '6 6' : undefined,
        }}
      />
      {showTokens &&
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
