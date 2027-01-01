import { createContext, useContext } from 'react';
import { SNAPSHOTS_EN, TERRITORIES_EN } from './data/en.js';

export const LANGUAGES = { pt: 'Português', en: 'English' };

export const STRINGS = {
  pt: {
    title: 'Portugal ao Longo da História',
    language: 'Idioma',
    useDark: 'Mudar para o tema escuro',
    useLight: 'Mudar para o tema claro',
    timeline: 'Linha do tempo',
    previous: 'Momento anterior',
    next: 'Momento seguinte',
    play: 'Reproduzir',
    pause: 'Pausar',
    year: 'Ano',
    framing: 'Enquadramento do mapa',
    details: 'Legenda e territórios',
    views: { continente: 'Continente', ilhas: 'Com as ilhas', imperio: 'Mundo', raia: 'Fronteira de 1864' },
    legend: {
      mantido: 'Território português',
      novo: 'Ganho desde o momento anterior',
      perdido: 'Perdido desde o momento anterior',
      antes: 'Fronteira continental anterior',
      evento: 'Acontecimento',
    },
    groups: { novo: 'Novos', perdido: 'Perdidos', mantido: 'Mantidos' },
    outside: (year) => `Fora do continente em ${year}`,
    since: 'desde',
    loadError: (year) => `Não foi possível carregar as fronteiras de ${year}.`,
    medievalNote:
      'Fronteira aproximada, reconstruída a partir dos concelhos atuais. Na Idade Média os limites eram zonas instáveis, não linhas.',
    modernNote:
      'Fronteira continental baseada nos limites oficiais atuais. No ultramar, os limites são aproximados e os pontos assinalam cidades, fortalezas e feitorias.',
  },
  en: {
    title: 'Portugal Through Time',
    language: 'Language',
    useDark: 'Switch to dark theme',
    useLight: 'Switch to light theme',
    timeline: 'Timeline',
    previous: 'Previous moment',
    next: 'Next moment',
    play: 'Play',
    pause: 'Pause',
    year: 'Year',
    framing: 'Map view',
    details: 'Legend and territories',
    views: { continente: 'Mainland', ilhas: 'With the islands', imperio: 'World', raia: '1864 border' },
    legend: {
      mantido: 'Portuguese territory',
      novo: 'Gained since the previous moment',
      perdido: 'Lost since the previous moment',
      antes: 'Previous mainland border',
      evento: 'Event',
    },
    groups: { novo: 'New', perdido: 'Lost', mantido: 'Kept' },
    outside: (year) => `Outside the mainland in ${year}`,
    since: 'since',
    loadError: (year) => `Could not load the borders for ${year}.`,
    medievalNote:
      'Approximate border, rebuilt from present-day municipalities. Medieval frontiers were shifting zones, not lines.',
    modernNote:
      'Mainland border based on today’s official limits. Overseas limits are approximate, and points mark cities, forts and trading posts.',
  },
};

const STORAGE_KEY = 'idioma';

/** Idioma guardado, ou o do browser: português se for esse, inglês nos restantes casos. */
export function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved in LANGUAGES) return saved;
  } catch {
    // armazenamento bloqueado: usa o idioma do browser
  }
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // armazenamento bloqueado: a escolha dura só esta visita
  }
}

export const LanguageContext = createContext('pt');

export function useLanguage() {
  const lang = useContext(LanguageContext);
  return { lang, t: STRINGS[lang] };
}

export function localizeSnapshot(snapshot, lang) {
  if (lang === 'pt') return snapshot;
  const [label, text] = SNAPSHOTS_EN[snapshot.year];
  return {
    ...snapshot,
    label,
    text,
    areas: snapshot.areas?.map((a) => ({ ...a, name: a.nameEn, note: a.noteEn })),
    lugares: snapshot.lugares?.map((l) => ({ ...l, name: l.nameEn ?? l.name, note: l.noteEn })),
  };
}

export function localizeTerritory(territory, lang) {
  if (lang === 'pt') return territory;
  const [name, note] = TERRITORIES_EN[territory.id];
  return { ...territory, name, note };
}
