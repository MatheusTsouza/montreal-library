import { createFeatureSelector, createSelector } from '@ngrx/store';
import { BooksState } from './books.reducer';

export const selectBooksState = createFeatureSelector<BooksState>('books');
export const selectBooksItems = createSelector(selectBooksState, s => s.items);
export const selectBooksLoading = createSelector(selectBooksState, s => s.loading);
export const selectBooksError = createSelector(selectBooksState, s => s.error);
