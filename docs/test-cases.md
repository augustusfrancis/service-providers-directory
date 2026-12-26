# Test Cases - Service Providers Directory

## Test Environment
- **Browser**: Chrome (latest)
- **OS**: Windows 11
- **Frontend (Local)**: http://localhost:5173
- **Frontend (Production)**: https://service-providers-directory.vercel.app
- **Backend (Local)**: http://localhost:5000
- **Backend (Production)**: https://service-providers-directory.onrender.com
- **Database**: PostgreSQL (Neon Cloud - service_providers) with 10 seeded providers
- **Date**: December 26, 2026

---

## Test Cases

### TC01: Load all providers on page open

| Field | Details |
|-------|---------|
| **ID** | TC01 |
| **Title** | Load all providers on page open |
| **Type** | Positive |
| **Preconditions** | - API server running on port 5000<br>- Database has 10 providers<br>- Browser has no cached data (clear cache or use incognito) |
| **Steps** | 1. Open browser<br>2. Navigate to http://localhost:5173 (or https://service-providers-directory.vercel.app for production)<br>3. Wait for page to load completely |
| **Test Data** | None (default load) |
| **Expected Result** | - Loading spinner appears briefly<br>- 10 provider cards displayed in grid layout<br>- Each card shows: name, category, city, rating (with ⭐), price (with ₹), phone number (with 📞)<br>- No error message<br>- Search box, category dropdown, and city dropdown are visible and set to default ("All Categories", "All Cities") |
| **Actual Result** | ✅ PASSED<br>- Loading spinner appeared briefly (< 1 second)<br>- 10 provider cards displayed in grid layout<br>- Each card correctly shows: name, category (purple text), city (with 📍), rating (with ⭐), price (with ₹), phone number (with 📞 and copy button)<br>- No error messages<br>- Search box empty, category dropdown shows "All Categories", city dropdown shows "All Cities" |
| **Status** | Pass |

---

### TC02: Search by partial name in mixed case

| Field | Details |
|-------|---------|
| **ID** | TC02 |
| **Title** | Search by partial name in mixed case (case-insensitive) |
| **Type** | Positive |
| **Preconditions** | - Page loaded with all 10 providers visible<br>- Database contains 3 providers with "Demo" in name: "Demo Spark Electricals", "Demo Cool AC Care", "Demo Frost AC Works" |
| **Steps** | 1. Click on the search input field<br>2. Type "DeMo" (mixed case)<br>3. Wait 500ms for debounce<br>4. Observe results |
| **Test Data** | Search input: "DeMo" |
| **Expected Result** | - Loading spinner appears briefly after 500ms<br>- Exactly 3 provider cards displayed<br>- Cards shown: "Demo Spark Electricals", "Demo Cool AC Care", "Demo Frost AC Works"<br>- All three cards have "Demo" in their name<br>- Category and city dropdowns still show "All Categories" and "All Cities" |
| **Actual Result** | ✅ PASSED<br>- Loading spinner appeared briefly after typing stopped<br>- Exactly 3 provider cards displayed<br>- Cards shown: "Demo Spark Electricals" (Electrical, Kochi), "Demo Cool AC Care" (AC Repair, Thiruvananthapuram), "Demo Frost AC Works" (AC Repair, Thrissur)<br>- Search is case-insensitive (typed "DeMo", matched "Demo")<br>- Category and city dropdowns show "All Categories" and "All Cities" |
| **Status** | Pass |

---

### TC03: Filter by category

