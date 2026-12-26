const API_URL = import.meta.env.VITE_API_URL;

/**
 * Retry fetch with exponential backoff for cold starts
 * @param {Function} fetchFn - Function that returns a fetch promise
 * @param {number} maxRetries - Maximum number of retries (default 3)
 * @returns {Promise} Result of the fetch
 */
async function fetchWithRetry(fetchFn, maxRetries = 3) {
  let lastError;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fetchFn();
    } catch (error) {
      lastError = error;
      
      // If it's a network error (server not responding), retry with backoff
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        // Don't retry on the last attempt
        if (attempt < maxRetries - 1) {
          // Exponential backoff: 2s, 4s, 8s...
          const delayMs = Math.pow(2, attempt + 1) * 1000;
          console.log(`Server cold start detected. Retrying in ${delayMs / 1000}s... (attempt ${attempt + 1}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, delayMs));
          continue;
        }
      }
      
      // If it's not a network error, don't retry
      throw error;
    }
  }
  
  throw lastError;
}

/**
 * Fetch providers with optional filters
 * @param {Object} params - Query parameters { category?, search?, city? }
 * @param {AbortSignal} signal - Optional abort signal for cancellation
 * @returns {Promise<Array>} Array of provider objects
 */
export async function getProviders(params = {}, signal) {
  return fetchWithRetry(async () => {
    const queryParams = new URLSearchParams();
    
    if (params.category) {
      queryParams.append('category', params.category);
    }
    
    if (params.city) {
      queryParams.append('city', params.city);
    }
    
    if (params.search) {
      queryParams.append('search', params.search);
    }
    
    const url = `${API_URL}/api/providers${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    
    const response = await fetch(url, { signal });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch providers: ${response.status}`);
    }
    
    const data = await response.json();
    return data.data; // Extract the data array
  });
}

/**
 * Fetch all categories
 * @returns {Promise<Array>} Array of category strings
 */
export async function getCategories() {
  return fetchWithRetry(async () => {
    const url = `${API_URL}/api/categories`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.status}`);
    }
    
    const data = await response.json();
    return data.data; // Extract the data array
  });
}

/**
 * Fetch all cities
 * @returns {Promise<Array>} Array of city strings
 */
export async function getCities() {
  return fetchWithRetry(async () => {
    const url = `${API_URL}/api/cities`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch cities: ${response.status}`);
    }
    
    const data = await response.json();
    return data.data; // Extract the data array
  });
}
