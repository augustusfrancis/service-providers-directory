import { useState, useEffect } from 'react';
import ProviderCard from './components/ProviderCard';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import CityFilter from './components/CityFilter';
import { getProviders, getCategories, getCities } from './api';

function App() {
  const [providers, setProviders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [city, setCity] = useState('');

  // Fetch categories on mount
  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    }
    
    fetchCategories();
  }, []);

  // Fetch cities on mount
  useEffect(() => {
    async function fetchCities() {
      try {
        const data = await getCities();
        setCities(data);
      } catch (error) {
        console.error('Error fetching cities:', error);
      }
    }
    
    fetchCities();
  }, []);

  // Fetch providers whenever search, category, or city changes
  useEffect(() => {
    const controller = new AbortController();
    
    // Debounce: delay the API call by 500ms
    const timeoutId = setTimeout(() => {
      async function fetchData() {
        try {
          setLoading(true);
          setError(null);
          const data = await getProviders({ search, category, city }, controller.signal);
          setProviders(data);
        } catch (error) {
          // Don't show error if request was aborted
          if (error.name === 'AbortError') {
            console.log('Request cancelled');
            return;
          }
          console.error('Error fetching providers:', error);
          setError('Failed to load providers. Please check if the server is running.');
        } finally {
          setLoading(false);
        }
      }
      
      fetchData();
    }, 500);
    
    // Cleanup: cancel the request and clear timeout when dependencies change
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [search, category, city]);

  return (
    <div className="app">
      <header>
        <h1>Service Providers Directory</h1>
      </header>
      <main>
        <div className="filters">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter 
            value={category} 
            onChange={setCategory} 
            categories={categories} 
          />
          <CityFilter 
            value={city} 
            onChange={setCity} 
            cities={cities} 
          />
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading providers...</p>
          </div>
        )}
        
        {error && (
          <div className="error">
            <p>⚠️ {error}</p>
          </div>
        )}
        
        {!loading && !error && providers.length === 0 && (
          <div className="empty">
            <p>No providers found</p>
          </div>
        )}
        
        {!loading && !error && providers.length > 0 && (
          <div className="providers-grid">
            {providers.map(provider => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
