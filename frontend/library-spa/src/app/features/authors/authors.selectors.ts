import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthorsState } from './authors.reducer';

export const selectAuthorsState =
  createFeatureSelector<AuthorsState>('authors');

export const selectAuthorsItems =
  createSelector(selectAuthorsState, s => s.items);

export const selectAuthorsLoading =
  createSelector(selectAuthorsState, s => s.loading);

export const selectAuthorsError =
  createSelector(selectAuthorsState, s => s.error);
