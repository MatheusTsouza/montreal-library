import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';

import * as G from './genres.actions';
import { selectGenresItems, selectGenresLoading, selectGenresError } from './genres.selectors';

@Component({
  standalone: true,
  selector: 'app-genres-page',
  imports: [CommonModule, FormsModule],
 template: `
  <h1 class="page-title">Genres</h1>
  <p class="page-subtitle">Manage categories used to organize books.</p>

  <div class="grid two">
    <section class="card">
      <div class="card-header">
        <span class="badge" *ngIf="loading$ | async">Loading…</span>
        <button class="btn" (click)="reload()">Refresh</button>
      </div>

      <div class="card-body">
        <div class="row">
          <input class="input" [(ngModel)]="newName" placeholder="Genre name" />
          <button class="btn btn-primary" (click)="create()">Add genre</button>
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
              <th style="width:220px;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let g of items">
              <td><b>{{ g.name }}</b></td>
              <td>{{ g.booksCount }}</td>
              <td class="row" style="gap:8px;">
                <button class="btn" (click)="startEdit(g.id, g.name)">Edit</button>
                <button class="btn btn-danger" (click)="del(g.id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>

        <div *ngIf="(items$ | async)?.length === 0 && !(loading$ | async)" class="empty">
          No genres found. Add the first genre above.
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <div style="font-weight:600;">Edit</div>
        <span class="badge" *ngIf="editingId">Selected</span>
      </div>

      <div class="card-body">
        <div *ngIf="!editingId" class="alert">
          Select a genre and click “Edit”.
        </div>

        <div *ngIf="editingId">
          <div class="row">
            <input class="input" [(ngModel)]="editName" placeholder="Genre name" />
          </div>

          <div style="height:12px"></div>

          <div class="row">
            <button class="btn btn-primary" (click)="saveEdit()">Save</button>
            <button class="btn" (click)="cancelEdit()">Cancel</button>
          </div>
        </div>
      </div>
    </section>
  </div>
`


})
export class GenresPage {
  private store = inject(Store);

  items$ = this.store.select(selectGenresItems);
  loading$ = this.store.select(selectGenresLoading);
  error$ = this.store.select(selectGenresError);

  newName = '';

  editingId: string | null = null;
  editName = '';

  constructor() {
    this.store.dispatch(G.genresLoad());
  }

  reload(): void {
    this.store.dispatch(G.genresLoad());
  }

  create(): void {
    if (!this.newName.trim()) return;
    this.store.dispatch(G.genresCreate({ name: this.newName }));
    this.newName = '';
  }

  del(id: string): void {
    this.store.dispatch(G.genresDelete({ id }));
  }

  startEdit(id: string, currentName: string): void {
    this.editingId = id;
    this.editName = currentName;
  }

  saveEdit(): void {
    if (!this.editingId) return;
    if (!this.editName.trim()) return;
    this.store.dispatch(G.genresUpdate({ id: this.editingId, name: this.editName }));
    this.cancelEdit();
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editName = '';
  }
}
