import { useEffect, useState } from 'react';

const THEMES = [['dark', '☾ Dark'], ['light', '☀ Light'], ['system', '◐ System'], ['8bit', '▦ 8-bit']];
const saved = () => {
  try { return localStorage.getItem('theme') || 'dark'; } catch { return 'dark'; }
};

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(saved);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const apply = () => {
      const system = media.matches ? 'light' : 'dark';
      document.documentElement.dataset.theme = theme === 'system' ? system : theme;
      window.dispatchEvent(new Event('resize')); // lets the background redraw its resolution
    };
    apply();
    try { localStorage.setItem('theme', theme); } catch { /* storage blocked */ }
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);

  return (
    <div role="group" aria-label="Theme" className="fixed bottom-3 right-3 z-50 flex gap-1 rounded-lg border border-slate-700 bg-slate-900/95 p-1 font-mono text-xs">
      {THEMES.map(([id, label]) => (
        <button key={id} type="button" aria-pressed={theme === id} onClick={() => setTheme(id)}
          className={`whitespace-nowrap rounded px-2 py-1.5 ${theme === id ? 'bg-cyan-500/25 text-cyan-200' : 'text-slate-400 hover:text-white'}`}>
          {label}
        </button>
      ))}
    </div>
  );
}
