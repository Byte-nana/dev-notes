import { useRef, useState } from 'react';
import Button from '../../ui/Button';
import { FaCheck, FaXmark } from 'react-icons/fa6';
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
        ref={inputRef}
        type='text'
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        autoFocus
      />
      <Button onClick={() => handleConfirm({ ...item, text: editText })}>
        <FaCheck />
      </Button>
      <Button onClick={handleCancel}>
        <FaXmark />
      </Button>
    </>
  );
}
