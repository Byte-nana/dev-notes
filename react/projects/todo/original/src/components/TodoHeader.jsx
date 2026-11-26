import { LuMoonStar, LuSunMedium } from 'react-icons/lu';
import Button from '../ui/Button';
import { FILTERS } from '../constants/todo.js';
import { useThemeContext } from '../context/ThemeContext.js';

export default function TodoHeader({ onFilter }) {
  const { theme, handleTheme } = useThemeContext();

  return (
    <header>
      {
        <Button onClick={handleTheme}>
          {theme === 'dark' ? <LuSunMedium /> : <LuMoonStar />}
        </Button>
      }
      <div>
        {FILTERS.map((state, index) => (
          <Button key={index} onClick={() => onFilter(state)}>
            {state}
          </Button>
        ))}
      </div>
    </header>
  );
}
