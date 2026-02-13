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
    <h2>Authors</h2>

    <button (click)="reload()">Reload</button>
    <span *ngIf="loading$ | async"> Loading...</span>

    <div style="margin-top:12px;">
      <input [(ngModel)]="newName" placeholder="New author name" />
      <button (click)="create()">Create</button>
    </div>

    <p *ngIf="(error$ | async) as err" style="color:red;">{{ err }}</p>

    <ul>
      <li *ngFor="let a of (items$ | async)">
        <b>{{ a.name }}</b> ({{ a.booksCount }})
        <button (click)="del(a.id)">Delete</button>
      </li>
    </ul>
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
