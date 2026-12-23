import { useEffect, useMemo, useState } from 'react';
import { SNAPSHOTS } from '../data/snapshots.js';
import { territoriesAt } from '../data/territories.js';
import HistoryMap, { VIEWS } from './HistoryMap.jsx';
import Timeline from './Timeline.jsx';

const PLAY_INTERVAL_MS = 4000;
const GROUPS = [
  ['novo', 'Novos'],
  ['perdido', 'Perdidos'],
  ['mantido', 'Mantidos'],
];

export default function MapView() {
  const [index, setIndex] = useState(0);
  const [view, setView] = useState(SNAPSHOTS[0].vista);
  const [playing, setPlaying] = useState(false);

  const snapshot = SNAPSHOTS[index];
  const previous = SNAPSHOTS[index - 1];
  const territories = useMemo(
    () => territoriesAt(snapshot.year, previous?.year),
    [snapshot, previous],
  );

  const goTo = (next) => {
    setIndex(next);
    setView(SNAPSHOTS[next].vista);
  };

  useEffect(() => {
    if (!playing) return undefined;
    if (index === SNAPSHOTS.length - 1) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => goTo(index + 1), PLAY_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [playing, index]);

  const togglePlay = () => {
    if (!playing && index === SNAPSHOTS.length - 1) goTo(0);
    setPlaying(!playing);
  };

  return (
    <main>
      <header className="moment" aria-live={playing ? 'off' : 'polite'}>
        <h2 className="year-display">
          {snapshot.year} — {snapshot.label}
        </h2>
        <p className="moment-text">{snapshot.text}</p>
      </header>

      <Timeline
        snapshots={SNAPSHOTS}
        index={index}
        onChange={(next) => {
          setPlaying(false);
          goTo(next);
        }}
        playing={playing}
        onTogglePlay={togglePlay}
      />

      <div className="views" role="group" aria-label="Enquadramento do mapa">
        {Object.entries(VIEWS).map(([id, { label }]) => (
          <button type="button" key={id} aria-pressed={view === id} onClick={() => setView(id)}>
            {label}
          </button>
        ))}
      </div>

      <HistoryMap snapshot={snapshot} previous={previous} territories={territories} view={view} />

      <ul className="legend">
        <li><span className="swatch mantido" /> Território português</li>
        <li><span className="swatch novo" /> Novo no ultramar</li>
        <li><span className="swatch perdido" /> Perdido no ultramar</li>
        <li><span className="swatch antes" /> Fronteira continental anterior</li>
      </ul>

      {territories.length > 0 && (
        <section className="territories">
          <h3>Fora do continente em {snapshot.year}</h3>
          <dl>
            {GROUPS.map(([status, title]) => {
              const names = territories.filter((t) => t.status === status).map((t) => t.name);
              return (
                names.length > 0 && (
                  <div key={status}>
                    <dt className={status}>{title}</dt>
                    <dd>{names.join(', ')}</dd>
                  </div>
                )
              );
            })}
          </dl>
        </section>
      )}

      <p className="note">
        {snapshot.year < 1297
          ? 'Fronteira aproximada, reconstruída a partir dos concelhos atuais. Na Idade Média os limites eram zonas instáveis, não linhas.'
          : 'Fronteira continental baseada nos limites oficiais atuais. No ultramar, os limites são aproximados e os pontos assinalam cidades, fortalezas e feitorias.'}
      </p>
    </main>
  );
}
