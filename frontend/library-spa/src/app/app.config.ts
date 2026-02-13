import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { routes } from './app.routes';
import { ApiBaseUrlInterceptor } from './core/interceptors/api-base-url.interceptor';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { authorsReducer } from './features/authors/authors.reducer';
import { AuthorsEffects } from './features/authors/authors.effects';

import { genresReducer } from './features/genres/genres.reducer';
import { GenresEffects } from './features/genres/genres.effects';

import { booksReducer } from './features/books/books.reducer';
import { BooksEffects } from './features/books/books.effects';


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    { provide: HTTP_INTERCEPTORS, useClass: ApiBaseUrlInterceptor, multi: true },

provideStore({
  authors: authorsReducer,
  genres: genresReducer,
  books: booksReducer
}),
provideEffects([AuthorsEffects, GenresEffects, BooksEffects]),
    provideStoreDevtools({ maxAge: 25 })
  ]
};
