import { useEffect, useState } from 'react';

// A mesma chave é lida no <script> de index.html, que evita o clarão inicial.
const STORAGE_KEY = 'tema';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function savedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null; // armazenamento bloqueado
  }
}

/** Tema escolhido, ou o do sistema enquanto não houver escolha. */
export default function useTheme() {
  const [chosen, setChosen] = useState(savedTheme);
  const [system, setSystem] = useState(systemDark.matches ? 'dark' : 'light');
  const theme = chosen ?? system;

  useEffect(() => {
    const onChange = (e) => setSystem(e.matches ? 'dark' : 'light');
    systemDark.addEventListener('change', onChange);
    return () => systemDark.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setChosen(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // armazenamento bloqueado: a escolha dura só esta visita
    }
  };

  return [theme, toggleTheme];
}
