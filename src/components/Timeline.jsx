import { useEffect, useRef } from 'react';
import { useLanguage } from '../i18n.js';

export default function Timeline({ snapshots, index, onChange, playing, onTogglePlay }) {
  const { t } = useLanguage();
  const { year, label } = snapshots[index];
  const yearsRef = useRef(null);

  // Em ecrãs estreitos a lista de anos desliza: manter o ano ativo visível.
  useEffect(() => {
    const list = yearsRef.current;
    const active = list.children[index];
    list.scrollTo({ left: active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2 });
  }, [index]);

  return (
    <nav className="timeline" aria-label={t.timeline}>
      <div className="timeline-controls">
        <button type="button" className="icon-button" onClick={() => onChange(index - 1)} disabled={index === 0} aria-label={t.previous}>
          ‹
        </button>
        <button type="button" className="play primary" onClick={onTogglePlay}>
          {playing ? t.pause : t.play}
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={() => onChange(index + 1)}
          disabled={index === snapshots.length - 1}
          aria-label={t.next}
        >
          ›
        </button>
        <input
          type="range"
          min={0}
          max={snapshots.length - 1}
          step={1}
          value={index}
          aria-label={t.year}
          aria-valuetext={`${year} — ${label}`}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </div>
      <div className="years" ref={yearsRef}>
        {snapshots.map((s, i) => (
          <button
            type="button"
            key={s.year}
            title={s.label}
            aria-current={i === index ? 'step' : undefined}
            onClick={() => onChange(i)}
          >
            {s.year}
          </button>
        ))}
      </div>
    </nav>
  );
}
