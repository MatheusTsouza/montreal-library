import { createReducer, on } from '@ngrx/store';
import * as B from './books.actions';
import { BookListItemDto } from '../../core/api/models';

export interface BooksState {
  items: BookListItemDto[];
  loading: boolean;
  error?: string;
}

export const initialState: BooksState = {
  items: [],
  loading: false
};

export const booksReducer = createReducer(
  initialState,

  on(B.booksLoad, (s) => ({ ...s, loading: true, error: undefined })),
  on(B.booksLoadSuccess, (s, { items }) => ({ ...s, loading: false, items })),
  on(B.booksLoadFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(B.booksCreate, (s) => ({ ...s, loading: true })),
  on(B.booksCreateSuccess, (s) => ({ ...s, loading: false })),
  on(B.booksCreateFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(B.booksUpdate, (s) => ({ ...s, loading: true })),
  on(B.booksUpdateSuccess, (s) => ({ ...s, loading: false })),
  on(B.booksUpdateFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(B.booksDelete, (s) => ({ ...s, loading: true })),
  on(B.booksDeleteSuccess, (s) => ({ ...s, loading: false })),
  on(B.booksDeleteFailure, (s, { error }) => ({ ...s, loading: false, error }))
);
