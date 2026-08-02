import { CHAPTERS } from './chapters';

type Props = {
  chapterIndex: number;
  playing: boolean;
  onSeek: (index: number) => void;
  onTogglePlay: () => void;
  onExit: () => void;
};

export function StoryPanel({ chapterIndex, playing, onSeek, onTogglePlay, onExit }: Props) {
  const chapter = CHAPTERS[chapterIndex];
  const last = CHAPTERS.length - 1;

  return (
    <div className="story-panel">
      <div className="story-kicker">{chapter.kicker}</div>
      <h2 className="story-title">{chapter.title}</h2>
      <p className="story-body">{chapter.body}</p>

      <div className="story-controls">
        <button className="btn" onClick={() => onSeek(Math.max(0, chapterIndex - 1))} disabled={chapterIndex === 0}>
          &#8592; Back
        </button>
        <button className="btn btn-primary" onClick={onTogglePlay}>
          {playing ? 'Pause' : chapterIndex === last ? 'Replay' : 'Play'}
        </button>
        <button className="btn" onClick={() => onSeek(Math.min(last, chapterIndex + 1))} disabled={chapterIndex === last}>
          Next &#8594;
        </button>
        <div className="story-dots">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              className={`story-dot ${i === chapterIndex ? 'story-dot-active' : ''}`}
              onClick={() => onSeek(i)}
              aria-label={c.title}
              title={c.title}
            />
          ))}
        </div>
        <button className="btn btn-ghost" onClick={onExit}>
          Explore freely
        </button>
      </div>
    </div>
  );
}
