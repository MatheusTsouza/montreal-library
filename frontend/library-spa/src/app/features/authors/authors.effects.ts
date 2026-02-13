import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import * as A from './authors.actions';
import { AuthorsApi } from './authors.api';

@Injectable()
export class AuthorsEffects {
  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(A.authorsLoad),
      mergeMap(() =>
        this.api.list().pipe(
          map(res =>
            res.success && res.data
              ? A.authorsLoadSuccess({ items: res.data })
              : A.authorsLoadFailure({
                  error: res.message ?? 'Failed to load authors'
                })
          ),
          catchError(err =>
            of(
              A.authorsLoadFailure({
                error: String(err?.message ?? err)
              })
            )
          )
        )
      )
    )
  );

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(A.authorsCreate),
      mergeMap(({ name }) =>
        this.api.create(name).pipe(
          map(res =>
            res.success
              ? A.authorsCreateSuccess()
              : A.authorsCreateFailure({
                  error: res.message ?? 'Create failed'
                })
          ),
          catchError(err =>
            of(
              A.authorsCreateFailure({
                error: String(err?.message ?? err)
              })
            )
          )
        )
      )
    )
  );

  delete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(A.authorsDelete),
      mergeMap(({ id }) =>
        this.api.delete(id).pipe(
          map(res =>
            res.success
              ? A.authorsDeleteSuccess()
              : A.authorsDeleteFailure({
                  error: res.message ?? 'Delete failed'
                })
          ),
          catchError(err =>
            of(
              A.authorsDeleteFailure({
                error: String(err?.message ?? err)
              })
            )
          )
        )
      )
    )
  );

  // após Create/Delete recarrega lista automaticamente
  refresh$ = createEffect(() =>
    this.actions$.pipe(
      ofType(A.authorsCreateSuccess, A.authorsDeleteSuccess),
      map(() => A.authorsLoad())
    )
  );

  constructor(private actions$: Actions, private api: AuthorsApi) {}
}
