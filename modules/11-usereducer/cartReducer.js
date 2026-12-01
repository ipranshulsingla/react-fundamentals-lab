/**
 * Task A. State: { items: [{ id, name, price, quantity }] }
 * Actions: item_added, item_removed, quantity_changed, cart_cleared. Unknown → throw.
 * NEVER mutate state.
 */
export function cartReducer(state, action) {
  throw new Error('cartReducer is not implemented yet');
}

/** Sum of price × quantity. */
export function getTotal(state) {
  throw new Error('getTotal is not implemented yet');
}
