
using CandidateSearch.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CandidateSearch.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CandidatesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CandidatesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/candidates
        // GET: api/candidates?minAge=22&maxAge=30
        [HttpGet]
        public async Task<IActionResult> GetCandidates(
            [FromQuery] int? minAge,
            [FromQuery] int? maxAge,
            [FromQuery] string? gender,
            [FromQuery] string? location,
            [FromQuery] string? education,
            [FromQuery] DateTime? fromDate,
            [FromQuery] DateTime? toDate,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string sortBy = "name",
            [FromQuery] string sortOrder = "asc")
        {
            if (minAge.HasValue && minAge.Value < 0)
                return BadRequest("Minimum age cannot be negative.");

            if (maxAge.HasValue && maxAge.Value < 0)
                return BadRequest("Maximum age cannot be negative.");

            if (minAge.HasValue && maxAge.HasValue &&
                minAge.Value > maxAge.Value)
                return BadRequest("Minimum age cannot exceed maximum age.");

            IQueryable<Candidate> query = _context.Candidates;

            if (minAge.HasValue)
                query = query.Where(c => c.Age >= minAge.Value);

            if (maxAge.HasValue)
                query = query.Where(c => c.Age <= maxAge.Value);
            if (!string.IsNullOrWhiteSpace(gender))
                query = query.Where(c => c.Gender.ToLower() == gender.ToLower());
            if (!string.IsNullOrWhiteSpace(location))
                query = query.Where(c => c.Location.ToLower() == location.ToLower());
            if (!string.IsNullOrWhiteSpace(education))
                query = query.Where(c => c.Education.ToLower() == education.ToLower());
            if (fromDate.HasValue)
{
    var startDate = DateTime.SpecifyKind(
        fromDate.Value.Date,
        DateTimeKind.Utc
    );

    query = query.Where(c => c.CreatedAt >= startDate);
}

if (toDate.HasValue)
{
    var endDate = DateTime.SpecifyKind(
        toDate.Value.Date.AddDays(1),
        DateTimeKind.Utc
    );

    query = query.Where(c => c.CreatedAt < endDate);
}

            // Sorting
query = sortBy.ToLower() switch
{
    "age" => sortOrder.ToLower() == "desc"
        ? query.OrderByDescending(c => c.Age)
        : query.OrderBy(c => c.Age),

    "experience" => sortOrder.ToLower() == "desc"
        ? query.OrderByDescending(c => c.Experience)
        : query.OrderBy(c => c.Experience),

    "name" => sortOrder.ToLower() == "desc"
        ? query.OrderByDescending(c => c.Name)
        : query.OrderBy(c => c.Name),

    _ => query.OrderBy(c => c.Name)
};

// Pagination
if (page < 1) page = 1;
if (pageSize < 1) pageSize = 10;
if (pageSize > 100) pageSize = 100;

var totalRecords = await query.CountAsync();

var candidates = await query
    .Skip((page - 1) * pageSize)
    .Take(pageSize)
    .ToListAsync();

return Ok(new
{
    TotalRecords = totalRecords,
    Page = page,
    PageSize = pageSize,
    TotalPages = (int)Math.Ceiling(totalRecords / (double)pageSize),
    Data = candidates
});
        }

        // GET: api/candidates/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetCandidate(int id)
        {
            var candidate = await _context.Candidates.FindAsync(id);

            if (candidate == null)
                return NotFound();

            return Ok(candidate);
        }

        // POST: api/candidates
        [HttpPost]
        public async Task<IActionResult> AddCandidate(Candidate candidate)
        {
            _context.Candidates.Add(candidate);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetCandidate),
                new { id = candidate.Id },
                candidate
            );
        }

        // DELETE: api/candidates/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCandidate(int id)
        {
            var candidate = await _context.Candidates.FindAsync(id);

            if (candidate == null)
                return NotFound();

            _context.Candidates.Remove(candidate);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
