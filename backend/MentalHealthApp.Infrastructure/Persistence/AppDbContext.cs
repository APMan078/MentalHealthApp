using MentalHealthApp.Domain.Entities;
using MentalHealthApp.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace MentalHealthApp.Infrastructure.Persistence
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<CheckIn> CheckIns { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<CheckIn>()
                .HasOne(c => c.User)
                .WithMany(u => u.CheckIns)
                .HasForeignKey(c => c.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<User>().HasData(
                new User { Id = 1, Name = "John Doe", Role = UserRole.Employee },
                new User { Id = 2, Name = "Jane Smith", Role = UserRole.Manager },
                new User { Id = 3, Name = "Bob Johnson", Role = UserRole.Employee }
            );

            modelBuilder.Entity<CheckIn>().HasData(
                new CheckIn { Id = 1, UserId = 1, Mood = 4, Notes = "Great day!", Date = new DateTime(2023, 1, 1, 10, 0, 0, DateTimeKind.Utc) },
                new CheckIn { Id = 2, UserId = 2, Mood = 3, Notes = "Okay day", Date = new DateTime(2023, 1, 1, 11, 0, 0, DateTimeKind.Utc) },
                new CheckIn { Id = 3, UserId = 1, Mood = 5, Notes = "Excellent!", Date = new DateTime(2023, 1, 2, 10, 0, 0, DateTimeKind.Utc) }
            );
        }
    }
}