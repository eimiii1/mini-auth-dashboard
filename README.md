# Mini Auth Dashboard

A full-stack authentication dashboard built with Next.js, MongoDB, and JWT.

## Features

- User registration with bcrypt password hashing
- Secure login with JWT and httpOnly cookies
- Protected dashboard pages (auth checks)
- User logout functionality
- Email validation and duplicate user prevention

## Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT, bcrypt
- **Security**: httpOnly cookies, input validation with Zod

## Getting Started

### Prerequisites
- Node.js
- MongoDB URI

### Installation
```bash
git clone <repo-url>
cd mini-auth-dashboard
npm install
```

### Environment Variables

Create a `.env.local` file:
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
```

### Run
```bash
pnpm dev
```

Visit `http://localhost:3000`

## Usage

1. Register at `/register`
2. Login at `/login`
3. Access protected `/dashboard`
4. Click "Sign Out" to logout

## API Routes

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/check` - Verify token
- `GET /api/dashboard` - Get user dashboard data