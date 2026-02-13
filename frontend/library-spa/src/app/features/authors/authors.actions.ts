import { createAction, props } from '@ngrx/store';
import { AuthorListItemDto } from '../../core/api/models';

export const authorsLoad = createAction('[Authors] Load');
export const authorsLoadSuccess = createAction(
  '[Authors] Load Success',
  props<{ items: AuthorListItemDto[] }>()
);
export const authorsLoadFailure = createAction(
  '[Authors] Load Failure',
  props<{ error: string }>()
);

export const authorsCreate = createAction(
  '[Authors] Create',
  props<{ name: string }>()
);
export const authorsCreateSuccess = createAction('[Authors] Create Success');
export const authorsCreateFailure = createAction(
  '[Authors] Create Failure',
  props<{ error: string }>()
);

export const authorsDelete = createAction(
  '[Authors] Delete',
  props<{ id: string }>()
);
export const authorsDeleteSuccess = createAction('[Authors] Delete Success');
export const authorsDeleteFailure = createAction(
  '[Authors] Delete Failure',
  props<{ error: string }>()
);
