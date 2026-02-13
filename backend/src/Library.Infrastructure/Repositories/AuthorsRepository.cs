using Library.Application.Interfaces;
using Library.Domain.Entities;
using Library.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Library.Infrastructure.Repositories;

public class AuthorsRepository : IAuthorsRepository
{
    private readonly AppDbContext _ctx;

    public AuthorsRepository(AppDbContext ctx) => _ctx = ctx;

    public Task<List<Author>> ListAsync(CancellationToken ct) =>
        _ctx.Authors
            .AsNoTracking()
            .OrderBy(x => x.Name)
            .ToListAsync(ct);

    public Task<Author?> GetByIdForWriteAsync(Guid id, CancellationToken ct) =>
        _ctx.Authors.FirstOrDefaultAsync(x => x.Id == id, ct);

    public Task AddAsync(Author entity, CancellationToken ct) =>
        _ctx.Authors.AddAsync(entity, ct).AsTask();

    public void Update(Author entity) => _ctx.Authors.Update(entity);

    public void Remove(Author entity) => _ctx.Authors.Remove(entity);

    public Task<int> BooksCountAsync(Guid authorId, CancellationToken ct) =>
        _ctx.Books.CountAsync(b => b.AuthorId == authorId, ct);
}
