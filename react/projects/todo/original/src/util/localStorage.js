'use strict';

import { ItemState } from '../constants/todo';

export function getValueFromStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}

export function setValueOnStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function addItemsOnStorage(newItem) {
  const storedItems = getValueFromStorage('items');

  storedItems.push(newItem);

  setValueOnStorage('items', storedItems);
}

export function updateItemStateOnStorage(checkedItem) {
  const storedItems = getValueFromStorage('items');

  const updated = storedItems.map((item) => {
    if (item.id === checkedItem.id) {
      return {
        ...item,
        state: `${item.state === ItemState.active ? ItemState.completed : ItemState.active}`,
      };
    } else {
      return item;
    }
  });

  setValueOnStorage('items', updated);
}

export function deleteItemOnStorage(deleteItem) {
  const storedItems = getValueFromStorage('items');
  const updated = storedItems.filter((item) => item.id !== deleteItem.id);

  setValueOnStorage('items', updated);
}
