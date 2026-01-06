# Help Study Abroad - Frontend Technical Assessment

A modern admin dashboard built with Next.js, Material-UI (MUI), Zustand, and NextAuth, integrating with the DummyJSON REST API.

## Features

- **Authentication**: Secure login using NextAuth with DummyJSON auth API
- **Users Management**: Browse, search, and view detailed user information
- **Products Management**: Browse, search, filter by category, and view detailed product information
- **Responsive Design**: Fully responsive UI using Material-UI components
- **State Management**: Efficient state management with Zustand
- **Performance Optimized**: Client-side caching, React.memo, useCallback, and useMemo optimizations

## Tech Stack

- **Next.js 16**: React framework with App Router
- **React 19**: UI library
- **Material-UI (MUI)**: Component library
- **Zustand**: State management
- **NextAuth**: Authentication
- **TypeScript**: Type safety
- **DummyJSON API**: Backend data source

## Why Zustand?

Zustand was chosen for state management because:

1. **Simplicity**: Minimal API with less boilerplate compared to Redux
2. **Small Footprint**: Lightweight (~1KB gzipped) for better performance
3. **Built-in Async Actions**: Handles async operations naturally without middleware
4. **Better for Small-Medium Apps**: Provides all needed features without Redux complexity
5. **TypeScript Support**: Excellent TypeScript support out of the box
6. **Persistence**: Built-in localStorage persistence middleware

## Caching Strategy

The application implements client-side caching to improve performance:

- **Cache Storage**: Data is cached in Zustand state with a TTL (Time To Live) of 5 minutes
- **Cache Keys**: Based on query parameters (limit, skip, category, id) to ensure data consistency
- **Benefits**: 
  - Reduces unnecessary API calls
  - Faster response times for recently viewed data
  - Lower server load
  - Better user experience

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd assignment
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-change-in-production
```

**Note**: For production, use a strong random secret. You can generate one using:
```bash
openssl rand -base64 32
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Login Credentials

Use DummyJSON test credentials:
- **Username**: `emilys`
- **Password**: `emilyspass`

Or any other valid DummyJSON user credentials.

## Project Structure

```
app/
├── api/
│   └── auth/
│       └── [...nextauth]/     # NextAuth API routes
├── components/
│   ├── common/                 # Reusable components
│   ├── products/               # Product-related components
│   └── users/                  # User-related components
├── dashboard/
│   ├── layout.tsx              # Dashboard layout with sidebar
│   ├── page.tsx                # Dashboard home
│   ├── products/               # Products pages
│   └── users/                  # Users pages
├── login/
│   └── page.tsx                # Login page
├── providers/                  # React providers (Theme, Auth)
├── store/                      # Zustand stores
│   ├── authStore.ts            # Authentication state
│   ├── productsStore.ts        # Products state
│   └── usersStore.ts           # Users state
├── types/                      # TypeScript type definitions
└── lib/                        # Utility functions and hooks
```

## Available Scripts

- `pnpm dev`: Start development server
- `pnpm build`: Build for production
- `pnpm start`: Start production server
- `pnpm lint`: Run ESLint

## Performance Optimizations

1. **React.memo**: Used on ProductCard and UserCard components to prevent unnecessary re-renders
2. **useCallback**: Used for event handlers to maintain referential equality
3. **useMemo**: Used for computed values like totalPages
4. **Client-Side Caching**: 5-minute TTL cache for API responses
5. **API-Side Pagination**: Uses limit and skip parameters instead of loading all data

## API Endpoints Used

### Authentication
- `POST https://dummyjson.com/auth/login`

### Users
- `GET https://dummyjson.com/users?limit=10&skip=0`
- `GET https://dummyjson.com/users/search?q=...`
- `GET https://dummyjson.com/users/{id}`

### Products
- `GET https://dummyjson.com/products?limit=10&skip=0`
- `GET https://dummyjson.com/products/search?q=...`
- `GET https://dummyjson.com/products/category/{category}`
- `GET https://dummyjson.com/products/{id}`
- `GET https://dummyjson.com/products/categories`

## Features Implementation

### ✅ Part 1: Frontend Development

- ✅ **Authentication (1a)**: NextAuth integration with DummyJSON API, token stored in Zustand
- ✅ **Users List + Single User View (1b)**: Pagination, search, and detailed user view
- ✅ **Products List + Single Product View (1c)**: Pagination, search, category filter, and detailed product view

### ✅ Part 2: State Management

- ✅ Zustand stores for auth, users, and products
- ✅ Async actions for API calls
- ✅ Comments explaining Zustand choice

### ✅ Part 3: UI/UX & Optimization

- ✅ Material-UI components throughout
- ✅ Responsive layouts for all pages
- ✅ React.memo, useCallback, useMemo optimizations
- ✅ Client-side caching with comments explaining strategy

## Deployment

1. Build the project:
```bash
pnpm build
```

2. Set environment variables in your hosting platform:
   - `NEXTAUTH_URL`: Your production URL
   - `NEXTAUTH_SECRET`: A strong random secret

3. Deploy to your preferred platform (Vercel, Netlify, etc.)

## License

This project was created for a technical assessment.
