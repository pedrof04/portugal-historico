import { useEffect, useState } from 'react';
import MapView from './components/MapView.jsx';
import { initialLanguage, LanguageContext, LANGUAGES, saveLanguage, STRINGS } from './i18n.js';

export default function App() {
  const [lang, setLang] = useState(initialLanguage);
  const t = STRINGS[lang];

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
        <div className="languages" role="group" aria-label={t.language}>
          {Object.entries(LANGUAGES).map(([id, name]) => (
            <button type="button" key={id} lang={id} aria-pressed={lang === id} onClick={() => choose(id)}>
              {name}
            </button>
          ))}
        </div>
        <h1>{t.title}</h1>
        <MapView />
      </div>
    </LanguageContext.Provider>
  );
}
