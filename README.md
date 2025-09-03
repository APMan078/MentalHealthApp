# Mental Health Check-In Application

A modern full-stack web application for daily mood check-ins with user authentication, dashboard analytics, and comprehensive API.

## Features

### Backend (.NET 9 + Clean Architecture)
- **Clean Architecture**: Domain-Driven Design with separate layers (Domain, Application, Infrastructure, WebApi)
- **REST API**: Full CRUD operations for check-ins with comprehensive error handling
- **Authentication**: Role-based authentication (Employee/Manager) with Basic Auth
- **Database**: SQLite with Entity Framework Core and code-first migrations
- **Pagination & Filtering**: Advanced filtering by user, date range, and pagination
- **Seed Data**: Pre-populated database with sample users and check-ins
- **Unit Tests**: Comprehensive test coverage with xUnit

### Frontend (Next.js 14 + TypeScript)
- **Modern Framework**: Next.js 14 with App Router and TypeScript
- **Responsive UI**: Mobile-friendly interface with Tailwind CSS
- **Real-time Updates**: SWR for efficient data fetching and caching
- **Authentication**: In-memory authentication with localStorage persistence
- **Dashboard**: Interactive charts showing mood distribution and statistics
- **Advanced Filtering**: Filter check-ins by user ID and date range
- **Configurable API**: Environment-based API URL configuration

## Tech Stack

### Backend
- **Framework**: .NET 9.0
- **Architecture**: Clean Architecture (CQRS pattern)
- **ORM**: Entity Framework Core 9.0
- **Database**: SQLite
- **Testing**: xUnit, Moq
- **API**: ASP.NET Core Web API

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Fetching**: SWR (React Hooks for Remote Data Fetching)
- **State Management**: React Context API

## Setup Instructions

### Prerequisites
- **Backend**: .NET 9.0 SDK
- **Frontend**: Node.js 18+ and npm/yarn
- **Database**: SQLite (included with .NET)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Restore packages:
   ```bash
   dotnet restore
   ```

3. Install EF Core tools (if not already installed):
   ```bash
   dotnet tool install --global dotnet-ef
   ```

4. Run database migrations:
   ```bash
   dotnet ef database update --project MentalHealthApp.Infrastructure --startup-project MentalHealthApp.WebApi
   ```

5. Run the API:
   ```bash
   dotnet run --project MentalHealthApp.WebApi
   ```

The API will be available at `http://localhost:5199` (configured in `appsettings.json`).

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend-next
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure API URL (optional - already configured):
   ```bash
   # Edit .env.local if needed
   NEXT_PUBLIC_API_BASE=http://localhost:5199/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Authentication

The application uses Basic Authentication with the following credentials:

- **Employee**: username `employee`, password `password`
- **Manager**: username `manager`, password `password`

Authentication state is persisted in localStorage for the frontend session.

## API Endpoints

### Check-Ins
- `GET /api/checkins` - List check-ins with filtering and pagination
  - Query parameters: `userId`, `from`, `to`, `page`, `pageSize`
- `GET /api/checkins/{id}` - Get specific check-in by ID
- `POST /api/checkins` - Create new check-in
- `PUT /api/checkins/{id}` - Update existing check-in
- `DELETE /api/checkins/{id}` - Delete check-in

### Request/Response Format
The API returns data in a nested structure due to .NET serialization:
```json
{
  "data": {
    "$values": {
      "$values": [
        // Array of check-in objects
      ]
    }
  },
  "totalCount": 5,
  "page": 1,
  "pageSize": 10
}
```

## Database Schema

### Users Table
- `Id` (int, Primary Key)
- `Name` (string)
- `Role` (UserRole enum: Employee/Manager)

### CheckIns Table
- `Id` (int, Primary Key)
- `UserId` (int, Foreign Key)
- `Mood` (int, 1-5 scale)
- `Notes` (string, optional)
- `Date` (DateTime)

## Running Tests

### Backend Tests
```bash
cd backend
dotnet test CheckInApi.Tests/CheckInApi.Tests.csproj
```

### Frontend Tests
```bash
cd frontend-next
npm test
```

## Project Structure

```
CheckInApp/
├── backend/
│   ├── MentalHealthApp.sln
│   ├── MentalHealthApp.Domain/
│   │   ├── Entities/          # Domain entities (User, CheckIn)
│   │   ├── Enums/            # Domain enums (UserRole)
│   │   ├── Interfaces/       # Repository interfaces
│   │   └── Common/           # BaseEntity, common classes
│   ├── MentalHealthApp.Application/
│   │   ├── Services/         # Business logic (CheckInService)
│   │   ├── DTOs/            # Data transfer objects
│   │   └── Interfaces/      # Service interfaces
│   ├── MentalHealthApp.Infrastructure/
│   │   ├── Persistence/     # DbContext, migrations
│   │   └── Repositories/    # Repository implementations
│   ├── MentalHealthApp.WebApi/
│   │   ├── Controllers/     # API controllers
│   │   ├── Program.cs       # Application entry point
│   │   └── appsettings.json # Configuration
│   └── CheckInApi.Tests/    # Unit tests
├── frontend-next/
│   ├── src/
│   │   ├── app/             # Next.js app router pages
│   │   │   ├── checkin/[id]/ # Dynamic check-in detail page
│   │   │   ├── layout.tsx    # Root layout with AuthProvider
│   │   │   └── page.tsx      # Main dashboard page
│   │   ├── components/       # React components
│   │   │   ├── CheckInForm.tsx   # Form for submitting check-ins
│   │   │   ├── CheckInsList.tsx  # List with filtering
│   │   │   ├── Dashboard.tsx     # Statistics dashboard
│   │   │   └── Login.tsx         # Authentication component
│   │   └── contexts/         # React contexts
│   │       └── AuthContext.tsx   # Authentication context
│   ├── .env.local           # Environment variables
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.ts
│   └── tsconfig.json
└── README.md
```

## Development

### Database Migrations
To create and apply new migrations:

```bash
# Create migration
dotnet ef migrations add MigrationName --project MentalHealthApp.Infrastructure --startup-project MentalHealthApp.WebApi

# Apply migration
dotnet ef database update --project MentalHealthApp.Infrastructure --startup-project MentalHealthApp.WebApi
```

### Environment Configuration
The frontend supports different environments through `.env.local`:

```env
# Development
NEXT_PUBLIC_API_BASE=http://localhost:5199/api

## Deployment

### Backend Deployment
The .NET API can be deployed to:
- Azure App Service
- AWS Elastic Beanstalk
- Docker containers
- IIS/Windows Server

### Frontend Deployment
The Next.js app can be deployed to:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Docker containers

## Contributing

1. Follow the existing code structure and naming conventions
2. Add comprehensive error handling
3. Write unit tests for new features
4. Update documentation for API changes
5. Test both backend and frontend thoroughly

## License

This project is part of the Mental Health Check-In Application system.