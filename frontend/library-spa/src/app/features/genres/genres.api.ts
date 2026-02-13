import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, GenreListItemDto } from '../../core/api/models';

@Injectable({ providedIn: 'root' })
export class GenresApi {
  constructor(private http: HttpClient) {}

  list(): Observable<ApiResponse<GenreListItemDto[]>> {
    return this.http.get<ApiResponse<GenreListItemDto[]>>('/genres');
  }

  create(name: string): Observable<ApiResponse<{ id: string }>> {
    return this.http.post<ApiResponse<{ id: string }>>('/genres', { name });
  }

  update(id: string, name: string): Observable<ApiResponse<{ id: string }>> {
    return this.http.put<ApiResponse<{ id: string }>>(`/genres/${id}`, { name });
  }

  delete(id: string): Observable<ApiResponse<{ id: string }>> {
    return this.http.delete<ApiResponse<{ id: string }>>(`/genres/${id}`);
  }
}
