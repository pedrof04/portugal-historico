import { useEffect, useMemo } from 'react';
import { CircleMarker, GeoJSON, MapContainer, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { formatPeriods } from '../data/territories.js';
import useGeoJson from '../data/useGeoJson.js';

export const VIEWS = {
  continente: { label: 'Continente', bounds: [[36.8, -9.7], [42.3, -6]] },
  ilhas: { label: 'Com as ilhas', bounds: [[32, -31.5], [42.5, -6]] },
  imperio: { label: 'Mundo', bounds: [[-36, -62], [46, 132]] },
};

const COLORS = { mantido: '#1b7a3d', novo: '#1d5fbf', perdido: '#c0392b' };
const MAINLAND_STYLE = { color: '#0b5a2a', weight: 2, fillColor: '#3fa564', fillOpacity: 0.4 };
const PREVIOUS_STYLE = { color: '#c0392b', weight: 2, dashArray: '5 5', fill: false };

const territoryStyle = (status) => ({
  color: COLORS[status],
  weight: 1.5,
  fillColor: COLORS[status],
  fillOpacity: status === 'perdido' ? 0.2 : 0.4,
  dashArray: status === 'perdido' ? '4 4' : undefined,
});

function FitView({ view, year }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(VIEWS[view].bounds, { animate: false });
  }, [map, view, year]);
  return null;
}

function TerritoryPopup({ territory }) {
  return (
    <Popup>
      <strong>{territory.name}</strong>
      <br />
      {formatPeriods(territory.periods)}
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
  const mainland = useGeoJson(`continente/${snapshot.continente}.geojson`);
  const changed = previous && previous.continente !== snapshot.continente;
  const before = useGeoJson(changed ? `continente/${previous.continente}.geojson` : null);
  const overseas = useGeoJson('ultramar.geojson');

  const shapes = useMemo(
    () => new Map(overseas.data?.features.map((f) => [f.properties.id, f])),
    [overseas.data],
  );
  const failed = mainland.error || overseas.error;

  return (
    <>
      {failed && (
        <div className="error" role="alert">
          Não foi possível carregar as fronteiras de {snapshot.year}.
        </div>
      )}
      <MapContainer className="map" bounds={VIEWS[view].bounds} zoomSnap={0.5} minZoom={1}>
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

        {snapshot.lugar && (
          <CircleMarker
            key={`lugar-${snapshot.year}`}
            pane="markerPane"
            center={snapshot.lugar.at}
            radius={7}
            pathOptions={{ color: '#fff', weight: 2, fillColor: '#d18a00', fillOpacity: 1 }}
          >
            <Tooltip permanent direction="right" offset={[8, 0]}>
              {snapshot.lugar.name}
            </Tooltip>
            <Popup>
              <strong>{snapshot.lugar.name}</strong>
              <br />
              {snapshot.label} ({snapshot.year})
            </Popup>
          </CircleMarker>
        )}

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
                pathOptions={{ ...territoryStyle(t.status), color: '#fff', fillOpacity: 1, dashArray: undefined }}
              >
                <Tooltip>{t.name}</Tooltip>
                <TerritoryPopup territory={t} />
              </CircleMarker>
            ),
        )}
      </MapContainer>
    </>
  );
}
