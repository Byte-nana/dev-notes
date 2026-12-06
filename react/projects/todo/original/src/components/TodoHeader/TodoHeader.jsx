import styles from './TodoHeader.module.css';
import { BsFillMoonStarsFill, BsSunFill } from 'react-icons/bs';
import Button from '../../ui/Button.jsx';
import { FILTERS } from '../../constants/todo.js';
import { useThemeContext } from '../../context/ThemeContext.js';

export default function TodoHeader({ filter, onFilter }) {
  const { theme, handleTheme } = useThemeContext();

  return (
    <header className={styles.header}>
      {
        <Button onClick={handleTheme} className={styles.themeBtn}>
          {theme === 'dark' ? <BsSunFill /> : <BsFillMoonStarsFill />}
        </Button>
      }
      <div className={styles.filters}>
        {FILTERS.map((state) => (
          <Button
            key={state}
            onClick={() => onFilter(state)}
            className={`${styles.filterBtn} ${filter === state ? styles.selected : ''}`}
          >
            {state}
          </Button>
        ))}
      </div>
    </header>
  );
}
