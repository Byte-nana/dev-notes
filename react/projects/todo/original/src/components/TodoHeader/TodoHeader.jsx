import styles from './TodoHeader.module.css';
import { BsFillMoonStarsFill, BsSunFill } from 'react-icons/bs';
import Button from '../../ui/Button.jsx';
import { FILTERS } from '../../constants/todo.js';
import { useThemeContext } from '../../context/ThemeContext.js';

export default function TodoHeader({ onFilter }) {
  const { theme, handleTheme } = useThemeContext();

  return (
    <header className={styles.header}>
      {
        <Button onClick={handleTheme}>
          {theme === 'dark' ? <BsSunFill /> : <BsFillMoonStarsFill />}
        </Button>
      }
      <div className={styles.filters}>
        {FILTERS.map((state, index) => (
          <Button key={index} onClick={() => onFilter(state)}>
            {state}
          </Button>
        ))}
      </div>
    </header>
  );
}
