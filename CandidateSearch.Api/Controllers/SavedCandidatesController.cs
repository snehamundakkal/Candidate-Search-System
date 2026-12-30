
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CandidateSearch.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SavedCandidatesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SavedCandidatesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetSavedCandidates()
        {
            var saved = await _context.SavedCandidates
                .Include(s => s.Candidate)
                .ToListAsync();

            return Ok(saved);
        }

        [HttpPost("{candidateId}")]
        public async Task<IActionResult> SaveCandidate(int candidateId)
        {
            var candidate = await _context.Candidates.FindAsync(candidateId);

            if (candidate == null)
                return NotFound("Candidate not found.");

            var alreadySaved = await _context.SavedCandidates
                .AnyAsync(s => s.CandidateId == candidateId);

            if (alreadySaved)
                return BadRequest("Candidate is already saved.");

            var savedCandidate = new SavedCandidate
            {
                CandidateId = candidateId
            };

            _context.SavedCandidates.Add(savedCandidate);
            await _context.SaveChangesAsync();

            return Ok(savedCandidate);
        }

        [HttpDelete("{candidateId}")]
        public async Task<IActionResult> RemoveSavedCandidate(int candidateId)
        {
            var saved = await _context.SavedCandidates
                .FirstOrDefaultAsync(s => s.CandidateId == candidateId);

            if (saved == null)
                return NotFound("Saved candidate not found.");

            _context.SavedCandidates.Remove(saved);
            await _context.SaveChangesAsync();

            return Ok("Candidate removed from saved list.");
        }
    }
}
