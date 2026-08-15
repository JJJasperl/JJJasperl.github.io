import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  function toggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle('dark', nextIsDark);
    localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
    setIsDark(nextIsDark);
  }

  return (
    <button type="button" onClick={toggleTheme} className="rounded-full border border-ink/15 px-2.5 py-1 font-display text-[11px] uppercase tracking-wide transition-colors hover:border-accent hover:bg-accent hover:text-night dark:border-cloud/20" aria-label="Toggle colour theme">
      {isDark ? 'Light' : 'Dark'}
    </button>
  );
}
