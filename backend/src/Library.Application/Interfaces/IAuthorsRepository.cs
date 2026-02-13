using Library.Domain.Entities;

namespace Library.Application.Interfaces;

public interface IAuthorsRepository
{
     Task<List<Author>> ListAsync(CancellationToken ct);
    Task<Author?> GetByIdForWriteAsync(Guid id, CancellationToken ct);
     Task AddAsync(Author entity, CancellationToken ct);
    void Update(Author entity);
     void Remove(Author entity);
    Task<int> BooksCountAsync(Guid authorId, CancellationToken ct);
}
