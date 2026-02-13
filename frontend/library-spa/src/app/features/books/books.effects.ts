import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import * as B from './books.actions';
import { BooksApi } from './books.api';

@Injectable()
export class BooksEffects {
  private actions$ = inject(Actions);
  private api = inject(BooksApi);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(B.booksLoad),
      mergeMap(() =>
        this.api.list().pipe(
          map(res =>
            res.success && res.data
              ? B.booksLoadSuccess({ items: res.data })
              : B.booksLoadFailure({ error: res.message ?? 'Failed to load books' })
          ),
          catchError(err => of(B.booksLoadFailure({ error: String(err?.message ?? err) })))
        )
      )
    )
  );

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(B.booksCreate),
      mergeMap(({ title, authorId, genreId }) =>
        this.api.create({ title, authorId, genreId }).pipe(
          map(res => (res.success ? B.booksCreateSuccess() : B.booksCreateFailure({ error: res.message ?? 'Create failed' }))),
          catchError(err => of(B.booksCreateFailure({ error: String(err?.message ?? err) })))
        )
      )
    )
  );

  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(B.booksUpdate),
      mergeMap(({ id, title, authorId, genreId }) =>
        this.api.update(id, { title, authorId, genreId }).pipe(
          map(res => (res.success ? B.booksUpdateSuccess() : B.booksUpdateFailure({ error: res.message ?? 'Update failed' }))),
          catchError(err => of(B.booksUpdateFailure({ error: String(err?.message ?? err) })))
        )
      )
    )
  );

  delete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(B.booksDelete),
      mergeMap(({ id }) =>
        this.api.delete(id).pipe(
          map(res => (res.success ? B.booksDeleteSuccess() : B.booksDeleteFailure({ error: res.message ?? 'Delete failed' }))),
          catchError(err => of(B.booksDeleteFailure({ error: String(err?.message ?? err) })))
        )
      )
    )
  );

  refresh$ = createEffect(() =>
    this.actions$.pipe(
      ofType(B.booksCreateSuccess, B.booksUpdateSuccess, B.booksDeleteSuccess),
      map(() => B.booksLoad())
    )
  );
}
