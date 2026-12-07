import styles from './TodoItem.module.css';
import { useState } from 'react';
import TodoEdit from '../TodoEdit/TodoEdit.jsx';
import Todo from '../Todo/Todo.jsx';

export default function TodoItem({ item, onDelete, onChecked, onEditText }) {
  const [editMode, setEditMode] = useState(false);
  const handleEditMode = () => {
    setEditMode((mode) => !mode);
  };

  return (
    <li className={styles.item}>
      {!editMode && (
        <Todo
          item={item}
          onDelete={onDelete}
          onChecked={onChecked}
          onEditMode={handleEditMode}
        />
      )}
      {editMode && (
        <TodoEdit
          item={item}
          onEditMode={handleEditMode}
          onEditText={onEditText}
        />
      )}
    </li>
  );
}
