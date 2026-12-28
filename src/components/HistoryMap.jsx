import { useEffect, useMemo } from 'react';
import { CircleMarker, GeoJSON, MapContainer, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { formatPeriods } from '../data/territories.js';
import useGeoJson from '../data/useGeoJson.js';
import { useLanguage } from '../i18n.js';

const BOUNDS = {
  continente: [[36.8, -9.7], [42.3, -6]],
  ilhas: [[32, -31.5], [42.5, -6]],
  imperio: [[-36, -62], [46, 132]],
  raia: [[41.76, -7.92], [41.99, -7.25]],
};

const LABEL_OFFSET = { right: [8, 0], top: [0, -8], bottom: [0, 8] };

// As cores vêm das classes em index.css, para acompanharem o tema.
const MAINLAND_STYLE = { className: 'area continente', weight: 2, fillOpacity: 0.4 };
const PREVIOUS_STYLE = { className: 'fronteira-anterior', weight: 2, dashArray: '5 5', fill: false };

const territoryStyle = (status) => ({
  className: `area ${status}`,
  weight: 1.5,
  fillOpacity: status === 'perdido' ? 0.2 : 0.4,
  dashArray: status === 'perdido' ? '4 4' : undefined,
});

function FitView({ view, year }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(BOUNDS[view], { animate: false });
  }, [map, view, year]);
  return null;
}

function TerritoryPopup({ territory }) {
  const { t } = useLanguage();
  return (
    <Popup>
      <strong>{territory.name}</strong>
      <br />
      {formatPeriods(territory.periods, t.since)}
      {territory.note && (
        <>
          <br />
          {territory.note}
        </>
      )}
    </Popup>
  );
}

export default function HistoryMap({ snapshot, previous, territories, view }) {
  const { t: strings } = useLanguage();
  const mainland = useGeoJson(`continente/${snapshot.continente}.geojson`);
  const changed = previous && previous.continente !== snapshot.continente;
  const before = useGeoJson(changed ? `continente/${previous.continente}.geojson` : null);
  const overseas = useGeoJson('ultramar.geojson');
  const couto = useGeoJson(snapshot.areas ? 'couto-misto.geojson' : null);

  const shapes = useMemo(
    () => new Map(overseas.data?.features.map((f) => [f.properties.id, f])),
    [overseas.data],
  );
  const failed = mainland.error || overseas.error || couto.error;

  return (
    <div className="map-frame">
      {failed && (
        <div className="error" role="alert">
          {strings.loadError(snapshot.year)}
        </div>
      )}
      <MapContainer className="map" bounds={BOUNDS[view]} zoomSnap={0.5} minZoom={1}>
        <FitView view={view} year={snapshot.year} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | CAOP/DGT, IGN, Natural Earth'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {mainland.data && (
          <GeoJSON key={mainland.path} data={mainland.data} style={MAINLAND_STYLE}>
            <Popup>
              <strong>{snapshot.label}</strong> ({snapshot.year})
              <br />
              {snapshot.text}
            </Popup>
          </GeoJSON>
        )}
        {before.data && (
          <GeoJSON key={`antes-${before.path}`} data={before.data} style={PREVIOUS_STYLE} interactive={false} />
        )}

        {snapshot.areas?.map((area) => {
          const shape = couto.data?.features.find((f) => f.properties.id === area.id);
          return (
            shape && (
              <GeoJSON key={area.id} data={shape} style={{ className: `area ${area.status}`, weight: 1.5, fillOpacity: 0.4 }}>
                <Popup>
                  <strong>{area.name}</strong>
                  <br />
                  {area.note}
                </Popup>
              </GeoJSON>
            )
          );
        })}

        {snapshot.lugares?.map((lugar) => (
          <CircleMarker
            key={`${snapshot.year}-${lugar.name}`}
            pane="markerPane"
            center={lugar.at}
            radius={7}
            className={`ponto ${lugar.status}`}
            pathOptions={{ weight: 2, fillOpacity: 1 }}
          >
            <Tooltip permanent direction={lugar.etiqueta ?? 'right'} offset={LABEL_OFFSET[lugar.etiqueta ?? 'right']}>
              {lugar.name}
            </Tooltip>
            <Popup>
              <strong>{lugar.name}</strong>
              <br />
              {lugar.note ?? `${snapshot.label} (${snapshot.year})`}
            </Popup>
          </CircleMarker>
        ))}

        {territories.map((t) => {
          const shape = t.shape && shapes.get(t.shape);
          return (
            shape && (
              <GeoJSON key={`${t.id}-${t.status}`} data={shape} style={territoryStyle(t.status)}>
                <TerritoryPopup territory={t} />
              </GeoJSON>
            )
          );
        })}
        {territories.map(
          (t) =>
            t.at && (
              <CircleMarker
                key={`${t.id}-${t.status}`}
                center={t.at}
                radius={5}
                className={`ponto ${t.status}`}
                pathOptions={{ weight: 1.5, fillOpacity: 1 }}
              >
                <Tooltip>{t.name}</Tooltip>
                <TerritoryPopup territory={t} />
              </CircleMarker>
            ),
        )}
      </MapContainer>
    </div>
  );
}
