using Library.Application.DTOs.Books;
using Library.Application.Interfaces;
using Library.Domain.Entities;

namespace Library.Application.Services;

public class BooksService
{
    private readonly IBooksRepository _repo;
    private readonly IUnitOfWork _uow;

    public BooksService(IBooksRepository repo, IUnitOfWork uow)
    {
        _repo = repo;
        _uow = uow;
    }

    public async Task<List<BookListItemDto>> ListAsync(CancellationToken ct)
    {
        var books = await _repo.ListWithIncludesAsync(ct);
        return books.Select(b => new BookListItemDto(
            b.Id,
            b.Title,
            b.AuthorId,
            b.Author?.Name ?? "",
            b.GenreId,
            b.Genre?.Name ?? ""
        )).ToList();
    }

    public async Task<(bool ok, string? error, Guid? id)> CreateAsync(BookCreateDto dto, CancellationToken ct)
    {
        if (!await _repo.AuthorExistsAsync(dto.AuthorId, ct))
            return (false, "AuthorId not found.", null);

        if (!await _repo.GenreExistsAsync(dto.GenreId, ct))
            return (false, "GenreId not found.", null);

        var entity = new Book
        {
            Title = dto.Title.Trim(),
            AuthorId = dto.AuthorId,
            GenreId = dto.GenreId
        };

        await _repo.AddAsync(entity, ct);
        await _uow.SaveChangesAsync(ct);
        return (true, null, entity.Id);
    }

    public async Task<(bool ok, string? error)> UpdateAsync(Guid id, BookUpdateDto dto, CancellationToken ct)
    {
        var entity = await _repo.GetByIdForWriteAsync(id, ct);
        if (entity is null) return (false, "Book not found.");

        if (!await _repo.AuthorExistsAsync(dto.AuthorId, ct))
            return (false, "AuthorId not found.");

        if (!await _repo.GenreExistsAsync(dto.GenreId, ct))
            return (false, "GenreId not found.");

        entity.Title = dto.Title.Trim();
        entity.AuthorId = dto.AuthorId;
        entity.GenreId = dto.GenreId;

        _repo.Update(entity);
        await _uow.SaveChangesAsync(ct);
        return (true, null);
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken ct)
    {
        var entity = await _repo.GetByIdForWriteAsync(id, ct);
        if (entity is null) return false;

        _repo.Remove(entity);
        await _uow.SaveChangesAsync(ct);
        return true;
    }
}
