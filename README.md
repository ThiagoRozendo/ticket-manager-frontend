# Ticket Manager Frontend

Frontend application for the Ticket Manager system built with Next.js, TypeScript, and Tailwind CSS.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running

## Installation

```bash
npm install
```

## Configuration

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Running the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

The application will be available at `http://localhost:3001`

## Features

### Users Management
- **List Users**: View all registered users
- **Create User**: Add new users to the system
- **Edit User**: Update user information
- **Delete User**: Remove users from the system

### Tickets Management
- **List Tickets**: View all event tickets with show details
- **Create Ticket**: Create tickets for events and assign to users
- **Edit Ticket**: Update ticket information
- **Delete Ticket**: Remove tickets from the system
- **User Association**: Each ticket is linked to a user

## API Integration

The frontend communicates with the NestJS backend API. Make sure the backend is running before starting the frontend application.

Default API endpoint: `http://localhost:3000`