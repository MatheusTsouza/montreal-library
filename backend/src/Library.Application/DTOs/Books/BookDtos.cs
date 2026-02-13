namespace Library.Application.DTOs.Books;

public record BookCreateDto(string Title, Guid AuthorId, Guid GenreId);
public record BookUpdateDto(string Title, Guid AuthorId, Guid GenreId);
public record BookListItemDto(Guid Id, string Title, Guid AuthorId, string AuthorName, Guid GenreId, string GenreName);
