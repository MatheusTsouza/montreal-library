using Library.Api.Contracts;
using Library.Application.DTOs.Books;
using Library.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace Library.Api.Controllers.v1;

[ApiController]
[Route("api/v{version:apiVersion}/books")]
[ApiVersion("1.0")]
public class BooksController : ControllerBase
{
    private readonly BooksService _service;

    public BooksController(BooksService service) => _service = service;

    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<BookListItemDto>>>> List(CancellationToken ct)
    {
        var data = await _service.ListAsync(ct);
        return Ok(ApiResponse<List<BookListItemDto>>.Ok(
            data,
            traceId: HttpContext.TraceIdentifier
        ));
    }

    [HttpPost]
    public async Task<ActionResult<ApiResponse<object>>> Create(
        [FromBody] BookCreateDto dto,
        CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(dto.Title))
            return BadRequest(ApiResponse<object>.Fail(
                "Title is required.",
                HttpContext.TraceIdentifier
            ));

        var (ok, error, id) = await _service.CreateAsync(dto, ct);
        if (!ok)
            return BadRequest(ApiResponse<object>.Fail(
                error ?? "Invalid data.",
                HttpContext.TraceIdentifier
            ));

        return Created(
            "",
            ApiResponse<object>.Ok(new { id }, "Created.", HttpContext.TraceIdentifier)
        );
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<ApiResponse<object>>> Update(
        Guid id,
        [FromBody] BookUpdateDto dto,
        CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(dto.Title))
            return BadRequest(ApiResponse<object>.Fail(
                "Title is required.",
                HttpContext.TraceIdentifier
            ));

        var (ok, error) = await _service.UpdateAsync(id, dto, ct);

        if (!ok && error == "Book not found.")
            return NotFound(ApiResponse<object>.Fail(
                error,
                HttpContext.TraceIdentifier
            ));

        if (!ok)
            return BadRequest(ApiResponse<object>.Fail(
                error ?? "Invalid data.",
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
                "Book not found.",
                HttpContext.TraceIdentifier
            ));

        return Ok(ApiResponse<object>.Ok(
            new { id },
            "Deleted.",
            HttpContext.TraceIdentifier
        ));
    }
}
