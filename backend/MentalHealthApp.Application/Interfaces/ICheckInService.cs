using MentalHealthApp.Application.DTOs;

namespace MentalHealthApp.Application.Interfaces
{
    public interface ICheckInService
    {
        Task<CheckInsResponseDto> GetCheckInsAsync(int? userId = null, DateTime? from = null, DateTime? to = null, int page = 1, int pageSize = 10);
        Task<CheckInDto?> GetCheckInByIdAsync(int id);
        Task<CheckInDto> CreateCheckInAsync(CheckInDto checkInDto);
        Task UpdateCheckInAsync(int id, CheckInDto checkInDto);
        Task DeleteCheckInAsync(int id);
    }
}