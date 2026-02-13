import { createReducer, on } from '@ngrx/store';
import * as A from './authors.actions';
import { AuthorListItemDto } from '../../core/api/models';

export interface AuthorsState {
  items: AuthorListItemDto[];
  loading: boolean;
  error?: string;
}

export const initialState: AuthorsState = {
  items: [],
  loading: false
};

export const authorsReducer = createReducer(
  initialState,
  on(A.authorsLoad, (s) => ({ ...s, loading: true, error: undefined })),
  on(A.authorsLoadSuccess, (s, { items }) => ({ ...s, loading: false, items })),
  on(A.authorsLoadFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(A.authorsCreate, (s) => ({ ...s, loading: true })),
  on(A.authorsCreateSuccess, (s) => ({ ...s, loading: false })),
  on(A.authorsCreateFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(A.authorsDelete, (s) => ({ ...s, loading: true })),
  on(A.authorsDeleteSuccess, (s) => ({ ...s, loading: false })),
  on(A.authorsDeleteFailure, (s, { error }) => ({ ...s, loading: false, error }))
);
