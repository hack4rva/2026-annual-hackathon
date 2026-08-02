import type { StageDef } from './data';

type Props = {
  stage: StageDef;
  onClose: () => void;
};

export function DetailPanel({ stage, onClose }: Props) {
  return (
    <aside className="detail-panel" style={{ ['--accent' as string]: stage.accent }}>
      <button className="detail-close" onClick={onClose} aria-label="Close">
        &#10005;
      </button>
      <div className="detail-head">
        <span className="detail-icon">{stage.icon}</span>
        <div>
          <h3 className="detail-title">{stage.title}</h3>
          {stage.stat && <div className="detail-stat">{stage.stat}</div>}
        </div>
      </div>

      {stage.details.map((section) => (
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

      {stage.source && (
        <div className="detail-source">
          Source in repo: <code>{stage.source}</code>
        </div>
      )}
    </aside>
  );
}
