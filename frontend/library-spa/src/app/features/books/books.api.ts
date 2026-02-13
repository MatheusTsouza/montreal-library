import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, BookListItemDto } from '../../core/api/models';

@Injectable({ providedIn: 'root' })
export class BooksApi {
  constructor(private http: HttpClient) {}

  list(): Observable<ApiResponse<BookListItemDto[]>> {
    return this.http.get<ApiResponse<BookListItemDto[]>>('/books');
  }

  create(payload: { title: string; authorId: string; genreId: string }): Observable<ApiResponse<{ id: string }>> {
    return this.http.post<ApiResponse<{ id: string }>>('/books', payload);
  }

  update(id: string, payload: { title: string; authorId: string; genreId: string }): Observable<ApiResponse<{ id: string }>> {
    return this.http.put<ApiResponse<{ id: string }>>(`/books/${id}`, payload);
  }

  delete(id: string): Observable<ApiResponse<{ id: string }>> {
    return this.http.delete<ApiResponse<{ id: string }>>(`/books/${id}`);
  }
}
