import { useState } from 'react';
import { EditModeContext } from './EditModeContext.js';

export default function EditModeContextProvider({ children }) {
  const [editing, setEditing] = useState(false);

  const checkEditing = () => setEditing((edit) => !edit);

  return (
    <EditModeContext value={{ editing, checkEditing }}>
      {children}
    </EditModeContext>
  );
}
