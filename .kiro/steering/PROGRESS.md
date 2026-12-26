# Development Progress

## Done
- Created project structure with all empty files and folders
- Created .gitignore with node_modules and .env
- Set up client with Vite + React (193 packages installed)
- Initialized server with npm
- Installed server dependencies: express, pg, cors, dotenv (82 packages)
- Moved project rules to .kiro/steering/project-rules.md
- Relocated PROGRESS.md to .kiro/steering/
- **Phase 1 Completed: Database and SQL**
  - Created local PostgreSQL database: service_providers
  - Created schema.sql: providers table with SERIAL id, VARCHAR fields, NUMERIC rating (0-5 check), INTEGER price_from (non-negative check), phone VARCHAR(10)
  - Created seed.sql: 10 sample providers from providers.csv with fake phone numbers (9999900001-10)
  - Created count_by_city.sql: GROUP BY query with provider_count alias, ordered DESC
  - Verified: COUNT(*) = 10, city counts correct (Kochi 4, Thiruvananthapuram 3, Kozhikode 2, Thrissur 1)
  - Tested idempotency: re-running schema + seed still gives 10 rows
- **Phase 2 Completed: API**
  - Created server/.env with DATABASE_URL and PORT
  - Created server/.env.example with variable names only
  - Created db.js: pg Pool with connection string from env
  - Created index.js: Express app with CORS, JSON middleware, 404 handler, error handler
  - Created routes/providers.js: GET /api/providers with optional category and search filters
  - Added GET /api/categories: returns distinct categories from database
  - Implemented parameterized queries with dynamic WHERE clause building
  - Category filter: exact match (e.g., ?category=Plumbing)
  - Search filter: ILIKE on name OR city with % wildcards (case-insensitive)
  - Both filters work together with AND logic
  - All endpoints tested and verified:
    - /api/providers → 10 providers
    - ?category=Plumbing → 2 providers
    - ?search=demo → 3 providers
    - ?category=Plumbing&search=flow → 1 provider
    - ?search=zzzz → empty array (200 status)
    - /api/categories → 6 categories
    - /api/unknown → 404 with JSON error
  - Server running on PORT 5000 with package.json scripts
- **Phase 3 Completed: React Frontend**
  - Cleaned up Vite starter files (removed App.css, assets folder)
  - Created client/.env with VITE_API_URL=http://localhost:5000
  - Created client/.env.example with variable name only
  - Created components/ProviderCard.jsx: displays name, category, city, rating, price
  - Created components/SearchBar.jsx: controlled input with label
  - Created components/CategoryFilter.jsx: controlled select with "All Categories" option
  - Created api.js: getProviders() and getCategories() functions using fetch
  - Implemented App.jsx with state management (providers, categories, search, category, loading, error)
  - Three UI states: loading spinner, error message, empty state ("No providers found")
  - Search and category filters work together through API
  - Debouncing: 500ms delay before API call (setTimeout)
  - Request cancellation: AbortController cancels outdated requests
  - Responsive CSS Grid layout: auto-fill with minmax(280px, 1fr)
  - Mobile-responsive: single column at 640px, filters stack at 768px, optimized for 360px
  - Accessible: labels with htmlFor, keyboard navigation works
  - Vite dev server running on http://localhost:5173

## Next
- Phase 4: Testing
  - Write 5 manual test cases in docs/test-cases.md
- Backend: Create /api/providers route with search and category filtering
- Backend: Create /api/categories route
- Frontend: Build components (SearchBar, CategoryFilter, ProviderCard)
- Frontend: Connect to API and display data
- Testing: Write 5 manual test cases
- Testing: Create 1 bug report

## Decisions
- Using Vite for React (modern, fast)
- Plain JavaScript (no TypeScript, as per requirements)
- PostgreSQL with pg driver and raw SQL (no ORM)
- CommonJS for server (type: "commonjs" in package.json)
- Local PostgreSQL database named service_providers
- Database credentials: localhost:5432, user postgres
- Rating stored as NUMERIC(2,1) with CHECK constraint for 0-5 range
- price_from as INTEGER (whole rupees) with non-negative check
- Phone numbers: fake 10-digit numbers starting with 9999 (clearly not real)
- API structure: /api/providers for providers, /api/categories for categories (not nested)
- Parameterized queries using $1, $2 placeholders (SQL injection protection)
- ILIKE for case-insensitive search with % wildcards
- Dynamic WHERE clause building: array of conditions joined with AND
- Empty results return 200 with empty array (not 404)
- Error responses: 404 for unknown routes, 500 for server errors (safe messages only)

## Open Problems
- None yet
