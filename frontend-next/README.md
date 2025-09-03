# Mental Health Check-in App - Next.js Frontend

A modern React application built with Next.js for employee mood check-ins.

## Features

- ✅ **Authentication System**: Role-based authentication (Employee/Manager)
- ✅ **Check-in Form**: Submit mood ratings (1-5) with optional notes
- ✅ **Dashboard**: View average mood and mood distribution charts
- ✅ **Check-ins List**: Filterable list of all check-ins by user and date
- ✅ **Detail Pages**: Individual check-in detail views
- ✅ **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- ✅ **Real-time Updates**: Using SWR for efficient data fetching
- ✅ **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Fetching**: SWR (React Hooks for Remote Data Fetching)
- **State Management**: React Context API
- **Authentication**: In-memory authentication with localStorage persistence

## Project Structure

```
frontend-next/
├── src/
│   ├── app/
│   │   ├── checkin/[id]/
│   │   │   └── page.tsx          # Check-in detail page
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout with AuthProvider
│   │   └── page.tsx              # Main dashboard page
│   ├── components/
│   │   ├── CheckInForm.tsx       # Form for submitting check-ins
│   │   ├── CheckInsList.tsx      # List of check-ins with filters
│   │   ├── Dashboard.tsx         # Dashboard with statistics
│   │   └── Login.tsx             # Authentication component
│   └── contexts/
│       └── AuthContext.tsx       # Authentication context
├── .env.local                    # Environment variables (API URL)
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend-next
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Backend Integration

The frontend connects to a .NET backend API with the following endpoints:

- `GET /api/checkins` - Get all check-ins (with optional query params)
- `POST /api/checkins` - Create a new check-in
- `GET /api/checkins/{id}` - Get a specific check-in

#### API Response Structure
The backend returns data in a nested structure due to .NET serialization:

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

The frontend includes robust validation to handle this nested structure safely.

## Authentication

The app uses in-memory authentication with two roles:

- **Employee**: Can submit check-ins
- **Manager**: Can view all check-ins and dashboard statistics

Authentication state is persisted in localStorage.

## API Integration

The app uses SWR for efficient data fetching with:

- Automatic caching
- Real-time updates
- Error handling
- Loading states

## Features Overview

### Check-in Form
- Mood selection (1-5 scale with descriptive labels)
- Optional notes field
- User ID input
- Form validation

### Dashboard
- Average mood calculation
- Total check-ins count
- Mood distribution visualization
- Real-time statistics

### Check-ins List
- Filter by user ID
- Date range filtering
- Pagination support
- Links to detail pages

### Check-in Details
- Complete check-in information
- User details
- Formatted dates
- Visual mood indicators

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Environment Variables

The application uses environment variables for API configuration. A `.env.local` file is already configured:

```env
NEXT_PUBLIC_API_BASE=http://localhost:5199/api
```

#### Environment Variable Usage
- **Development**: `http://localhost:5199/api`

The frontend includes robust JSON validation to handle various API response formats and nested .NET serialization structures.

## Deployment

The app can be deployed to Vercel, Netlify, or any platform supporting Next.js:

```bash
npm run build
npm run start
```

## Contributing

1. Follow the existing code style
2. Use TypeScript for type safety
3. Add proper error handling
4. Test components thoroughly
5. Update documentation as needed

## License

This project is part of the CheckIn App system.