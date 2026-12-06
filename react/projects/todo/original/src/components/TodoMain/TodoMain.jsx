import { useEffect, useReducer } from 'react';
import styles from './TodoMain.module.css';
import TodoForm from '../TodoForm.jsx';
import TodoItem from '../TodoItem.jsx';
import {
  getValueFromStorage,
  setValueOnStorage,
} from '../../util/localStorage.js';
import todoReducer from '../../reducer/todo-reducer.js';

export default function TodoMain({ filter }) {
  const [items, dispatch] = useReducer(todoReducer, undefined, initialiseItems);
  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.state === filter);

  useEffect(() => {
    setValueOnStorage('items', items);
  }, [items]);

  const handleAdd = (newItem) => {
    dispatch({ type: 'added', newItem });
  };

  const handleDelete = (deleteItem) => {
    dispatch({ type: 'deleted', deleteItem });
  };

  const handleChecked = (checkItem) => {
    dispatch({ type: 'updated', checkItem });
  };

  return (
    <main className={styles.main}>
      <ul className={styles.items}>
        {filteredItems.map((item) => (
          <TodoItem
            key={item.id}
            item={item}
            onDelete={handleDelete}
            onChecked={handleChecked}
          />
        ))}
      </ul>
      <TodoForm onAdd={handleAdd} />
    </main>
  );
}

function initialiseItems() {
  const storedItems = getValueFromStorage('items');

  if (!storedItems) {
    setValueOnStorage('items', []);
    return [];
  } else {
    return storedItems;
  }
}
