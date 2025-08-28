import { createAction, props } from '@ngrx/store';
import { cardItemModel } from '../../model/cardModel';

export const addToCart = createAction(
  'add to cart',
  props<{ product: cardItemModel[] }>
);

export const removeItem = createAction(
  'removeItem to cart',
  props<{ product: cardItemModel }>
);
