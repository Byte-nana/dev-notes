import styles from './TodoMain.module.css';
import { useEffect, useReducer, useRef, useState } from 'react';
import { ItemState } from '../../constants/todo.js';
import {
  getValueFromStorage,
  setValueOnStorage,
} from '../../util/localStorage.js';
import EditModeContextProvider from '../../context/EditModeContextProvider.jsx';
import todoReducer from '../../reducer/todo-reducer.js';
import TodoForm from '../TodoForm/TodoForm.jsx';
import TodoItem from '../TodoItem/TodoItem.jsx';

export default function TodoMain({ filter }) {
  const listRef = useRef(null);

  const [items, dispatch] = useReducer(todoReducer, undefined, initialiseItems);
  const [scrollTrigger, setScrollTrigger] = useState(0);

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.state === filter);

  useEffect(() => {
    setValueOnStorage('items', items);
  }, [items]);

  useEffect(() => {
    const list = listRef.current;

    if (scrollTrigger <= 0 || !list) return;

    list.scrollTop = list.scrollHeight;
  }, [scrollTrigger]);

  const handleAdd = (newItem) => {
    dispatch({ type: 'added', newItem });

    if (filter !== ItemState.completed) {
      setScrollTrigger((prev) => prev + 1);
    }
  };

  const handleDelete = (deleteItem) => {
    dispatch({ type: 'deleted', deleteItem });
  };

  const handleChecked = (checkItem) => {
    dispatch({ type: 'updated', checkItem });
  };

  const handleEditText = (editItem) => {
    dispatch({ type: 'edited', editItem });
  };

  return (
    <main className={styles.main}>
      <EditModeContextProvider>
        <ul className={styles.items} ref={listRef}>
          {filteredItems.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              onDelete={handleDelete}
              onChecked={handleChecked}
              onEditText={handleEditText}
            />
          ))}
        </ul>
      </EditModeContextProvider>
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
