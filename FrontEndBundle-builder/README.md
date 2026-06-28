# Wyze Bundle Builder

A professional, production-ready frontend and backend implementation for a Bundle Builder experience, matching provided Figma designs pixel-perfectly. 

## Features

- **Pixel-Perfect UI:** Implements the Figma design perfectly, honoring layout, typography, borders, and shadows.
- **Responsive Design:** A fully responsive two-column layout tailored for both desktop and mobile devices.
- **Dynamic Content:** Fetches live data from a local Node.js API, handling various product configurations like variants and pricing rules.
- **State Management:** Preserves user selection state (quantities, variants) across reloads using `localStorage`.
- **Derived State Patterns:** Uses precise derivation using `useMemo` for review panels and pricing, removing synchronization errors found in decoupled state tracking.
- **Variant Tracking:** Robust tracking isolating counts for specific color variants using the `useBundleBuilder` custom hook.

## Architecture

- **Feature-Based Architecture:** Organized for scalability. Features like `bundle-builder` and `review-panel` hold their own domain-specific logic.
- **Clean Architecture & Separation of Concerns:** Logic is extracted into Custom Hooks (`useBundleBuilder`, `useProducts`), separating UI representation from data access and state logic.

## Technologies Used

### Frontend (`FrontEndBundle-builder`)
- **React 19 & TypeScript:** For type safety, modern concurrent rendering, and clean development.
- **Tailwind CSS:** For semantic tokens, rapid pixel-perfect alignment, and an easily scalable design system.
- **TanStack Query (React Query):** Handling asynchronous data fetching, caching, and server-state lifecycle elegantly. We chose React Query over Redux for its specialized handling of network state, preventing boilerplate.
- **Vite:** Next-generation frontend tooling for rapid HMR and optimized builds.
- **Axios:** Streamlined and interceptor-capable HTTP client.

### Backend (`BackendBundle-builder`) - Bonus Requirement
- **Node.js + Express:** A minimal REST API providing mock data endpoints. 
- **TypeScript:** Ensuring type-checking across both backend and frontend.

## Trade-offs & Engineering Decisions

1. **State Management:** Instead of Redux or Zustand, I built a `useBundleBuilder` custom hook to manage client-side selections. Since React Query easily manages remote data, client state is purely derived from selections and synced to `localStorage`. This prevents over-engineering and keeps the bundle lightweight.
2. **Component Granularity:** `ProductCard` manages its own active variant state for the selector, but hoists the actual selected quantity state to `BundleBuilder` to aggregate data for the `ReviewPanel`.
3. **Data Fetching:** Mapped to separate endpoints (`/cameras`, `/sensors`, etc.) instead of a monolithic response to emulate a real-world microservices or granular REST environment, ensuring frontend hooks load data efficiently as needed.

## Setup and Running Locally

### Backend
1. Navigate to the backend folder: `cd BackendBundle-builder`
2. Install dependencies: `npm install`
3. Seed the database: `npm run seed` (This populates MongoDB with initial products)
4. Start the server: `npm run dev`
   - Runs locally at `http://localhost:5000`

### Frontend
1. Navigate to the frontend folder: `cd FrontEndBundle-builder`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
