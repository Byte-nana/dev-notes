import { useReducer } from 'react';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';
import {
  addItemsOnStorage,
  deleteItemOnStorage,
  getValueFromStorage,
  setValueOnStorage,
  updateItemStateOnStorage,
} from '../util/localStorage.js';
import todoReducer from '../reducer/todo-reducer';

export default function AppTodo({ filter }) {
  const [items, dispatch] = useReducer(todoReducer, undefined, initialiseItems);
  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.state === filter);

  const handleAdd = (newItem) => {
    addItemsOnStorage(newItem);
    dispatch({ type: 'added', newItem });
  };

  const handleDelete = (deleteItem) => {
    deleteItemOnStorage(deleteItem);
    dispatch({ type: 'deleted', deleteItem });
  };

  const handleChecked = (checkItem) => {
    updateItemStateOnStorage(checkItem);
    dispatch({ type: 'updated', checkItem });
  };

  return (
    <>
      <ul>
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
    </>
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
