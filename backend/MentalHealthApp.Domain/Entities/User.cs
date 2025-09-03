using MentalHealthApp.Domain.Common;
using MentalHealthApp.Domain.Enums;

namespace MentalHealthApp.Domain.Entities
{
    public class User : BaseEntity
    {
        public string Name { get; set; } = string.Empty;
        public UserRole Role { get; set; } = UserRole.Employee;

        public ICollection<CheckIn> CheckIns { get; set; } = new List<CheckIn>();
    }
}