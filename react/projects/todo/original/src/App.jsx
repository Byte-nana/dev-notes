import styles from './App.module.css';
import { useEffect, useState } from 'react';
import { FILTERS, ItemState } from './constants/todo.js';
import { setValueOnStorage, getValueFromStorage } from './util/localStorage.js';
import TodoHeader from './components/TodoHeader/TodoHeader.jsx';
import TodoMain from './components/TodoMain/TodoMain.jsx';
import ThemeContextProvider from './context/ThemeContextProvider.jsx';

function App() {
  const [filter, setFilter] = useState(initialiseFilter);

  const handleFilter = (state) => setFilter(state);

  useEffect(() => {
    setValueOnStorage('filters', filter);
  }, [filter]);

  return (
    <ThemeContextProvider>
      <section className={styles.container}>
        <TodoHeader filter={filter} onFilter={handleFilter} />
        <TodoMain filter={filter} />
      </section>
    </ThemeContextProvider>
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
