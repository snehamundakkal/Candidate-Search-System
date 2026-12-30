
import { useEffect, useState } from 'react'
import './App.css'

type Candidate = {
  id: number
  name: string
  email: string
  role: string
  location: string
  age: number
  experience: number
  gender: string
  education: string
  createdAt: string
  lastLogin: string
}

type ApiResponse = {
  totalRecords: number
  page: number
  pageSize: number
  totalPages: number
  data: Candidate[]
}

function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [gender, setGender] = useState('')
  const [education, setEducation] = useState('')
  const [minAge, setMinAge] = useState('')
  const [maxAge, setMaxAge] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const [totalRecords, setTotalRecords] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [saved, setSaved] = useState<number[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch filtered candidates from backend
  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        setLoading(true)
        setError('')

        const params = new URLSearchParams()

        params.append('page', String(page))
        params.append('pageSize', String(pageSize))
        params.append('sortBy', sortBy)
        params.append('sortOrder', sortOrder)

        if (minAge) params.append('minAge', minAge)
        if (maxAge) params.append('maxAge', maxAge)
        if (gender) params.append('gender', gender)
        if (location) params.append('location', location)
        if (education) params.append('education', education)
        if (fromDate) params.append('fromDate', fromDate)
        if (toDate) params.append('toDate', toDate)

        const response = await fetch(
          'http://localhost:5151/api/candidates?' + params.toString()
        )

        if (!response.ok) {
          throw new Error('Unable to fetch candidates.')
        }

        const result: ApiResponse = await response.json()

        setCandidates(result.data)
        setTotalRecords(result.totalRecords)
        setTotalPages(result.totalPages)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Something went wrong.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchCandidates()
  }, [
    page,
    pageSize,
    minAge,
    maxAge,
    gender,
    location,
    education,
    fromDate,
    toDate,
    sortBy,
    sortOrder
  ])
  // Load saved candidates from PostgreSQL
