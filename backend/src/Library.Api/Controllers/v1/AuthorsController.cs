using Library.Api.Contracts;
using Library.Application.DTOs.Authors;
using Library.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace Library.Api.Controllers.v1;

[ApiController]
[Route("api/v{version:apiVersion}/authors")]
[ApiVersion("1.0")]
public class AuthorsController : ControllerBase
{
    private readonly AuthorsService _service;

    public AuthorsController(AuthorsService service) => _service = service;

    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<AuthorListItemDto>>>> List(CancellationToken ct)
    {
        var data = await _service.ListAsync(ct);
        return Ok(ApiResponse<List<AuthorListItemDto>>.Ok(
            data,
            traceId: HttpContext.TraceIdentifier
        ));
    }

    [HttpPost]
    public async Task<ActionResult<ApiResponse<object>>> Create(
        [FromBody] AuthorCreateDto dto,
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
        [FromBody] AuthorUpdateDto dto,
        CancellationToken ct)
    {
        var ok = await _service.UpdateAsync(id, dto, ct);
        if (!ok)
            return NotFound(ApiResponse<object>.Fail(
                "Author not found.",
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
                "Author not found.",
                HttpContext.TraceIdentifier
            ));

        return Ok(ApiResponse<object>.Ok(
            new { id },
            "Deleted.",
            HttpContext.TraceIdentifier
        ));
    }
}
