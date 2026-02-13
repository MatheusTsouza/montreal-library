using Library.Domain.Entities;

namespace Library.Application.Interfaces;

public interface IBooksRepository
{
    Task<List<Book>> ListWithIncludesAsync(CancellationToken ct);
    Task<Book?> GetByIdForWriteAsync(Guid id, CancellationToken ct);
    Task AddAsync(Book entity, CancellationToken ct);
    void Update(Book entity);
    void Remove(Book entity);
    Task<bool> AuthorExistsAsync(Guid authorId, CancellationToken ct);
    Task<bool> GenreExistsAsync(Guid genreId, CancellationToken ct);
}
