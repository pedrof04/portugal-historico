import { useEffect, useRef } from 'react';

export default function Timeline({ snapshots, index, onChange, playing, onTogglePlay }) {
  const { year, label } = snapshots[index];
  const yearsRef = useRef(null);

  // Em ecrãs estreitos a lista de anos desliza: manter o ano ativo visível.
  useEffect(() => {
    const list = yearsRef.current;
    const active = list.children[index];
    list.scrollTo({ left: active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2 });
  }, [index]);

  return (
    <nav className="timeline" aria-label="Linha do tempo">
      <div className="timeline-controls">
        <button type="button" onClick={() => onChange(index - 1)} disabled={index === 0} aria-label="Momento anterior">
          ◀
        </button>
        <button type="button" className="play" onClick={onTogglePlay}>
          {playing ? 'Pausar' : 'Reproduzir'}
        </button>
        <button
          type="button"
          onClick={() => onChange(index + 1)}
          disabled={index === snapshots.length - 1}
          aria-label="Momento seguinte"
        >
          ▶
        </button>
        <input
          type="range"
          min={0}
          max={snapshots.length - 1}
          step={1}
          value={index}
          aria-label="Ano"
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
