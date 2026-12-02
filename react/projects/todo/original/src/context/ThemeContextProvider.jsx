import { useState } from 'react';
import { ThemeContext } from './ThemeContext.js';
import {
  getValueFromStorage,
  setValueOnStorage,
} from '../util/localStorage.js';

export function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState(initialiseTheme);

  const handleTheme = () =>
    setTheme((theme) => {
      if (theme === 'dark') {
        setValueOnStorage('theme', 'light');
        return 'light';
      } else {
        setValueOnStorage('theme', 'dark');
        return 'dark';
      }
    });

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
