import { createFeatureSelector, createSelector } from '@ngrx/store';
import { GenresState } from './genres.reducer';

export const selectGenresState = createFeatureSelector<GenresState>('genres');
export const selectGenresItems = createSelector(selectGenresState, s => s.items);
export const selectGenresLoading = createSelector(selectGenresState, s => s.loading);
export const selectGenresError = createSelector(selectGenresState, s => s.error);
