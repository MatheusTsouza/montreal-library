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
