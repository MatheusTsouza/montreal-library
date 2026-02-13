import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';

import * as B from './books.actions';
import { selectBooksItems, selectBooksLoading, selectBooksError } from './books.selectors';

import * as A from '../authors/authors.actions';
import { selectAuthorsItems } from '../authors/authors.selectors';

import * as G from '../genres/genres.actions';
import { selectGenresItems } from '../genres/genres.selectors';

@Component({
  standalone: true,
  selector: 'app-books-page',
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Books</h2>

    <button (click)="reload()">Reload</button>
    <span *ngIf="loading$ | async"> Loading...</span>

    <p *ngIf="(error$ | async) as err" style="color:red;">{{ err }}</p>

    <h3 style="margin-top:16px;">Create Book</h3>
    <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
      <input [(ngModel)]="title" placeholder="Title" />

      <select [(ngModel)]="authorId">
        <option value="">Select author</option>
        <option *ngFor="let a of (authors$ | async)" [value]="a.id">{{ a.name }}</option>
      </select>

      <select [(ngModel)]="genreId">
        <option value="">Select genre</option>
        <option *ngFor="let g of (genres$ | async)" [value]="g.id">{{ g.name }}</option>
      </select>

      <button (click)="create()">Create</button>
    </div>

    <hr style="margin:16px 0;" />

    <ul>
      <li *ngFor="let b of (items$ | async)">
        <b>{{ b.title }}</b> — {{ b.authorName }} / {{ b.genreName }}
        <button (click)="startEdit(b.id, b.title, b.authorId, b.genreId)">Edit</button>
        <button (click)="del(b.id)">Delete</button>
      </li>
    </ul>

    <div *ngIf="editingId" style="margin-top:16px;">
      <h3>Edit Book</h3>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <input [(ngModel)]="editTitle" placeholder="Title" />

        <select [(ngModel)]="editAuthorId">
          <option value="">Select author</option>
          <option *ngFor="let a of (authors$ | async)" [value]="a.id">{{ a.name }}</option>
        </select>

        <select [(ngModel)]="editGenreId">
          <option value="">Select genre</option>
          <option *ngFor="let g of (genres$ | async)" [value]="g.id">{{ g.name }}</option>
        </select>

        <button (click)="saveEdit()">Save</button>
        <button (click)="cancelEdit()">Cancel</button>
      </div>
    </div>
  `
})
export class BooksPage {
  private store = inject(Store);

  items$ = this.store.select(selectBooksItems);
  loading$ = this.store.select(selectBooksLoading);
  error$ = this.store.select(selectBooksError);

  authors$ = this.store.select(selectAuthorsItems);
  genres$ = this.store.select(selectGenresItems);

  title = '';
  authorId = '';
  genreId = '';

  editingId: string | null = null;
  editTitle = '';
  editAuthorId = '';
  editGenreId = '';

  constructor() {
    // garante selects preenchidos
    this.store.dispatch(A.authorsLoad());
    this.store.dispatch(G.genresLoad());

    // lista livros
    this.store.dispatch(B.booksLoad());
  }

  reload(): void {
    this.store.dispatch(B.booksLoad());
  }

  create(): void {
    if (!this.title.trim()) return;
    if (!this.authorId) return;
    if (!this.genreId) return;

    this.store.dispatch(B.booksCreate({
      title: this.title,
      authorId: this.authorId,
      genreId: this.genreId
    }));

    this.title = '';
    this.authorId = '';
    this.genreId = '';
  }

  del(id: string): void {
    this.store.dispatch(B.booksDelete({ id }));
  }

  startEdit(id: string, title: string, authorId: string, genreId: string): void {
    this.editingId = id;
    this.editTitle = title;
    this.editAuthorId = authorId;
    this.editGenreId = genreId;
  }

  saveEdit(): void {
    if (!this.editingId) return;
    if (!this.editTitle.trim()) return;
    if (!this.editAuthorId) return;
    if (!this.editGenreId) return;

    this.store.dispatch(B.booksUpdate({
      id: this.editingId,
      title: this.editTitle,
      authorId: this.editAuthorId,
      genreId: this.editGenreId
    }));

    this.cancelEdit();
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editTitle = '';
    this.editAuthorId = '';
    this.editGenreId = '';
  }
}
