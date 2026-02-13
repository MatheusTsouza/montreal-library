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
    <h2>Genres</h2>

    <button (click)="reload()">Reload</button>
    <span *ngIf="loading$ | async"> Loading...</span>

    <div style="margin-top:12px;">
      <input [(ngModel)]="newName" placeholder="New genre name" />
      <button (click)="create()">Create</button>
    </div>

    <p *ngIf="(error$ | async) as err" style="color:red;">{{ err }}</p>

    <ul>
      <li *ngFor="let g of (items$ | async)">
        <b>{{ g.name }}</b> ({{ g.booksCount }})
        <button (click)="startEdit(g.id, g.name)">Edit</button>
        <button (click)="del(g.id)">Delete</button>
      </li>
    </ul>

    <div *ngIf="editingId" style="margin-top:16px;">
      <h3>Edit Genre</h3>
      <input [(ngModel)]="editName" />
      <button (click)="saveEdit()">Save</button>
      <button (click)="cancelEdit()">Cancel</button>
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
