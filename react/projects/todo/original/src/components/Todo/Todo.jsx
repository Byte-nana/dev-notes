import styles from './Todo.module.css';
import { TbEditFilled, TbTrashFilled } from 'react-icons/tb';
import { ItemState } from '../../constants/todo.js';
import Button from '../../ui/Button.jsx';

export default function Todo({
  item,
  onDelete,
  onChecked,
  onEditMode,
  editing,
}) {
  return (
    <>
      <input
        className={styles.checkbox}
        type='checkbox'
        name='checkbox'
        id={`checkbox${item.id}`}
        checked={item.state === ItemState.active ? false : true}
        onChange={() => onChecked(item)}
      />
      <label className={styles.text} htmlFor={`checkbox${item.id}`}>
        {item.text}
      </label>
      <div className={styles.item__buttonBox}>
        {item.state === ItemState.active ? (
          <Button
            className={styles.editBtn}
            onClick={() => {
              if (editing) {
                alert('Please finish your editing first☺️');
              } else {
                onEditMode();
              }
            }}
          >
            <TbEditFilled />
          </Button>
        ) : (
          ''
        )}
        <Button className={styles.deleteBtn} onClick={() => onDelete(item)}>
          <TbTrashFilled />
        </Button>
      </div>
    </>
  );
}