| Field | Details |
|-------|---------|
| **ID** | TC03 |
| **Title** | Filter providers by category and city |
| **Type** | Positive |
| **Preconditions** | - Page loaded with all 10 providers visible<br>- Database contains 2 providers in "Plumbing" category and 4 providers in "Kochi" city<br>- Search input is empty |
| **Steps** | 1. Click on the Category dropdown<br>2. Select "Plumbing" from the list<br>3. Wait for results to load (should show 2 Plumbing providers)<br>4. Click on the City dropdown<br>5. Select "Kochi" from the list<br>6. Wait for results to load |
| **Test Data** | Category: "Plumbing", City: "Kochi" |
| **Expected Result** | - Loading spinner appears briefly<br>- Exactly 1 provider card displayed after both filters applied<br>- Card shown: "Sample Pipe Works" (the only Plumbing provider in Kochi)<br>- Both filters remain set (dropdowns show "Plumbing" and "Kochi")<br>- Search input remains empty |
| **Actual Result** | ✅ PASSED<br>- Loading spinner appeared briefly after each filter selection<br>- After category filter: 2 Plumbing providers shown<br>- After city filter: Exactly 1 provider card displayed<br>- Card shown: "Sample Pipe Works" (Plumbing, Kochi, ⭐4.5, ₹300, 📞 9999900001)<br>- Both dropdowns show "Plumbing" and "Kochi"<br>- Search input is empty |
| **Status** | Pass |

---

### TC04: Combined search and category filter

| Field | Details |
|-------|---------|
| **ID** | TC04 |
| **Title** | Search and category filter work together |
| **Type** | Positive |
| **Preconditions** | - Page loaded<br>- Database contains "Sample Flow Plumbers" (category: Plumbing, name contains "flow") |
| **Steps** | 1. Click Category dropdown<br>2. Select "Plumbing"<br>3. Wait for results (should show 2 providers)<br>4. Click search input<br>5. Type "flow" (lowercase)<br>6. Wait 500ms for debounce<br>7. Observe results |
| **Test Data** | - Category: "Plumbing"<br>- Search: "flow" |
| **Expected Result** | - Loading spinner appears after typing<br>- Exactly 1 provider card displayed<br>- Card shown: "Sample Flow Plumbers"<br>- Card has category "Plumbing" and name contains "Flow"<br>- Both filters remain set (dropdown shows "Plumbing", input shows "flow") |
| **Actual Result** | ✅ PASSED<br>- Loading spinner appeared after typing<br>- Exactly 1 provider card displayed<br>- Card shown: "Sample Flow Plumbers" (Plumbing, Thiruvananthapuram, ⭐3.9, ₹280)<br>- Both filters working together (category="Plumbing" AND name contains "flow")<br>- Dropdown shows "Plumbing", search shows "flow" |
| **Status** | Pass |

---

### TC05: No results and API unavailable

| Field | Details |
|-------|---------|
| **ID** | TC05 |
| **Title** | Handle no results and API error gracefully |
| **Type** | Negative / Edge |
| **Preconditions** | - Page loaded with API running |
| **Steps** | **Part A - No Results:**<br>1. Clear search input and set category and city to "All Categories" and "All Cities"<br>2. Type "zzzzzzzz" in search<br>3. Wait 500ms<br>4. Observe result<br><br>**Part B - API Down:**<br>5. Stop the API server (close PowerShell window running npm start)<br>6. Refresh the page (F5)<br>7. Observe result |
| **Test Data** | - Search: "zzzzzzzz"<br>- API: stopped |
| **Expected Result** | **Part A:**<br>- Loading spinner appears<br>- Empty state message: "No providers found"<br>- No provider cards<br>- No error message<br><br>**Part B:**<br>- Loading spinner appears<br>- Error message: "⚠️ Failed to load providers. Please check if the server is running."<br>- No provider cards<br>- Red error box displayed |
| **Actual Result** | ✅ PASSED<br>**Part A (No Results):**<br>- Loading spinner appeared<br>- Empty state message displayed: "No providers found"<br>- No provider cards shown<br>- No error message<br><br>**Part B (API Down):**<br>- Loading spinner appeared<br>- Error message displayed: "⚠️ Failed to load providers. Please check if the server is running."<br>- Red error box with light red background<br>- No provider cards shown |
| **Status** | Pass |

---

## Test Execution Summary

| Total Tests | Passed | Failed | Pending |
|-------------|--------|--------|---------|
| 5 | 5 | 0 | 0 |

**Execution Date**: December 26, 2026

**Tester**: Manual testing performed by user, documented by AI Assistant

**Notes**: All 5 test cases passed successfully. All features working as expected.
