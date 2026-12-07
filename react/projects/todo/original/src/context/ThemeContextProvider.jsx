import { useEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext.js';
import {
  getValueFromStorage,
  setValueOnStorage,
} from '../util/localStorage.js';

export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState(initialiseTheme);

  const handleTheme = () =>
    setTheme((theme) => {
      if (theme === 'dark') {
        return 'light';
      } else {
        return 'dark';
      }
    });

  useEffect(() => {
    setValueOnStorage('theme', theme);
    toggleThemeClass(theme);
  }, [theme]);

  return <ThemeContext value={{ theme, handleTheme }}>{children}</ThemeContext>;
}

function initialiseTheme() {
  const storedTheme = getValueFromStorage('theme');

  if (
    storedTheme === 'dark' ||
    (!('theme' in localStorage) &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    setValueOnStorage('theme', 'dark');
    return 'dark';
  } else {
    setValueOnStorage('theme', 'light');
    return 'light';
  }
}

function toggleThemeClass(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }
}
