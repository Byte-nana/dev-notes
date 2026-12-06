import { useEffect, useState } from 'react';
import styles from './App.module.css';
import { FILTERS, ItemState } from './constants/todo';
import { setValueOnStorage, getValueFromStorage } from './util/localStorage.js';
import TodoHeader from './components/TodoHeader/TodoHeader.jsx';
import { ThemeContextProvider } from './context/ThemeContextProvider.jsx';
import TodoMain from './components/TodoMain/TodoMain.jsx';

function App() {
  const [filter, setFilter] = useState(initialiseFilter);

  const handleFilter = (state) => {
    return setFilter(state);
  };

  useEffect(() => {
    setValueOnStorage('filters', filter);
  }, [filter]);

  return (
    <section className={styles.container}>
      <ThemeContextProvider>
        <TodoHeader filter={filter} onFilter={handleFilter} />
        <TodoMain filter={filter} />
      </ThemeContextProvider>
    </section>
  );
}
export default App;

function initialiseFilter() {
  const storedFilter = getValueFromStorage('filters');

  if (!FILTERS.includes(storedFilter)) {
    setValueOnStorage('filters', ItemState.all);
    return ItemState.all;
  } else {
    return storedFilter;
  }
}
