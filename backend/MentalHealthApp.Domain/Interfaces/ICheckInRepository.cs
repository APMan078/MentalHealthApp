using MentalHealthApp.Domain.Entities;

namespace MentalHealthApp.Domain.Interfaces
{
    public interface ICheckInRepository
    {
        Task<IEnumerable<CheckIn>> GetAllAsync();
        Task<CheckIn?> GetByIdAsync(int id);
        Task<IEnumerable<CheckIn>> GetByUserIdAsync(int userId);
        Task<IEnumerable<CheckIn>> GetFilteredAsync(int? userId = null, DateTime? from = null, DateTime? to = null);
        Task<int> GetTotalCountAsync(int? userId = null, DateTime? from = null, DateTime? to = null);
        Task<CheckIn> AddAsync(CheckIn checkIn);
        Task UpdateAsync(CheckIn checkIn);
        Task DeleteAsync(int id);
    }
}