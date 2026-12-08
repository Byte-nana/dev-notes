import styles from './TodoEdit.module.css';
import { FaCheck, FaXmark } from 'react-icons/fa6';
import { useRef, useState } from 'react';
import Button from '../../ui/Button';

export default function TodoEdit({ item, onEditMode, onEditText }) {
  const inputRef = useRef(null);
  const [editText, setEditText] = useState(item.text);

  const handleConfirm = (editItem) => {
    if (editText.trim().length <= 0) {
      alert('Enter your todo list please😉');
      setEditText(item.text);
      inputRef.current.focus();
    } else {
      onEditText(editItem);
      onEditMode();
    }
  };

  const handleCancel = () => {
    const cancel = window.confirm('You want to cancel editing?');

    if (cancel) {
      setEditText(item.text);
      onEditMode();
    } else {
      inputRef.current.focus();
    }
  };

  return (
    <>
      <input
        className={styles.text}
        ref={inputRef}
        type='text'
        name='text'
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        autoFocus
      />
      <Button
        className={styles.confirmBtn}
        onClick={() => handleConfirm({ ...item, text: editText })}
      >
        <FaCheck />
      </Button>
      <Button className={styles.cancelBtn} onClick={handleCancel}>
        <FaXmark />
      </Button>
    </>
  );
}
