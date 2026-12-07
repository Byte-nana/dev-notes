import styles from './Todo.module.css';
import { TbEditFilled, TbTrashFilled } from 'react-icons/tb';
import { ItemState } from '../../constants/todo';
import Button from '../../ui/Button';

export default function Todo({ item, onDelete, onChecked, onEditMode }) {
  return (
    <>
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
        <Button className={styles.editBtn} onClick={onEditMode}>
          <TbEditFilled />
        </Button>
        <Button className={styles.deleteBtn} onClick={() => onDelete(item)}>
          <TbTrashFilled />
        </Button>
      </div>
    </>
  );
}
