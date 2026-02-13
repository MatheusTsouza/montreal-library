import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import * as G from './genres.actions';
import { GenresApi } from './genres.api';

@Injectable()
export class GenresEffects {
  private actions$ = inject(Actions);
  private api = inject(GenresApi);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(G.genresLoad),
      mergeMap(() =>
        this.api.list().pipe(
          map(res =>
            res.success && res.data
              ? G.genresLoadSuccess({ items: res.data })
              : G.genresLoadFailure({ error: res.message ?? 'Failed to load genres' })
          ),
          catchError(err => of(G.genresLoadFailure({ error: String(err?.message ?? err) })))
        )
      )
    )
  );

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(G.genresCreate),
      mergeMap(({ name }) =>
        this.api.create(name).pipe(
          map(res => (res.success ? G.genresCreateSuccess() : G.genresCreateFailure({ error: res.message ?? 'Create failed' }))),
          catchError(err => of(G.genresCreateFailure({ error: String(err?.message ?? err) })))
        )
      )
    )
  );

  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(G.genresUpdate),
      mergeMap(({ id, name }) =>
        this.api.update(id, name).pipe(
          map(res => (res.success ? G.genresUpdateSuccess() : G.genresUpdateFailure({ error: res.message ?? 'Update failed' }))),
          catchError(err => of(G.genresUpdateFailure({ error: String(err?.message ?? err) })))
        )
      )
    )
  );

  delete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(G.genresDelete),
      mergeMap(({ id }) =>
        this.api.delete(id).pipe(
          map(res => (res.success ? G.genresDeleteSuccess() : G.genresDeleteFailure({ error: res.message ?? 'Delete failed' }))),
          catchError(err => of(G.genresDeleteFailure({ error: String(err?.message ?? err) })))
        )
      )
    )
  );

  refresh$ = createEffect(() =>
    this.actions$.pipe(
      ofType(G.genresCreateSuccess, G.genresUpdateSuccess, G.genresDeleteSuccess),
      map(() => G.genresLoad())
    )
  );
}
