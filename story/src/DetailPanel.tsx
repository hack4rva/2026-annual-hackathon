import type { Panel } from './graph';

type Props = {
  panel: Panel;
  onClose: () => void;
};

export function DetailPanel({ panel, onClose }: Props) {
  return (
    <aside className="detail-panel" style={{ ['--accent' as string]: panel.accent }}>
      <button className="detail-close" onClick={onClose} aria-label="Close">
        &#10005;
      </button>
      <div className="detail-head">
        <span className="detail-icon">{panel.icon}</span>
        <div>
          <h3 className="detail-title">{panel.title}</h3>
          {panel.stat && <div className="detail-stat">{panel.stat}</div>}
        </div>
      </div>

      {panel.sections.map((section) => (
        <section key={section.heading} className="detail-section">
          <h4>{section.heading}</h4>
          {section.body && <p>{section.body}</p>}
          {section.items && (
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {panel.source && (
        <div className="detail-source">
          Source in repo: <code>{panel.source}</code>
        </div>
      )}
    </aside>
  );
}
