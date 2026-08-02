import { VERDICT_COLORS, type Idea } from './data';

export type Filters = {
  source: Set<string>; // 'Demo' | 'NEW' | 'BLUESKY'
  verdict: Set<string>; // 'SHIP' | 'SHIP WITH CONDITIONS' | 'KILL' | 'OTHER'
  tier: Set<string>; // 'S' | 'A' | 'B' | 'C'
};

export const emptyFilters: Filters = { source: new Set(), verdict: new Set(), tier: new Set() };

export function ideaMatchesFilters(idea: Idea, f: Filters): boolean {
  if (f.source.size && !f.source.has(idea.source)) return false;
  if (f.verdict.size) {
    const v = idea.verdict === 'SHIP' || idea.verdict === 'SHIP WITH CONDITIONS' || idea.verdict === 'KILL' ? idea.verdict : 'OTHER';
    if (!f.verdict.has(v)) return false;
  }
  if (f.tier.size && !(idea.tier && f.tier.has(idea.tier))) return false;
  return true;
}

const toggle = (set: Set<string>, value: string) => {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
};

type Props = {
  filters: Filters;
  onChange: (f: Filters) => void;
  overlay: 'none' | 'bundles' | 'walls';
  onOverlay: (o: 'none' | 'bundles' | 'walls') => void;
};

export function FilterBar({ filters, onChange, overlay, onOverlay }: Props) {
  const chip = (group: keyof Filters, value: string, label: string, color?: string) => (
    <button
      key={value}
      className={`chip ${filters[group].has(value) ? 'chip-on' : ''}`}
      style={color ? { ['--chip' as string]: color } : undefined}
      onClick={() => onChange({ ...filters, [group]: toggle(filters[group], value) })}
    >
      {label}
    </button>
  );

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Source</span>
        {chip('source', 'Demo', 'Demos', '#e2e8f0')}
        {chip('source', 'NEW', 'Researched', '#7dd3fc')}
        {chip('source', 'BLUESKY', 'Blue Ocean', '#c4b5fd')}
      </div>
      <div className="filter-group">
        <span className="filter-label">Verdict</span>
        {chip('verdict', 'SHIP', 'Ship', VERDICT_COLORS.SHIP)}
        {chip('verdict', 'SHIP WITH CONDITIONS', 'Conditional', VERDICT_COLORS['SHIP WITH CONDITIONS'])}
        {chip('verdict', 'KILL', 'Kill', VERDICT_COLORS.KILL)}
      </div>
      <div className="filter-group">
        <span className="filter-label">Tier</span>
        {chip('tier', 'S', 'S', '#4ade80')}
        {chip('tier', 'A', 'A', '#a3e635')}
        {chip('tier', 'B', 'B', '#facc15')}
        {chip('tier', 'C', 'C', '#f87171')}
      </div>
      <div className="filter-group">
        <span className="filter-label">Reveal</span>
        {(['none', 'bundles', 'walls'] as const).map((o) => (
          <button
            key={o}
            className={`chip ${overlay === o ? 'chip-on' : ''}`}
            style={{ ['--chip' as string]: o === 'walls' ? '#f87171' : o === 'bundles' ? '#e879f9' : '#94a3b8' }}
            onClick={() => onOverlay(o)}
          >
            {o === 'none' ? 'Tracks' : o === 'bundles' ? 'Hidden bundles' : 'The five walls'}
          </button>
        ))}
      </div>
    </div>
  );
}
