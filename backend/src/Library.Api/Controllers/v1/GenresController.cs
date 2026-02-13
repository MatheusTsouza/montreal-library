using Library.Api.Contracts;
using Library.Application.DTOs.Genres;
using Library.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace Library.Api.Controllers.v1;

[ApiController]
[Route("api/v{version:apiVersion}/genres")]
[ApiVersion("1.0")]
public class GenresController : ControllerBase
{
    private readonly GenresService _service;

    public GenresController(GenresService service) => _service = service;

    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<GenreListItemDto>>>> List(CancellationToken ct)
    {
        var data = await _service.ListAsync(ct);
        return Ok(ApiResponse<List<GenreListItemDto>>.Ok(
            data,
            traceId: HttpContext.TraceIdentifier
        ));
    }

    [HttpPost]
    public async Task<ActionResult<ApiResponse<object>>> Create(
        [FromBody] GenreCreateDto dto,
        CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(dto.Name))
            return BadRequest(ApiResponse<object>.Fail(
                "Name is required.",
                HttpContext.TraceIdentifier
            ));

        var id = await _service.CreateAsync(dto, ct);
        return Created(
            "",
            ApiResponse<object>.Ok(new { id }, "Created.", HttpContext.TraceIdentifier)
        );
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<ApiResponse<object>>> Update(
        Guid id,
        [FromBody] GenreUpdateDto dto,
        CancellationToken ct)
    {
        var ok = await _service.UpdateAsync(id, dto, ct);
        if (!ok)
            return NotFound(ApiResponse<object>.Fail(
                "Genre not found.",
                HttpContext.TraceIdentifier
            ));

        return Ok(ApiResponse<object>.Ok(
            new { id },
            "Updated.",
            HttpContext.TraceIdentifier
        ));
    }

    [HttpDelete("{id:guid}")]
    public async Task<ActionResult<ApiResponse<object>>> Delete(Guid id, CancellationToken ct)
    {
        var ok = await _service.DeleteAsync(id, ct);
        if (!ok)
            return NotFound(ApiResponse<object>.Fail(
                "Genre not found.",
                HttpContext.TraceIdentifier
            ));

        return Ok(ApiResponse<object>.Ok(
            new { id },
            "Deleted.",
            HttpContext.TraceIdentifier
        ));
    }
}
