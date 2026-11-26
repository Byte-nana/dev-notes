import { useState } from 'react';
import { ThemeContext } from './ThemeContext.js';

export function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const handleTheme = () =>
    setTheme((theme) => (theme === 'dark' ? 'light' : 'dark'));

  return <ThemeContext value={{ theme, handleTheme }}>{children}</ThemeContext>;
}
