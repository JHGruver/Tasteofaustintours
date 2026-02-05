'use client';

import { useTheme } from '@/context/ThemeContext';
import { themes, ThemeName } from '@/types/theme';
import styles from './ThemeSwitcher.module.scss';

interface ThemeSwitcherProps {
  variant?: 'dropdown' | 'buttons' | 'pills';
}

export function ThemeSwitcher({ variant = 'pills' }: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();

  if (variant === 'dropdown') {
    return (
      <div className={styles.dropdown}>
        <label htmlFor="theme-select" className={styles.label}>
          Theme:
        </label>
        <select
          id="theme-select"
          value={theme}
          onChange={(e) => setTheme(e.target.value as ThemeName)}
          className={styles.select}
        >
          {themes.map((t) => (
            <option key={t.name} value={t.name}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (variant === 'buttons') {
    return (
      <div className={styles.buttons}>
        {themes.map((t) => (
          <button
            key={t.name}
            onClick={() => setTheme(t.name)}
            className={`${styles.button} ${theme === t.name ? styles.active : ''}`}
            title={t.description}
          >
            {t.label}
          </button>
        ))}
      </div>
    );
  }

  // Pills variant (default)
  return (
    <div className={styles.pills}>
      <span className={styles.pillsLabel}>Theme:</span>
      <div className={styles.pillsContainer}>
        {themes.map((t) => (
          <button
            key={t.name}
            onClick={() => setTheme(t.name)}
            className={`${styles.pill} ${theme === t.name ? styles.active : ''}`}
            title={t.description}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
