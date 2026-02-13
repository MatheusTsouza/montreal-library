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
  <h1 class="page-title">Books</h1>
  <p class="page-subtitle">Register books and link them to authors and genres.</p>

  <section class="card">
    <div class="card-header">
      <span class="badge" *ngIf="loading$ | async">Loading…</span>
      <button class="btn" (click)="reload()">Refresh</button>
    </div>

    <div class="card-body">
      <div class="row">
        <input class="input" [(ngModel)]="title" placeholder="Title" />

        <select [(ngModel)]="authorId">
          <option value="">Author</option>
          <option *ngFor="let a of (authors$ | async)" [value]="a.id">{{ a.name }}</option>
        </select>

        <select [(ngModel)]="genreId">
          <option value="">Genre</option>
          <option *ngFor="let g of (genres$ | async)" [value]="g.id">{{ g.name }}</option>
        </select>

        <button class="btn btn-primary" (click)="create()">Add book</button>
      </div>

      <div style="height:12px"></div>

      <div *ngIf="(error$ | async) as err" class="alert alert-error">
        {{ err }}
      </div>

      <div style="height:12px"></div>

      <table class="table" *ngIf="(items$ | async) as items">
        <thead>
          <tr>
            <th>Title</th>
            <th style="width:220px;">Author</th>
            <th style="width:220px;">Genre</th>
            <th style="width:240px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let b of items">
            <td><b>{{ b.title }}</b></td>
            <td>{{ b.authorName }}</td>
            <td>{{ b.genreName }}</td>
            <td class="row" style="gap:8px;">
              <button class="btn" (click)="startEdit(b.id, b.title, b.authorId, b.genreId)">Edit</button>
              <button class="btn btn-danger" (click)="del(b.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <div *ngIf="(items$ | async)?.length === 0 && !(loading$ | async)" class="empty">
        No books found. Add the first book above.
      </div>
    </div>
  </section>

  <section class="card" style="margin-top:16px;" *ngIf="editingId">
    <div class="card-header">
      <div style="font-weight:600;">Edit book</div>
      <button class="btn" (click)="cancelEdit()">Close</button>
    </div>

    <div class="card-body">
      <div class="row">
        <input class="input" [(ngModel)]="editTitle" placeholder="Title" />

        <select [(ngModel)]="editAuthorId">
          <option value="">Author</option>
          <option *ngFor="let a of (authors$ | async)" [value]="a.id">{{ a.name }}</option>
        </select>

        <select [(ngModel)]="editGenreId">
          <option value="">Genre</option>
          <option *ngFor="let g of (genres$ | async)" [value]="g.id">{{ g.name }}</option>
        </select>

        <button class="btn btn-primary" (click)="saveEdit()">Save changes</button>
      </div>
    </div>
  </section>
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
