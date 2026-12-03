import { useReducer, useState } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import { FILTERS, ItemState } from './constants/todo';
import TodoHeader from './components/TodoHeader';
import {
  addItemsOnStorage,
  deleteItemOnStorage,
  getValueFromStorage,
  setValueOnStorage,
  updateItemStateOnStorage,
} from './util/localStorage';
import todoReducer from './reducer/todo-reducer';

function App() {
  const [items, dispatch] = useReducer(todoReducer, undefined, initialiseItems);
  const [filter, setFilter] = useState(initialiseFilter);

  console.log(items);

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.state === filter);

  const handleFilter = (state) => {
    setValueOnStorage('filters', state);
    return setFilter(state);
  };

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
      <TodoHeader onFilter={handleFilter} />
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

export default App;

function initialiseItems() {
  const storedItems = getValueFromStorage('items');

  if (!storedItems) {
    setValueOnStorage('items', []);
    return [];
  } else {
    return storedItems;
  }
}

function initialiseFilter() {
  const storedFilter = getValueFromStorage('filters');

  if (!FILTERS.includes(storedFilter)) {
    setValueOnStorage('filters', ItemState.all);
    return ItemState.all;
  } else {
    setValueOnStorage('filters', storedFilter);
    return storedFilter;
  }
}
