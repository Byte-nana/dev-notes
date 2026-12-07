import styles from './TodoItem.module.css';
import { useState } from 'react';
import TodoEdit from '../TodoEdit/TodoEdit.jsx';
import Todo from '../Todo/Todo.jsx';

export default function TodoItem({ item, onDelete, onChecked }) {
  const [editMode, setEditMode] = useState(false);
  const handleEdit = () => setEditMode((mode) => !mode);

  return (
    <li className={styles.item}>
      {!editMode && (
        <Todo
          item={item}
          onDelete={onDelete}
          onChecked={onChecked}
          onEdit={handleEdit}
        />
      )}
      {editMode && <TodoEdit />}
    </li>
  );
}
