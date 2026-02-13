import { Routes } from '@angular/router';
import { AuthorsPage } from './features/authors/authors.page';
import { GenresPage } from './features/genres/genres.page';
import { BooksPage } from './features/books/books.page';

export const routes: Routes = [
  { path: 'authors', component: AuthorsPage },
  { path: 'genres', component: GenresPage },
  { path: 'books', component: BooksPage },

  { path: '', pathMatch: 'full', redirectTo: 'authors' }
];
