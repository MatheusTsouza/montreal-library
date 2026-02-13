using Library.Application.Interfaces;
using Library.Domain.Entities;
using Library.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Library.Infrastructure.Repositories;

public class BooksRepository : IBooksRepository
{
    private readonly AppDbContext _ctx;

    public BooksRepository(AppDbContext ctx) => _ctx = ctx;

    public Task<List<Book>> ListWithIncludesAsync(CancellationToken ct) =>
        _ctx.Books
            .AsNoTracking()
            .Include(x => x.Author)
            .Include(x => x.Genre)
            .OrderBy(x => x.Title)
            .ToListAsync(ct);

    public Task<Book?> GetByIdForWriteAsync(Guid id, CancellationToken ct) =>
        _ctx.Books.FirstOrDefaultAsync(x => x.Id == id, ct);

    public Task AddAsync(Book entity, CancellationToken ct) =>
        _ctx.Books.AddAsync(entity, ct).AsTask();

    public void Update(Book entity) => _ctx.Books.Update(entity);

    public void Remove(Book entity) => _ctx.Books.Remove(entity);

    public Task<bool> AuthorExistsAsync(Guid authorId, CancellationToken ct) =>
        _ctx.Authors.AnyAsync(a => a.Id == authorId, ct);

    public Task<bool> GenreExistsAsync(Guid genreId, CancellationToken ct) =>
        _ctx.Genres.AnyAsync(g => g.Id == genreId, ct);
}
