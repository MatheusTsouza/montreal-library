using Library.Application.DTOs.Genres;
using Library.Application.Interfaces;
using Library.Domain.Entities;

namespace Library.Application.Services;

public class GenresService
{
    private readonly IGenresRepository _repo;
    private readonly IUnitOfWork _uow;

    public GenresService(IGenresRepository repo, IUnitOfWork uow)
    {
        _repo = repo;
        _uow = uow;
    }

    public async Task<List<GenreListItemDto>> ListAsync(CancellationToken ct)
    {
        var genres = await _repo.ListAsync(ct);
        var result = new List<GenreListItemDto>();

        foreach (var g in genres)
        {
            var count = await _repo.BooksCountAsync(g.Id, ct);
            result.Add(new GenreListItemDto(g.Id, g.Name, count));
        }

        return result;
    }

    public async Task<Guid> CreateAsync(GenreCreateDto dto, CancellationToken ct)
    {
        var entity = new Genre { Name = dto.Name.Trim() };
        await _repo.AddAsync(entity, ct);
        await _uow.SaveChangesAsync(ct);
        return entity.Id;
    }

    public async Task<bool> UpdateAsync(Guid id, GenreUpdateDto dto, CancellationToken ct)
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
