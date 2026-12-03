'use strict';

export function getValueFromStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}

export function setValueOnStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
