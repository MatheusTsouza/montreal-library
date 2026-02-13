import { createAction, props } from '@ngrx/store';
import { GenreListItemDto } from '../../core/api/models';

export const genresLoad = createAction('[Genres] Load');
export const genresLoadSuccess = createAction('[Genres] Load Success', props<{ items: GenreListItemDto[] }>());
export const genresLoadFailure = createAction('[Genres] Load Failure', props<{ error: string }>());

export const genresCreate = createAction('[Genres] Create', props<{ name: string }>());
export const genresCreateSuccess = createAction('[Genres] Create Success');
export const genresCreateFailure = createAction('[Genres] Create Failure', props<{ error: string }>());

export const genresUpdate = createAction('[Genres] Update', props<{ id: string; name: string }>());
export const genresUpdateSuccess = createAction('[Genres] Update Success');
export const genresUpdateFailure = createAction('[Genres] Update Failure', props<{ error: string }>());

export const genresDelete = createAction('[Genres] Delete', props<{ id: string }>());
export const genresDeleteSuccess = createAction('[Genres] Delete Success');
export const genresDeleteFailure = createAction('[Genres] Delete Failure', props<{ error: string }>());
