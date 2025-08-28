import { createReducer, on } from '@ngrx/store';
import { addToCart } from '../actions/cardActions';
const intialState = {};

export const addCardReducer = createReducer(
  intialState,
  on((state, { addToCart }) => ({ ...state, prop: addToCart }))
);
