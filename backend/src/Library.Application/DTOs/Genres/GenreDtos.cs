namespace Library.Application.DTOs.Genres;

public record GenreCreateDto(string Name);
public record GenreUpdateDto(string Name);
public record GenreListItemDto(Guid Id, string Name, int BooksCount);
