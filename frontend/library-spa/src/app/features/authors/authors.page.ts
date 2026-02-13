import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';

import * as A from './authors.actions';
import { selectAuthorsItems, selectAuthorsLoading, selectAuthorsError } from './authors.selectors';

@Component({
  standalone: true,
  selector: 'app-authors-page',
  imports: [CommonModule, FormsModule],
  template: `
  <h1 class="page-title">Authors</h1>
  <p class="page-subtitle">Create and manage authors used by your catalog.</p>

  <section class="card">
    <div class="card-header">
      <span class="badge" *ngIf="loading$ | async">Loading…</span>
      <div class="row">
        <button class="btn" (click)="reload()">Refresh</button>
      </div>
    </div>

    <div class="card-body">
      <div class="row">
        <input class="input" [(ngModel)]="newName" placeholder="Author name" />
        <button class="btn btn-primary" (click)="create()">Add author</button>
      </div>

      <div style="height:12px"></div>

      <div *ngIf="(error$ | async) as err" class="alert alert-error">
        {{ err }}
      </div>

      <div style="height:12px"></div>

      <table class="table" *ngIf="(items$ | async) as items">
        <thead>
          <tr>
            <th>Name</th>
            <th style="width:120px;">Books</th>
            <th style="width:140px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let a of items">
            <td><b>{{ a.name }}</b></td>
            <td>{{ a.booksCount }}</td>
            <td>
              <button class="btn btn-danger" (click)="del(a.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <div *ngIf="(items$ | async)?.length === 0 && !(loading$ | async)" class="empty">
        No authors found. Add the first author above.
      </div>
    </div>
  </section>
`


})
export class AuthorsPage {
  private store = inject(Store);

  items$ = this.store.select(selectAuthorsItems);
  loading$ = this.store.select(selectAuthorsLoading);
  error$ = this.store.select(selectAuthorsError);

  newName = '';

  constructor() {
    this.store.dispatch(A.authorsLoad());
  }

  reload(): void { this.store.dispatch(A.authorsLoad()); }

  create(): void {
    if (!this.newName.trim()) return;
    this.store.dispatch(A.authorsCreate({ name: this.newName }));
    this.newName = '';
  }

  del(id: string): void {
    this.store.dispatch(A.authorsDelete({ id }));
  }
}
