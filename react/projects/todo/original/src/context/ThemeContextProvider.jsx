import { useState } from 'react';
import { ThemeContext } from './ThemeContext.js';

export function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);

  const handleTheme = () =>
    setTheme((theme) => {
      if (theme === 'dark') {
        localStorage.theme = 'light';
        return 'light';
      } else {
        localStorage.theme = 'dark';
        return 'dark';
      }
    });

  return <ThemeContext value={{ theme, handleTheme }}>{children}</ThemeContext>;
}

const initialTheme = initialiseTheme();

function initialiseTheme() {
  if (
    localStorage.theme === 'dark' ||
    (!('theme' in localStorage) &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    localStorage.theme = 'dark';
    return 'dark';
  } else {
    localStorage.theme = 'light';
    return 'light';
  }
}
