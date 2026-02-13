using Library.Domain.Entities;

namespace Library.Application.Interfaces;

public interface IGenresRepository
{
   Task<List<Genre>> ListAsync(CancellationToken ct);
   Task<Genre?> GetByIdForWriteAsync(Guid id, CancellationToken ct);
   Task AddAsync(Genre entity, CancellationToken ct);
   void Update(Genre entity);
   void Remove(Genre entity);
   Task<int> BooksCountAsync(Guid genreId, CancellationToken ct);
}
