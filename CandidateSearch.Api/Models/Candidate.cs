
namespace CandidateSearch.Api.Models
{
    public class Candidate
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string Role { get; set; } = string.Empty;

        public string Location { get; set; } = string.Empty;

        public int Age { get; set; }

        public int Experience { get; set; }

        public string Gender { get; set; } = string.Empty;

        public string Education { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? LastLogin { get; set; }
    }
}
