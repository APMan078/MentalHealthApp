using MentalHealthApp.Domain.Entities;
using MentalHealthApp.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace MentalHealthApp.Infrastructure.Repositories
{
    public class CheckInRepository : ICheckInRepository
    {
        private readonly Persistence.AppDbContext _context;

        public CheckInRepository(Persistence.AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<CheckIn>> GetAllAsync()
        {
            return await _context.CheckIns.Include(c => c.User).ToListAsync();
        }

        public async Task<CheckIn?> GetByIdAsync(int id)
        {
            return await _context.CheckIns.Include(c => c.User).FirstOrDefaultAsync(c => c.Id == id);
        }

        public async Task<IEnumerable<CheckIn>> GetByUserIdAsync(int userId)
        {
            return await _context.CheckIns.Include(c => c.User).Where(c => c.UserId == userId).ToListAsync();
        }

        public async Task<IEnumerable<CheckIn>> GetFilteredAsync(int? userId = null, DateTime? from = null, DateTime? to = null)
        {
            var query = _context.CheckIns.Include(c => c.User).AsQueryable();

            if (userId.HasValue)
            {
                query = query.Where(c => c.UserId == userId.Value);
            }

            if (from.HasValue)
            {
                query = query.Where(c => c.Date >= from.Value);
            }

            if (to.HasValue)
            {
                query = query.Where(c => c.Date <= to.Value);
            }

            return await query.ToListAsync();
        }

        public async Task<int> GetTotalCountAsync(int? userId = null, DateTime? from = null, DateTime? to = null)
        {
            var query = _context.CheckIns.AsQueryable();

            if (userId.HasValue)
            {
                query = query.Where(c => c.UserId == userId.Value);
            }

            if (from.HasValue)
            {
                query = query.Where(c => c.Date >= from.Value);
            }

            if (to.HasValue)
            {
                query = query.Where(c => c.Date <= to.Value);
            }

            return await query.CountAsync();
        }

        public async Task<CheckIn> AddAsync(CheckIn checkIn)
        {
            _context.CheckIns.Add(checkIn);
            await _context.SaveChangesAsync();
            return checkIn;
        }

        public async Task UpdateAsync(CheckIn checkIn)
        {
            _context.Entry(checkIn).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var checkIn = await _context.CheckIns.FindAsync(id);
            if (checkIn != null)
            {
                _context.CheckIns.Remove(checkIn);
                await _context.SaveChangesAsync();
            }
        }
    }
}