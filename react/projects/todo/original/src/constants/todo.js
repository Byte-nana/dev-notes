export const ItemState = Object.freeze({
  all: 'all',
  active: 'active',
  completed: 'completed',
});

export const FILTERS = Object.freeze([
  'all',
  ItemState.active,
  ItemState.completed,
]);
