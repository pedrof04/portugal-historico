import { useEffect, useMemo, useState } from 'react';
import { SNAPSHOTS } from '../data/snapshots.js';
import { territoriesAt } from '../data/territories.js';
import { localizeSnapshot, localizeTerritory, useLanguage } from '../i18n.js';
import HistoryMap from './HistoryMap.jsx';
import Timeline from './Timeline.jsx';

const PLAY_INTERVAL_MS = 4000;
const VIEWS = ['continente', 'ilhas', 'imperio'];
const GROUPS = ['novo', 'perdido', 'mantido'];
const LEGEND = ['mantido', 'novo', 'perdido', 'antes'];

export default function MapView() {
  const { lang, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [view, setView] = useState(SNAPSHOTS[0].vista);
  const [playing, setPlaying] = useState(false);

  const snapshots = useMemo(() => SNAPSHOTS.map((s) => localizeSnapshot(s, lang)), [lang]);
  const snapshot = snapshots[index];
  const previous = snapshots[index - 1];
  // Vistas próprias de um momento só aparecem nesse momento.
  const views = VIEWS.includes(snapshot.vista) ? VIEWS : [snapshot.vista, ...VIEWS];
  const territories = useMemo(
    () => territoriesAt(snapshot.year, previous?.year).map((item) => localizeTerritory(item, lang)),
    [snapshot.year, previous?.year, lang],
  );

  const hasEvent = snapshot.lugares?.some((l) => l.status === 'evento');
  const legend = hasEvent ? [...LEGEND, 'evento'] : LEGEND;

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
    <main className="layout">
      <header className="moment" aria-live={playing ? 'off' : 'polite'}>
        <p className="year">{snapshot.year}</p>
        <h2>{snapshot.label}</h2>
        <p className="moment-text">{snapshot.text}</p>
      </header>

      <div className="map-area">
        <div className="segmented views" role="group" aria-label={t.framing}>
          {views.map((id) => (
            <button type="button" key={id} aria-pressed={view === id} onClick={() => setView(id)}>
              {t.views[id]}
            </button>
          ))}
        </div>
        <HistoryMap snapshot={snapshot} previous={previous} territories={territories} view={view} />
      </div>

      <Timeline
        snapshots={snapshots}
        index={index}
        onChange={(next) => {
          setPlaying(false);
          goTo(next);
        }}
        playing={playing}
        onTogglePlay={togglePlay}
      />

      <div className="details" tabIndex={0} role="region" aria-label={t.details}>
        <ul className="legend">
          {legend.map((id) => (
            <li key={id}>
              <span className={`swatch ${id}`} /> {t.legend[id]}
            </li>
          ))}
        </ul>

        {territories.length > 0 && (
          <section className="territories">
            <h3>{t.outside(snapshot.year)}</h3>
            <dl>
              {GROUPS.map((status) => {
                const names = territories.filter((item) => item.status === status).map((item) => item.name);
                return (
                  names.length > 0 && (
                    <div key={status}>
                      <dt className={status}>
                        {t.groups[status]} ({names.length})
                      </dt>
                      <dd>{names.join(', ')}</dd>
                    </div>
                  )
                );
              })}
            </dl>
          </section>
        )}

        <p className="note">{snapshot.year < 1297 ? t.medievalNote : t.modernNote}</p>
      </div>
    </main>
  );
}
