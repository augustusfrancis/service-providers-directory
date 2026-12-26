# Bug Report - Service Providers Directory

---

## Bug #1: SQL Wildcard Characters Not Escaped in Search

### Title
Search input treats SQL wildcard characters (% and _) as wildcards instead of literal characters

### Environment
- **Browser**: Chrome (latest)
- **OS**: Windows 11
- **Frontend (Local)**: http://localhost:5173
- **Frontend (Production)**: https://service-providers-directory.vercel.app
- **Backend (Local)**: http://localhost:5000
- **Backend (Production)**: https://service-providers-directory.onrender.com
- **Database**: PostgreSQL (Neon Cloud - service_providers)
- **Date Reported**: December 26, 2026

### Severity
**Medium**

**Justification**: 
- Does not crash the application
- Does not expose sensitive data
- Affects search functionality and user experience
- Could return unexpected results for users searching for special characters
- Not a security vulnerability (parameterized queries prevent SQL injection)

### Priority
**Medium**

**Justification**:
- Uncommon use case (most users won't search for % or _)
- Workaround exists (users can search for other terms)
- Should be fixed before production deployment
- Not blocking other features

### Steps to Reproduce

1. Open http://localhost:5173 (or https://service-providers-directory.vercel.app for production) in browser
2. Wait for all 10 providers to load
3. Click on the search input field
4. Type `%` (percent sign) in the search box
5. Wait 500ms for debounce
6. Observe the results

**OR**

4. Type `_` (underscore) in the search box
5. Wait 500ms for debounce
6. Observe the results

### Test Data
- Search input: `%`
- Search input: `_`

### Expected Result
- When searching for `%`: Should show "No providers found" message (since no provider has a literal `%` character in their name or city)
- When searching for `_`: Should show "No providers found" message (since no provider has a literal `_` character in their name or city)
- The characters should be treated as literal search terms, not SQL wildcards

### Actual Result
- When searching for `%`: Returns all 10 providers
- When searching for `_`: Returns all 10 providers
- The `%` wildcard matches any sequence of characters in SQL ILIKE
- The `_` wildcard matches any single character in SQL ILIKE
- These are being interpreted as SQL wildcards instead of literal characters

### Root Cause
In `client/src/api.js`, the search parameter is passed directly to the API with:
```javascript
params.append('search', params.search);
```

In `server/src/routes/providers.js`, the search is used in an ILIKE query with wildcards added:
```javascript
params.push(`%${search}%`);
```

When a user types `%`, the query becomes:
```sql
WHERE (name ILIKE '%\%%' OR city ILIKE '%\%%')
```

However, the user's `%` is not escaped, so it acts as a wildcard instead of a literal character.

### Suggested Fix

**Option 1 (Recommended): Escape wildcards in the backend**

In `server/src/routes/providers.js`, escape the special characters before adding them to the query:

```javascript
// Add search filter if provided (name OR city, case-insensitive)
if (search) {
  // Escape SQL wildcards: % and _
  const escapedSearch = search.replace(/[%_]/g, '\\$&');
  conditions.push(`(name ILIKE $${params.length + 1} OR city ILIKE $${params.length + 1})`);
  params.push(`%${escapedSearch}%`);
}
```

**Option 2: Use a different matching approach**

Use PostgreSQL's `POSITION()` or `STRPOS()` functions which don't use wildcards:
```sql
WHERE (POSITION(LOWER($1) IN LOWER(name)) > 0 OR POSITION(LOWER($1) IN LOWER(city)) > 0)
```

**Recommended:** Option 1 is simpler and maintains the current ILIKE behavior while fixing the wildcard issue.

### Screenshots
*(Would include screenshot showing all 10 providers when searching for `%`)*

**Search for `%`:**
- Expected: "No providers found"
- Actual: All 10 provider cards displayed

**Search for `_`:**
- Expected: "No providers found"  
- Actual: All 10 provider cards displayed

### Impact
- **Users affected**: Any user searching for terms containing `%` or `_` characters
- **Frequency**: Low (uncommon search terms)
- **Data integrity**: Not affected (read-only operation)
- **Security**: Not a security issue (parameterized queries prevent SQL injection)

### Status
**FIXED** - Bug fixed and verified on December 26, 2026

**Fix Applied**: 
In `server/src/routes/providers.js`, added:
1. `trim()` to remove leading/trailing spaces
2. `.replace(/[%_]/g, '\\$&')` to escape SQL wildcards

**Retest Results**:
- ✅ Searching for `%` returns "No providers found" (correct)
- ✅ Searching for `_` returns "No providers found" (correct)
- ✅ Searching for ` demo ` (with spaces) returns 3 providers (correct)
- ✅ All existing functionality still works (TC01-TC05 still pass)

### Related Finding: Leading/Trailing Spaces

**Status**: **FIXED** - Spaces are now trimmed before search

**Retest**: Searching for ` demo ` (with spaces) correctly returns 3 providers

### Additional Notes
- The parameterized query approach correctly prevents SQL injection
- This is a usability issue, not a security vulnerability
- The bug only affects search results display, not data integrity
- Should be tested with both `%` and `_` after fix is applied
