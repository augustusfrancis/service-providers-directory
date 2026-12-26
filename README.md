# Service Providers Directory

A full-stack web application for browsing and searching local service providers (plumbers, electricians, cleaners, etc.) with real-time filtering by category, city, and search terms.

## 🌟 Live Demo

- **Frontend**: [https://service-providers-directory.vercel.app](https://service-providers-directory.vercel.app)
- **Backend API**: [https://service-providers-directory.onrender.com](https://service-providers-directory.onrender.com)

## 📋 What It Does

This application helps users quickly find service providers in their area by:
- Displaying provider cards with name, category, city, rating, pricing, and phone number
- Filtering by category (Plumbing, Electrical, Cleaning, etc.)
- Filtering by city (Kochi, Thiruvananthapuram, Kozhikode, Thrissur)
- Searching by provider name or city (case-insensitive)
- Combining multiple filters together
- One-click phone number copying
- Responsive design for mobile and desktop

**Example Use Case**: A user in Kochi needs a plumber. They select "Kochi" from the city filter and "Plumbing" from the category filter to see matching providers with ratings and pricing.

## 🛠️ Tech Stack

### Frontend
- **React 19.3.1** - UI library
- **Vite 8.4.5** - Build tool and dev server
- **Plain CSS** - Styling (no CSS frameworks)
- **Google Fonts (Roboto)** - Typography

### Backend
- **Node.js** - Runtime environment
- **Express 5.3.0** - Web framework
- **pg 8.23.1** - PostgreSQL driver
- **cors 2.8.6** - Cross-origin resource sharing
- **dotenv 18.0.10** - Environment variables

### Database
- **PostgreSQL** - Relational database
- **Raw SQL** - No ORM (direct queries with parameterized statements)

### Deployment
- **Frontend**: Vercel
- **Backend**: Render
- **Database**: Neon (PostgreSQL cloud)

## 📊 Database Schema

### `providers` Table

| Column      | Type           | Constraints                    | Description                    |
|-------------|----------------|--------------------------------|--------------------------------|
| id          | SERIAL         | PRIMARY KEY                    | Auto-incrementing ID           |
| name        | VARCHAR(100)   | NOT NULL                       | Provider name                  |
| category    | VARCHAR(50)    | NOT NULL                       | Service category               |
| city        | VARCHAR(50)    | NOT NULL                       | City location                  |
| rating      | NUMERIC(2,1)   | CHECK (rating >= 0 AND <= 5)   | Rating from 0.0 to 5.0         |
| price_from  | INTEGER        | CHECK (price_from >= 0)        | Starting price in rupees       |
| phone       | VARCHAR(10)    | NOT NULL                       | Contact phone number           |

**SQL Schema**: See `database/schema.sql`

## 📦 Sample Data

The application uses 10 sample providers across 4 cities and 6 categories:

| Name                     | Category   | City                  | Rating | Price (₹) | Phone      |
|--------------------------|------------|-----------------------|--------|-----------|------------|
| Sample Pipe Works        | Plumbing   | Kochi                 | 4.5    | 300       | 9999900001 |
| Demo Spark Electricals   | Electrical | Kochi                 | 4.2    | 250       | 9999900002 |
| TestClean Home Services  | Cleaning   | Kochi                 | 4.8    | 500       | 9999900003 |
| Example Motor Garage     | Mechanic   | Kochi                 | 4.0    | 400       | 9999900004 |
| Sample Flow Plumbers     | Plumbing   | Thiruvananthapuram    | 3.9    | 280       | 9999900005 |
| Demo Cool AC Care        | AC Repair  | Thiruvananthapuram    | 4.6    | 450       | 9999900006 |
| Test Bright Painters     | Painting   | Thiruvananthapuram    | 4.1    | 600       | 9999900007 |
| Example Volt Services    | Electrical | Kozhikode             | 4.4    | 270       | 9999900008 |
| Sample Shine Cleaners    | Cleaning   | Kozhikode             | 4.3    | 350       | 9999900009 |
| Demo Frost AC Works      | AC Repair  | Thrissur              | 4.7    | 500       | 9999900010 |

**Note**: All data is fictional for demonstration purposes. Phone numbers use the 9999 prefix to ensure they are not real.

**SQL Seed Data**: See `database/seed.sql`

## 🏗️ Project Structure

```
service-providers-directory/
├── client/                      # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── CityFilter.jsx
│   │   │   └── ProviderCard.jsx
│   │   ├── App.jsx              # Main application component
│   │   ├── api.js               # API client functions
│   │   ├── main.jsx             # React entry point
│   │   └── index.css            # Global styles
│   ├── index.html
│   ├── package.json
│   ├── .env                     # VITE_API_URL (not in Git)
│   └── .env.example
├── server/                      # Express backend
│   ├── src/
│   │   ├── routes/
│   │   │   └── providers.js     # Provider routes
│   │   ├── db.js                # Database connection pool
│   │   └── index.js             # Express app setup
│   ├── package.json
│   ├── .env                     # DATABASE_URL, PORT, CLIENT_URL (not in Git)
│   └── .env.example
├── database/
│   ├── schema.sql               # Database schema
│   ├── seed.sql                 # Sample data
│   ├── count_by_city.sql        # SQL query example
│   └── providers.csv            # Raw data
├── docs/
│   ├── test-cases.md            # Manual test cases
│   ├── bug-report.md            # Bug documentation
│   └── screenshots/             # Postman screenshots
├── PROGRESS.md
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **PostgreSQL** (v14 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/augustusfrancis/service-providers-directory.git
   cd service-providers-directory
   ```

2. **Set up the database**

   Create a PostgreSQL database:
   ```bash
   psql -U postgres
   CREATE DATABASE service_providers;
   \c service_providers
   ```

   Run the schema and seed files:
   ```bash
   psql -U postgres -d service_providers -f database/schema.sql
   psql -U postgres -d service_providers -f database/seed.sql
   ```

   Verify data:
   ```bash
   psql -U postgres -d service_providers -f database/count_by_city.sql
   ```
   Expected output: Kochi (4), Thiruvananthapuram (3), Kozhikode (2), Thrissur (1)

3. **Set up the backend**

   Navigate to the server directory and install dependencies:
   ```bash
   cd server
   npm install
   ```

   This will install:
   - express (^5.3.0)
   - pg (^8.23.1)
   - cors (^2.8.6)
   - dotenv (^18.0.10)

   Create `.env` file in `server/` directory:
   ```env
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/service_providers
   PORT=5000
   CLIENT_URL=http://localhost:5173
   ```

4. **Set up the frontend**

   Navigate to the client directory and install dependencies:
   ```bash
   cd ../client
   npm install
   ```

   This will install:
   - react (^19.3.1)
   - react-dom (^19.3.1)
   - vite (^8.4.5)
   - And other dev dependencies

   Create `.env` file in `client/` directory:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

### Running the Application

**Start the backend** (in `server/` directory):
```bash
npm start
```
Backend runs on http://localhost:5000

**Start the frontend** (in `client/` directory):
```bash
npm run dev
```
Frontend runs on http://localhost:5173

**Access the application**:
Open http://localhost:5173 in your browser

## 🔌 API Endpoints

### Base URL
- Local: `http://localhost:5000`
- Production: `https://service-providers-directory.onrender.com`

### Endpoints

| Method | Endpoint          | Query Parameters                   | Description                        |
|--------|-------------------|------------------------------------|------------------------------------|
| GET    | `/api/providers`  | `category`, `city`, `search`       | Get providers with optional filters|
| GET    | `/api/categories` | None                               | Get all distinct categories        |
| GET    | `/api/cities`     | None                               | Get all distinct cities            |

### Example Requests

**Get all providers:**
```
GET /api/providers
```

**Filter by category:**
```
GET /api/providers?category=Plumbing
```

**Filter by city:**
```
GET /api/providers?city=Kochi
```

**Search by name or city:**
```
GET /api/providers?search=demo
```

**Combine filters:**
```
GET /api/providers?category=Plumbing&city=Kochi&search=sample
```

**Response Format:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Sample Pipe Works",
      "category": "Plumbing",
      "city": "Kochi",
      "rating": "4.5",
      "price_from": 300,
      "phone": "9999900001"
    }
  ]
}
```

## ✨ Features

### Frontend Features
- **Responsive Design**: Works on desktop, tablet, and mobile (down to 360px width)
- **Real-time Search**: 500ms debounce for optimal performance
- **Request Cancellation**: Uses AbortController to cancel outdated requests
- **Multiple Filters**: Category, city, and search work together
- **Loading States**: Spinner while fetching data
- **Error Handling**: User-friendly error messages
- **Empty State**: Clear message when no results found
- **Phone Copy**: One-click copy to clipboard with visual feedback
- **Professional Icons**: Custom SVG icons in brand color (#E9CA48)

### Backend Features
- **Parameterized Queries**: SQL injection protection
- **SQL Wildcard Escaping**: Treats `%` and `_` as literal characters
- **Input Trimming**: Removes leading/trailing spaces
- **CORS Configuration**: Accepts requests from configured client URL
- **Error Handling**: 404 for unknown routes, 500 for server errors
- **Connection Pooling**: Efficient database connections
- **Environment Variables**: Secure configuration

### Security
- ✅ Parameterized SQL queries (no SQL injection)
- ✅ Input validation and sanitization
- ✅ CORS configured for specific origin
- ✅ Environment variables for secrets
- ✅ No sensitive data in Git (.env in .gitignore)

## 🧪 Testing

### Manual Test Cases
See `docs/test-cases.md` for 5 comprehensive test cases covering:
- Initial page load
- Search functionality (case-insensitive)
- Category and city filters
- Combined filters
- Error and empty states

**Test Execution**: All 5 tests passed ✅

### Bug Reports
See `docs/bug-report.md` for documented bugs and fixes:
- SQL wildcard escaping issue (FIXED)
- Leading/trailing spaces handling (FIXED)

### Postman Collection
See `docs/screenshots/` for API endpoint tests with 11 requests validated.

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- **Desktop**: 1200px+ (3-column filter layout, multi-column card grid)
- **Tablet**: 768px-1199px (single-column filters, 2-column cards)
- **Mobile**: 360px-767px (single-column layout throughout)

## 🎨 Design Choices

**Color Scheme**:
- Primary: Gold (#E9CA48) - Brand color
- Background: Light gold gradient
- Cards: White for contrast and readability
- Text: Dark gray (#333) and charcoal (#2c3e50)

**Typography**:
- Font: Roboto (Google Fonts)
- Weights: 700 (headings), 500 (provider names), 400 (body text)

**Icons**:
- Custom SVG icons for location, phone, copy, and rating
- All icons in brand gold color

## 🐛 Known Issues

None at this time. See `docs/bug-report.md` for resolved issues.

## 📝 Future Enhancements

- Add pagination for large datasets
- Implement provider detail pages
- Add sorting options (by rating, price)
- Include distance calculation from user location
- Add user reviews and ratings
- Implement booking/contact forms
- Add admin panel for managing providers

## 👨‍💻 Author

**Augustus Francis**
- GitHub: [@augustusfrancis](https://github.com/augustusfrancis)

## 📄 License

This project is for educational and demonstration purposes.

## 🙏 Acknowledgments

- Built as a skill assessment task for GetMyServ Full-Stack Developer Intern position
- Icons inspired by Material Design
- Deployed on free tiers of Vercel, Render, and Neon

---

**Last Updated**: December 26, 2026
