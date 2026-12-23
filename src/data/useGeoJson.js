import { useEffect, useState } from 'react';

const cache = new Map();

/** Carrega (e guarda em cache) um ficheiro de public/data. */
function loadGeoJson(path) {
  if (!cache.has(path)) {
    const request = fetch(`${import.meta.env.BASE_URL}data/${path}`).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    });
    request.catch(() => cache.delete(path)); // permite tentar de novo
    cache.set(path, request);
  }
  return cache.get(path);
}

/**
 * Devolve `{ path, data, error }`. O `path` acompanha os dados porque <GeoJSON>
 * só lê `data` ao montar: usar `path` como `key` garante que dados e chave
 * mudam ao mesmo tempo. Os dados anteriores ficam visíveis enquanto carrega.
 */
export default function useGeoJson(path) {
  const [state, setState] = useState({});

  useEffect(() => {
    let active = true;
    if (!path) {
      setState({});
      return undefined;
    }
    loadGeoJson(path).then(
      (data) => active && setState({ path, data }),
      (error) => {
        console.error(`Erro ao carregar ${path}:`, error);
        if (active) setState({ error });
      },
    );
    return () => {
      active = false;
    };
  }, [path]);

  return state;
}
