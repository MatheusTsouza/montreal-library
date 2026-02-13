using FluentAssertions;
using Library.Application.DTOs.Authors;
using Library.Application.Interfaces;
using Library.Application.Services;
using Library.Domain.Entities;
using Moq;

namespace Library.Tests;

public class AuthorsServiceTests
{
    [Fact]
    public async Task CreateAsync_Should_Save_And_Return_Id()
    {
        var repo = new Mock<IAuthorsRepository>();
        var uow = new Mock<IUnitOfWork>();

        Author? captured = null;
        repo.Setup(r => r.AddAsync(It.IsAny<Author>(), It.IsAny<CancellationToken>()))
            .Callback<Author, CancellationToken>((a, _) => captured = a)
            .Returns(Task.CompletedTask);

        uow.Setup(x => x.SaveChangesAsync(It.IsAny<CancellationToken>()))
            .ReturnsAsync(1);

        var service = new AuthorsService(repo.Object, uow.Object);
        var id = await service.CreateAsync(
            new AuthorCreateDto("  Tolkien  "),
            CancellationToken.None
        );

        captured.Should().NotBeNull();
        captured!.Name.Should().Be("Tolkien");
        id.Should().NotBe(Guid.Empty);
        uow.Verify(
            x => x.SaveChangesAsync(It.IsAny<CancellationToken>()),
            Times.Once
        );
    }
}
