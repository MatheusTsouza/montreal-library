import { createReducer, on } from '@ngrx/store';
import * as G from './genres.actions';
import { GenreListItemDto } from '../../core/api/models';

export interface GenresState {
  items: GenreListItemDto[];
  loading: boolean;
  error?: string;
}

export const initialState: GenresState = {
  items: [],
  loading: false
};

export const genresReducer = createReducer(
  initialState,

  on(G.genresLoad, (s) => ({ ...s, loading: true, error: undefined })),
  on(G.genresLoadSuccess, (s, { items }) => ({ ...s, loading: false, items })),
  on(G.genresLoadFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(G.genresCreate, (s) => ({ ...s, loading: true })),
  on(G.genresCreateSuccess, (s) => ({ ...s, loading: false })),
  on(G.genresCreateFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(G.genresUpdate, (s) => ({ ...s, loading: true })),
  on(G.genresUpdateSuccess, (s) => ({ ...s, loading: false })),
  on(G.genresUpdateFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(G.genresDelete, (s) => ({ ...s, loading: true })),
  on(G.genresDeleteSuccess, (s) => ({ ...s, loading: false })),
  on(G.genresDeleteFailure, (s, { error }) => ({ ...s, loading: false, error }))
);
