export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  traceId?: string;
}

export interface AuthorListItemDto {
  id: string;
  name: string;
  booksCount: number;
}

export interface GenreListItemDto {
  id: string;
  name: string;
  booksCount: number;
}

export interface BookListItemDto {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  genreId: string;
  genreName: string;
}
