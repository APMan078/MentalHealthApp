namespace MentalHealthApp.Application.DTOs
{
    public class CheckInsResponseDto
    {
        public Dictionary<string, object> Data { get; set; } = new();
        public int TotalCount { get; set; }
        public int Page { get; set; }
        public int PageSize { get; set; }
    }
}