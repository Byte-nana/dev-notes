import { LuMoonStar, LuSunMedium } from 'react-icons/lu';
import Button from '../ui/Button';
import { FILTERS } from '../constants/todo.js';

export default function TodoHeader({ onFilter }) {
  return (
    <header>
      <LuMoonStar />
      <LuSunMedium />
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