useEffect(() => {
  const fetchSavedCandidates = async () => {
    try {
      const response = await fetch(
        'http://localhost:5151/api/SavedCandidates'
      )

      if (!response.ok) {
        throw new Error('Unable to load saved candidates')
      }

      const data = await response.json()

      setSaved(
        data.map((item: { candidateId: number }) => item.candidateId)
      )
    } catch (error) {
      console.error('Error loading saved candidates:', error)
    }
  }

  fetchSavedCandidates()
}, [])

  // Search within the currently loaded page
  const filteredCandidates = candidates.filter(candidate => {
    const term = search.trim().toLowerCase()

    return (
      candidate.name.toLowerCase().includes(term) ||
      candidate.role.toLowerCase().includes(term) ||
      candidate.email.toLowerCase().includes(term) ||
      candidate.location.toLowerCase().includes(term) ||
      candidate.education.toLowerCase().includes(term)
    )
  })

  const toggleSave = async (id: number) => {
  try {
    if (saved.includes(id)) {
      const response = await fetch(
        `http://localhost:5151/api/SavedCandidates/${id}`,
        { method: 'DELETE' }
      )

      if (!response.ok) throw new Error('Remove failed')

      setSaved(previous => previous.filter(item => item !== id))
    } else {
      const response = await fetch(
        `http://localhost:5151/api/SavedCandidates/${id}`,
        { method: 'POST' }
      )

      if (!response.ok) throw new Error('Save failed')

      setSaved(previous => [...previous, id])
    }
  } catch (error) {
    alert('Unable to update saved candidates. Please try again.')
  }
}

  const resetFilters = () => {
    setSearch('')
    setLocation('')
    setGender('')
    setEducation('')
    setMinAge('')
    setMaxAge('')
    setFromDate('')
    setToDate('')
    setSortBy('name')
    setSortOrder('asc')
    setPage(1)
  }

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="brand">Talent<span>Hub.</span></div>

        <p className="menu-label">MENU</p>

        <nav>
          <a className="active" href="#dashboard">▦ Dashboard</a>
          <a href="#candidates">♙ Candidates</a>
          <a href="#saved">♡ Saved Candidates</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="avatar">SN</div>
          <div>
            <strong>Recruiter</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      <main className="content" id="dashboard">

        <header className="topbar">
          <div>
            <h2>Candidate Dashboard</h2>
            <p>Manage and discover talented professionals.</p>
          </div>
          <div className="profile">SN</div>
        </header>

        <section className="welcome">
          <div>
            <p>WELCOME BACK 👋</p>
            <h1>Find your next great hire.</h1>
            <span>Search, discover and connect with the right talent.</span>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Candidates</span>
            <h2>{totalRecords}</h2>
            <small>Matching profiles</small>
          </div>

          <div className="stat-card">
            <span>Search Results</span>
            <h2>{filteredCandidates.length}</h2>
            <small>Current page results</small>
          </div>

          <div className="stat-card">
            <span>Saved Candidates</span>
            <h2>{saved.length}</h2>
            <small>Your shortlist</small>
          </div>
        </section>

        <section className="search-section" id="candidates">

          <div className="section-heading">
            <div>
              <h2>Find Candidates</h2>
              <p>Use advanced filters to find the right professional.</p>
            </div>
          </div>

          <div className="search-controls">
            <input
              type="text"
              placeholder="Search name, email or role..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </div>

          <h3>Advanced Filters</h3>

          <div className="search-controls">

            <input
              type="number"
              placeholder="Minimum age"
              value={minAge}
              onChange={event => {
                setMinAge(event.target.value)
                setPage(1)
              }}
            />

            <input
              type="number"
              placeholder="Maximum age"
              value={maxAge}
              onChange={event => {
                setMaxAge(event.target.value)
                setPage(1)
              }}
            />

            <select
              value={gender}
              onChange={event => {
                setGender(event.target.value)
                setPage(1)
              }}
            >
              <option value="">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={event => {
                setLocation(event.target.value)
                setPage(1)
              }}
            />

            <input
              type="text"
              placeholder="Education"
              value={education}
              onChange={event => {
                setEducation(event.target.value)
                setPage(1)
              }}
            />

            <label>
              From Date
              <input
                type="date"
                value={fromDate}
                onChange={event => {
                  setFromDate(event.target.value)
                  setPage(1)
                }}
              />
            </label>

            <label>
              To Date
              <input
                type="date"
                value={toDate}
                onChange={event => {
                  setToDate(event.target.value)
                  setPage(1)
                }}
              />
            </label>

          </div>

          <button className="save-btn" onClick={resetFilters}>
            Reset Filters
          </button>

          <div className="search-controls">

            <label>
              Sort By
              <select
                value={sortBy}
                onChange={event => {
                  setSortBy(event.target.value)
                  setPage(1)
                }}
              >
                <option value="name">Name</option>
                <option value="age">Age</option>
                <option value="experience">Experience</option>
              </select>
            </label>

            <label>
              Sort Order
              <select
                value={sortOrder}
                onChange={event => {
                  setSortOrder(event.target.value)
                  setPage(1)
                }}
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </label>

            <label>
              Candidates Per Page
              <select
                value={pageSize}
                onChange={event => {
                  setPageSize(Number(event.target.value))
                  setPage(1)
                }}
              >
                <option value={2}>2</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </label>

          </div>

          <div className="results-heading">
            <h3>Candidate Profiles</h3>
            <span>{totalRecords} results found</span>
          </div>

          {loading && (
            <div className="empty">
              <h3>Loading candidates...</h3>
            </div>
          )}

          {error && (
            <div className="empty">
              <h3>Unable to load candidates</h3>
              <p>{error}</p>
              <p>Check that your backend API is running.</p>
            </div>
          )}

          {!loading && !error && (
            <div className="candidate-list">

              {filteredCandidates.map(candidate => (
                <article className="candidate-card" key={candidate.id}>

                  <div className="candidate-avatar">
                    {candidate.name
                      .split(' ')
                      .map(part => part[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()}
                  </div>

                  <div className="candidate-info">
                    <h3>{candidate.name}</h3>
                    <p>{candidate.role}</p>

                    <div className="details">
                      <span>📍 {candidate.location}</span>
                      <span>💼 {candidate.experience} years</span>
                      <span>🎂 {candidate.age} years</span>
                    </div>

                    <div className="skills">
                      <span>{candidate.education}</span>
                      <span>{candidate.gender}</span>
                    </div>

                    <small>{candidate.email}</small>
                  </div>

                  <button
                    className={
                      saved.includes(candidate.id)
                        ? 'save-btn saved'
                        : 'save-btn'
                    }
                    onClick={() => toggleSave(candidate.id)}
                  >
                    {saved.includes(candidate.id) ? '♥ Saved' : '♡ Save'}
                  </button>

                </article>
              ))}

              {filteredCandidates.length === 0 && (
                <div className="empty">
                  <h3>No candidates found</h3>
                  <p>Try changing your search or filters.</p>
                </div>
              )}

            </div>
          )}

          {!loading && !error && (
            <div className="pagination">

              <button
                className="save-btn"
                disabled={page <= 1}
                onClick={() => setPage(previous => previous - 1)}
              >
                Previous
              </button>

              <span>
                Page {page} of {totalPages}
              </span>

              <button
                className="save-btn"
                disabled={page >= totalPages || totalPages === 0}
                onClick={() => setPage(previous => previous + 1)}
              >
                Next
              </button>

            </div>
          )}

        </section>

        <section className="search-section" id="saved">

          <div className="section-heading">
            <div>
              <h2>Saved Candidates</h2>
              <p>Your shortlisted professionals.</p>
            </div>
          </div>

          <div className="candidate-list">
            {candidates
              .filter(candidate => saved.includes(candidate.id))
              .map(candidate => (
                <article className="candidate-card" key={candidate.id}>
                  <div className="candidate-info">
                    <h3>{candidate.name}</h3>
                    <p>{candidate.role}</p>
                    <small>{candidate.email}</small>
                  </div>

                  <button
                    className="save-btn saved"
                    onClick={() => toggleSave(candidate.id)}
                  >
                    ♥ Remove
                  </button>
                </article>
              ))}

            {saved.length === 0 && (
              <div className="empty">
                <h3>No saved candidates yet</h3>
                <p>Save candidates to see them here.</p>
              </div>
            )}
          </div>

        </section>

      </main>
    </div>
  )
}

export default App