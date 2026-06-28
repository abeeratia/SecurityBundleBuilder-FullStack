# Bundle Builder Frontend

This is a React-based bundle builder feature designed to match a provided Figma design. It allows users to select cameras, sensors, accessories, and plans to build their custom home security system.

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Running the Project

1. **Backend Setup** (MongoDB required)
   ```bash
   cd BackendBundle-builder
   npm install
   npm run seed    # Populates the MongoDB database with initial product data
   npm run dev     # Starts the backend API server on port 5000
   ```

2. **Frontend Setup**
   ```bash
   cd FrontEndBundle-builder
   npm install
   npm run dev     # Starts the Vite development server
   ```

## Clean Code & Refactoring Notes

The codebase has been refactored to adhere to Clean Code principles, ensuring maintainability, readability, and a robust architecture. 

### 1. Component Reusability
- **`BundleBuilder.tsx`**: Abstracted the redundant, copy-pasted Accordion sections into a configuration-driven `steps` array. The UI is now rendered via a `.map()` function, making it trivial to add or modify bundle steps in the future without duplicating JSX.
- **`ReviewItem.tsx`**: Extracted the rendering logic for individual cart items inside the `ReviewPanel` into its own reusable component.

### 2. State Management & `localStorage`
- **`useLocalStorage` Hook**: Abstracted the local storage logic out of the main bundle builder hook. This adheres to the Single Responsibility Principle, cleanly separating generic persistence logic from business logic.
- **`useBundleBuilder` Hook**: Now uses `useLocalStorage` for clean state initialization and synchronization, and exports focused `updateQuantity` and `getQuantity` actions. 

### 3. Separation of Concerns & Logic
- **`useProductVariant` Hook**: Extracted the complex logic regarding whether a product has variants, tracking the active variant state, and evaluating variant-specific quantities out of the `ProductCard` UI component. The component now focuses purely on presentation.
- **Interfaces**: All TypeScript interfaces (`ProductCardProps`, `AccordionItemProps`, `Product`, `Variant`, etc.) have been moved to a centralized `src/types/index.ts` file to ensure a single source of truth and avoid inline type clutter.

### 4. Variant Logic & Database Schema Tradeoffs
- **Variant Images**: The original setup fetched product variants from a MongoDB backend. Initially, the backend Mongoose schema did not include an `image` field for the variants, causing the frontend to silently strip the custom images and fallback to generic CSS-drawn color circles. This was identified and fixed by updating `models.ts` in the backend and reseeding the database (`npm run seed`), allowing the frontend to dynamically render the SVG variant buttons.

### Future Improvements
- Implement global state management (e.g., Redux Toolkit or Zustand) if the application scales further and prop-drilling or context re-renders become a bottleneck.
- Add comprehensive unit tests using Vitest and React Testing Library for the custom hooks (`useProductVariant`, `useBundleBuilder`, `useLocalStorage`).
