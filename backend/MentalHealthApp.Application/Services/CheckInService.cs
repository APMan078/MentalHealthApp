using MentalHealthApp.Application.DTOs;
using MentalHealthApp.Application.Interfaces;
using MentalHealthApp.Domain.Entities;
using MentalHealthApp.Domain.Interfaces;

namespace MentalHealthApp.Application.Services
{
    public class CheckInService : ICheckInService
    {
        private readonly ICheckInRepository _checkInRepository;
        private readonly IUserRepository _userRepository;

        public CheckInService(ICheckInRepository checkInRepository, IUserRepository userRepository)
        {
            _checkInRepository = checkInRepository;
            _userRepository = userRepository;
        }

        public async Task<CheckInsResponseDto> GetCheckInsAsync(int? userId = null, DateTime? from = null, DateTime? to = null, int page = 1, int pageSize = 10)
        {
            var totalCount = await _checkInRepository.GetTotalCountAsync(userId, from, to);
            var checkIns = await _checkInRepository.GetFilteredAsync(userId, from, to);

            // Apply pagination
            var paginatedCheckIns = checkIns
                .OrderByDescending(c => c.Date)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            // Convert to DTOs
            var checkInDtos = paginatedCheckIns.Select(c => new CheckInDto
            {
                Id = c.Id,
                UserId = c.UserId,
                Mood = c.Mood,
                Notes = c.Notes,
                Date = c.Date,
                User = c.User != null ? new UserDto
                {
                    Id = c.User.Id,
                    Name = c.User.Name,
                    Role = c.User.Role
                } : null
            });

            return new CheckInsResponseDto
            {
                Data = new Dictionary<string, object> { ["$values"] = checkInDtos },
                TotalCount = totalCount,
                Page = page,
                PageSize = pageSize
            };
        }

        public async Task<CheckInDto?> GetCheckInByIdAsync(int id)
        {
            var checkIn = await _checkInRepository.GetByIdAsync(id);
            if (checkIn == null) return null;

            return new CheckInDto
            {
                Id = checkIn.Id,
                UserId = checkIn.UserId,
                Mood = checkIn.Mood,
                Notes = checkIn.Notes,
                Date = checkIn.Date,
                User = checkIn.User != null ? new UserDto
                {
                    Id = checkIn.User.Id,
                    Name = checkIn.User.Name,
                    Role = checkIn.User.Role
                } : null
            };
        }

        public async Task<CheckInDto> CreateCheckInAsync(CheckInDto checkInDto)
        {
            // Validate user exists
            var user = await _userRepository.GetByIdAsync(checkInDto.UserId);
            if (user == null)
            {
                throw new ArgumentException("Invalid UserId");
            }

            var checkIn = new CheckIn
            {
                UserId = checkInDto.UserId,
                Mood = checkInDto.Mood,
                Notes = checkInDto.Notes,
                Date = checkInDto.Date
            };

            var createdCheckIn = await _checkInRepository.AddAsync(checkIn);

            return new CheckInDto
            {
                Id = createdCheckIn.Id,
                UserId = createdCheckIn.UserId,
                Mood = createdCheckIn.Mood,
                Notes = createdCheckIn.Notes,
                Date = createdCheckIn.Date,
                User = new UserDto
                {
                    Id = user.Id,
                    Name = user.Name,
                    Role = user.Role
                }
            };
        }

        public async Task UpdateCheckInAsync(int id, CheckInDto checkInDto)
        {
            var existingCheckIn = await _checkInRepository.GetByIdAsync(id);
            if (existingCheckIn == null)
            {
                throw new KeyNotFoundException("CheckIn not found");
            }

            // Validate user exists
            var user = await _userRepository.GetByIdAsync(checkInDto.UserId);
            if (user == null)
            {
                throw new ArgumentException("Invalid UserId");
            }

            existingCheckIn.UserId = checkInDto.UserId;
            existingCheckIn.Mood = checkInDto.Mood;
            existingCheckIn.Notes = checkInDto.Notes;
            existingCheckIn.Date = checkInDto.Date;

            await _checkInRepository.UpdateAsync(existingCheckIn);
        }

        public async Task DeleteCheckInAsync(int id)
        {
            await _checkInRepository.DeleteAsync(id);
        }
    }
}