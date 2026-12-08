import styles from './TodoItem.module.css';
import { useState } from 'react';
import { useEditModeContext } from '../../context/EditModeContext.js';
import TodoEdit from '../TodoEdit/TodoEdit.jsx';
import Todo from '../Todo/Todo.jsx';

export default function TodoItem({ item, onDelete, onChecked, onEditText }) {
  const [editMode, setEditMode] = useState(false);
  const { editing, checkEditing } = useEditModeContext();

  const handleEditMode = () => {
    setEditMode((mode) => !mode);
    checkEditing();
  };

  return (
    <li className={styles.item}>
      {!editMode && (
        <Todo
          item={item}
          onDelete={onDelete}
          onChecked={onChecked}
          onEditMode={handleEditMode}
          editing={editing}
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
