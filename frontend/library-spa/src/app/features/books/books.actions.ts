import { createAction, props } from '@ngrx/store';
import { BookListItemDto } from '../../core/api/models';

export const booksLoad = createAction('[Books] Load');
export const booksLoadSuccess = createAction('[Books] Load Success', props<{ items: BookListItemDto[] }>());
export const booksLoadFailure = createAction('[Books] Load Failure', props<{ error: string }>());

export const booksCreate = createAction('[Books] Create', props<{ title: string; authorId: string; genreId: string }>());
export const booksCreateSuccess = createAction('[Books] Create Success');
export const booksCreateFailure = createAction('[Books] Create Failure', props<{ error: string }>());

export const booksUpdate = createAction('[Books] Update', props<{ id: string; title: string; authorId: string; genreId: string }>());
export const booksUpdateSuccess = createAction('[Books] Update Success');
export const booksUpdateFailure = createAction('[Books] Update Failure', props<{ error: string }>());

export const booksDelete = createAction('[Books] Delete', props<{ id: string }>());
export const booksDeleteSuccess = createAction('[Books] Delete Success');
export const booksDeleteFailure = createAction('[Books] Delete Failure', props<{ error: string }>());
