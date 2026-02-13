using Library.Application.DTOs.Authors;
using Library.Application.Interfaces;
using Library.Domain.Entities;

namespace Library.Application.Services;

public class AuthorsService
{
    private readonly IAuthorsRepository _repo;
    private readonly IUnitOfWork _uow;

    public AuthorsService(IAuthorsRepository repo, IUnitOfWork uow)
    {
        _repo = repo;
        _uow = uow;
    }

    public async Task<List<AuthorListItemDto>> ListAsync(CancellationToken ct)
    {
        var authors = await _repo.ListAsync(ct);
        var result = new List<AuthorListItemDto>();

        foreach (var a in authors)
        {
            var count = await _repo.BooksCountAsync(a.Id, ct);
            result.Add(new AuthorListItemDto(a.Id, a.Name, count));
        }

        return result;
    }

    public async Task<Guid> CreateAsync(AuthorCreateDto dto, CancellationToken ct)
    {
        var entity = new Author { Name = dto.Name.Trim() };
        await _repo.AddAsync(entity, ct);
        await _uow.SaveChangesAsync(ct);
        return entity.Id;
    }

    public async Task<bool> UpdateAsync(Guid id, AuthorUpdateDto dto, CancellationToken ct)
    {
        var entity = await _repo.GetByIdForWriteAsync(id, ct);
        if (entity is null) return false;

        entity.Name = dto.Name.Trim();
        _repo.Update(entity);
        await _uow.SaveChangesAsync(ct);
        return true;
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