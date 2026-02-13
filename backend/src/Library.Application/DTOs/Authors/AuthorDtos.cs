namespace Library.Application.DTOs.Authors;

public record AuthorCreateDto(string Name);
public record AuthorUpdateDto(string Name);
public record AuthorListItemDto(Guid Id, string Name, int BooksCount);
