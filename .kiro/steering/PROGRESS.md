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
  - Created schema.sql: providers table with SERIAL id, VARCHAR fields, NUMERIC rating (0-5 check), INTEGER price_from (non-negative check)
  - Created seed.sql: 10 sample providers from providers.csv
  - Created count_by_city.sql: GROUP BY query with provider_count alias, ordered DESC
  - Verified: COUNT(*) = 10, city counts correct (Kochi 4, Thiruvananthapuram 3, Kozhikode 2, Thrissur 1)
  - Tested idempotency: re-running schema + seed still gives 10 rows

## Next
- Backend: Set up database connection in db.js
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

## Open Problems
- None yet
