namespace MentalHealthApp.Application.DTOs
{
    public class CheckInDto
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public int Mood { get; set; }
        public string? Notes { get; set; }
        public DateTime Date { get; set; }
        public UserDto? User { get; set; }
    }
}