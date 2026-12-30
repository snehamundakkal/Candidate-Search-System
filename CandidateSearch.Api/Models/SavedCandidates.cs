using CandidateSearch.Api.Models;

public class SavedCandidate
{
    public int Id { get; set; }

    public int CandidateId { get; set; }

    public Candidate? Candidate { get; set; }

    public DateTime SavedAt { get; set; } = DateTime.UtcNow;
}