import { createContext, useContext } from 'react';

export const EditModeContext = createContext(null);

export function useEditModeContext() {
  return useContext(EditModeContext);
}
