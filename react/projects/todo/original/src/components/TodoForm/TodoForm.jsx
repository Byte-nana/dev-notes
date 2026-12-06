import styles from './TodoForm.module.css';
import { useRef, useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { ItemState } from '../../constants/todo';
import Button from '../../ui/Button';

export default function TodoForm({ onAdd }) {
  const inputRef = useRef(null);
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim().length === 0) {
      setText('');
      inputRef.current.focus();
      return;
    }

    const item = {
      id: crypto.randomUUID(),
      text,
      state: ItemState.active,
    };

    onAdd(item);
    setText('');
    inputRef.current.focus();
  };

  const handleChange = (e) => setText(e.target.value);

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.textInput}
        type='text'
        name='text'
        id='text'
        ref={inputRef}
        value={text}
        onChange={handleChange}
        placeholder='Add Task'
      />
      <Button className={styles.submitBtn} type='submit'>
        <FiPlus />
      </Button>
    </form>
  );
}
