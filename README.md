# Next.js Admin Dashboard

Admin dashboard for managing users and products. Built with Next.js, Zustand, and Material-UI.

## Setup

1. Install dependencies:
```bash
pnpm install
```

2. Run dev server:
```bash
pnpm dev
```

3. Open http://localhost:3000

## Features

- User management (browse, search, view details)
- Product management (browse, search, filter by category)
- Authentication with NextAuth
- Using Zustand for state management (simpler than Redux)

## Tech Stack

- Next.js 16
- React 19
- Zustand (state management)
- Material-UI
- TypeScript
- Tailwind CSS

## Caching

Client-side caching for 5 minutes to reduce API calls. Cache is stored in Zustand state.

## Project Structure

- `app/store/` - Zustand stores
- `app/components/` - Reusable components
- `app/dashboard/` - Dashboard pages
- `app/api/` - API routes
