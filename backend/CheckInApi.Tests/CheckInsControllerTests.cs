using CheckInApi.Controllers;
using CheckInApi.Data;
using CheckInApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CheckInApi.Tests;

public class CheckInsControllerTests
{
    private AppDbContext GetInMemoryDbContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    [Fact]
    public async Task PostCheckIn_ValidData_ReturnsCreatedResult()
    {
        // Arrange
        var context = GetInMemoryDbContext();
        var controller = new CheckInsController(context);

        var user = new User { Id = 1, Name = "Test User", Role = "employee" };
        context.Users.Add(user);
        await context.SaveChangesAsync();

        var checkIn = new CheckIn
        {
            UserId = 1,
            Mood = 4,
            Notes = "Test note",
            Date = DateTime.UtcNow
        };

        // Act
        var result = await controller.PostCheckIn(checkIn);

        // Assert
        var createdResult = Assert.IsType<CreatedAtActionResult>(result.Result);
        var returnValue = Assert.IsType<CheckIn>(createdResult.Value);
        Assert.Equal(4, returnValue.Mood);
    }

    [Fact]
    public async Task PostCheckIn_InvalidUserId_ReturnsBadRequest()
    {
        // Arrange
        var context = GetInMemoryDbContext();
        var controller = new CheckInsController(context);

        var checkIn = new CheckIn
        {
            UserId = 999, // Non-existent user
            Mood = 4,
            Notes = "Test note",
            Date = DateTime.UtcNow
        };

        // Act
        var result = await controller.PostCheckIn(checkIn);

        // Assert
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(result.Result);
        Assert.Equal("Invalid UserId", badRequestResult.Value);
    }

    [Fact]
    public async Task GetCheckIns_ReturnsCheckIns()
    {
        // Arrange
        var context = GetInMemoryDbContext();
        var controller = new CheckInsController(context);

        var user = new User { Id = 1, Name = "Test User", Role = "employee" };
        var checkIn = new CheckIn { Id = 1, UserId = 1, Mood = 5, Notes = "Great!", Date = DateTime.UtcNow };
        context.Users.Add(user);
        context.CheckIns.Add(checkIn);
        await context.SaveChangesAsync();

        // Act
        var result = await controller.GetCheckIns();

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        var returnValue = okResult.Value as dynamic;
        Assert.NotNull(returnValue);
        Assert.Equal(1, returnValue.TotalCount);
    }
}
