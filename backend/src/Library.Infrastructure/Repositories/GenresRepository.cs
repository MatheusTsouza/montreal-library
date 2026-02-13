using Library.Application.Interfaces;
using Library.Domain.Entities;
using Library.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Library.Infrastructure.Repositories;

public class GenresRepository : IGenresRepository
{
    private readonly AppDbContext _ctx;

    public GenresRepository(AppDbContext ctx) => _ctx = ctx;

    public Task<List<Genre>> ListAsync(CancellationToken ct) =>
        _ctx.Genres
            .AsNoTracking()
            .OrderBy(x => x.Name)
            .ToListAsync(ct);

    public Task<Genre?> GetByIdForWriteAsync(Guid id, CancellationToken ct) =>
        _ctx.Genres.FirstOrDefaultAsync(x => x.Id == id, ct);

    public Task AddAsync(Genre entity, CancellationToken ct) =>
        _ctx.Genres.AddAsync(entity, ct).AsTask();

    public void Update(Genre entity) => _ctx.Genres.Update(entity);

    public void Remove(Genre entity) => _ctx.Genres.Remove(entity);

    public Task<int> BooksCountAsync(Guid genreId, CancellationToken ct) =>
        _ctx.Books.CountAsync(b => b.GenreId == genreId, ct);
}
