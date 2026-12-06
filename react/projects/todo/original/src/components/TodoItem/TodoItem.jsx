import styles from './TodoItem.module.css';
import { TbEditFilled, TbTrashFilled } from 'react-icons/tb';
import Button from '../../ui/Button.jsx';
import { ItemState } from '../../constants/todo.js';

export default function TodoItem({ item, onDelete, onChecked }) {
  return (
    <li className={styles.item}>
      <input
        className={styles.checkbox}
        type='checkbox'
        name='checkbox'
        id='checkbox'
        checked={item.state === ItemState.active ? false : true}
        onChange={() => onChecked(item)}
      />
      <span className={styles.text}>{item.text}</span>
      <div className={styles.item__buttonBox}>
        <Button className={styles.editBtn}>
          <TbEditFilled />
        </Button>
        <Button className={styles.deleteBtn} onClick={() => onDelete(item)}>
          <TbTrashFilled />
        </Button>
      </div>
    </li>
  );
}
