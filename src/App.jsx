import { useEffect, useState } from 'react';
import MapView from './components/MapView.jsx';
import { initialLanguage, LanguageContext, LANGUAGES, saveLanguage, STRINGS } from './i18n.js';
import useTheme from './theme.js';

const ICONS = {
  // lua: mudar para escuro; sol: mudar para claro
  light: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  dark: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
};

export default function App() {
  const [lang, setLang] = useState(initialLanguage);
  const [theme, toggleTheme] = useTheme();
  const t = STRINGS[lang];
  const themeLabel = theme === 'dark' ? t.useLight : t.useDark;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
  }, [lang, t]);

  const choose = (id) => {
    setLang(id);
    saveLanguage(id);
  };

  return (
    <LanguageContext.Provider value={lang}>
      <div className="app-container">
        <header className="topbar">
          <h1>{t.title}</h1>
          <div className="segmented" role="group" aria-label={t.language}>
            {Object.entries(LANGUAGES).map(([id, name]) => (
              <button
                type="button"
                key={id}
                lang={id}
                aria-label={name}
                title={name}
                aria-pressed={lang === id}
                onClick={() => choose(id)}
              >
                {id.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="icon-button" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              {ICONS[theme]}
            </svg>
          </button>
        </header>
        <MapView />
        <footer className="credit" lang="en">
          Made by <a href="https://pedroferreira.fun" target="_blank" rel="noopener">Pedro Ferreira</a>
        </footer>
      </div>
    </LanguageContext.Provider>
  );
}
