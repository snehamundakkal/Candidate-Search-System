# Candidate Search System

A full-stack Candidate Search Application developed using ASP.NET Core Web API, React, TypeScript, and PostgreSQL. The application helps recruiters search, filter, manage, and save candidate profiles through a user-friendly dashboard.

## Features

- View candidate profiles.
- Search candidates by name, email, role, location, and education.
- Filter candidates by location and age.
- Save and remove shortlisted candidates.
- Store candidate and saved-candidate information in PostgreSQL.
- RESTful API integration between frontend and backend.
- Responsive recruiter dashboard.

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- CSS

**Backend**
- ASP.NET Core Web API
- C#
- Entity Framework Core

**Database**
- PostgreSQL

**Tools**
- Visual Studio Code
- Git and GitHub
- pgAdmin
- Swagger

## Project Structure

```text
Candidate-Search-System/
│
├── CandidateSearch.Api/
│   ├── Controllers/
│   ├── Data/
│   ├── Migrations/
│   ├── Models/
│   ├── Program.cs
│   └── appsettings.json
│
├── candidate-search-ui/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
│
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/snehamundakkal/Candidate-Search-System.git
cd Candidate-Search-System
```

### 2. Configure the database

- Install PostgreSQL.
- Create a database named `CandidateSearchDB`.
- Configure the PostgreSQL connection string in the backend configuration.
- Add your database password locally. Do not commit passwords or secrets to GitHub.

### 3. Run the backend

```bash
cd CandidateSearch.Api
dotnet restore
dotnet ef database update
dotnet run --urls http://localhost:5151
```

Swagger API documentation:

`http://localhost:5151/swagger`

### 4. Run the frontend

Open another terminal:

```bash
cd candidate-search-ui
npm install
npm run dev -- --port 5173
```

Open the application:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/candidates` | Retrieve candidates |
| GET | `/api/candidates/{id}` | Retrieve a candidate |
| POST | `/api/candidates` | Add a candidate |
| DELETE | `/api/candidates/{id}` | Delete a candidate |
| GET | `/api/savedcandidates` | Retrieve saved candidates |

## Future Improvements

- JWT-based authentication.
- Advanced candidate filtering and sorting.
- Role-based access control.
- Multi-tenant support.
- Improved pagination and performance.

## Author

**Sneha Nair**

GitHub: https://github.com/snehamundakkal

---

*Developed as a full-stack Candidate Search Engineering Assessment project.*
