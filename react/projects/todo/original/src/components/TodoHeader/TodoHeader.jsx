import styles from './TodoHeader.module.css';
import { BsFillMoonStarsFill, BsSunFill } from 'react-icons/bs';
import { FILTERS } from '../../constants/todo.js';
import { useThemeContext } from '../../context/ThemeContext.js';
import Button from '../../ui/Button.jsx';

export default function TodoHeader({ filter, onFilter }) {
  const { theme, handleTheme } = useThemeContext();

  return (
    <header className={styles.header}>
      {
        <Button onClick={handleTheme} className={styles.themeBtn}>
          {theme === 'dark' ? <BsSunFill /> : <BsFillMoonStarsFill />}
        </Button>
      }
      <ul className={styles.filters}>
        {FILTERS.map((state) => (
          <li key={state}>
            <Button
              className={`${styles.filterBtn} ${filter === state ? styles.selected : ''}`}
              onClick={() => onFilter(state)}
            >
              {state}
            </Button>
          </li>
        ))}
      </ul>
    </header>
  );
}
