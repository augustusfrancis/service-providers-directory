const API_URL = import.meta.env.VITE_API_URL;

/**
 * Fetch providers with optional filters
 * @param {Object} params - Query parameters { category?, search?, city? }
 * @param {AbortSignal} signal - Optional abort signal for cancellation
 * @returns {Promise<Array>} Array of provider objects
 */
export async function getProviders(params = {}, signal) {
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
}

/**
 * Fetch all categories
 * @returns {Promise<Array>} Array of category strings
 */
export async function getCategories() {
  const url = `${API_URL}/api/categories`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status}`);
  }
  
  const data = await response.json();
  return data.data; // Extract the data array
}

/**
 * Fetch all cities
 * @returns {Promise<Array>} Array of city strings
 */
export async function getCities() {
  const url = `${API_URL}/api/cities`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch cities: ${response.status}`);
  }
  
  const data = await response.json();
  return data.data; // Extract the data array
}
