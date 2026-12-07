'use strict';

import { ItemState } from '../constants/todo';

export default function todoReducer(items, action) {
  switch (action.type) {
    case 'added': {
      const { newItem } = action;
      return [...items, newItem];
    }
    case 'deleted': {
      const { deleteItem } = action;
      return items.filter((item) => item.id !== deleteItem.id);
    }
    case 'updated': {
      const { checkItem } = action;
      return items.map((item) => {
        if (item.id === checkItem.id) {
          return {
            ...item,
            state: `${item.state === ItemState.active ? ItemState.completed : ItemState.active}`,
          };
        } else return item;
      });
    }
    case 'edited': {
      const { editItem } = action;
      return items.map((item) => {
        if (item.id === editItem.id) {
          return { ...item, text: editItem.text };
        } else {
          return item;
        }
      });
    }
    default:
      throw new Error(`Unknow action type: ${action}`);
  }
}
