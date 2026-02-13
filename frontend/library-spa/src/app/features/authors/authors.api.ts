import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, AuthorListItemDto } from '../../core/api/models';

@Injectable({ providedIn: 'root' })
export class AuthorsApi {
  constructor(private http: HttpClient) {}

  list(): Observable<ApiResponse<AuthorListItemDto[]>> {
    return this.http.get<ApiResponse<AuthorListItemDto[]>>('/authors');
  }

  create(name: string): Observable<ApiResponse<{ id: string }>> {
    return this.http.post<ApiResponse<{ id: string }>>('/authors', { name });
  }

  update(id: string, name: string): Observable<ApiResponse<{ id: string }>> {
    return this.http.put<ApiResponse<{ id: string }>>(`/authors/${id}`, { name });
  }

  delete(id: string): Observable<ApiResponse<{ id: string }>> {
    return this.http.delete<ApiResponse<{ id: string }>>(`/authors/${id}`);
  }
}
