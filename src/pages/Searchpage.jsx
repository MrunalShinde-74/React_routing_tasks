import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

const API_URL = 'https://test.api.vspireinnovations.com/courses?limited=true';

const Search = () => {
  // useRef to focus input from button click
  const inputRef = useRef(null);

  // Query parameters for persistence on refresh
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('query') || '';
  
  // Local state for search input
  const [searchTerm, setSearchTerm] = useState(initialQuery);

  // Build URL with query parameter if search term exists
  const fetchUrl = searchTerm 
    ? `${API_URL}&search=${encodeURIComponent(searchTerm)}`
    : API_URL;

  // Fetch with 500ms delay (debounce)
  const { data, loading, error, status, refetch } = useFetch(fetchUrl, 500);

  // Handle input change and update URL params
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Save to query parameters (persists on refresh)
    if (value) {
      setSearchParams({ query: value });
    } else {
      setSearchParams({});
    }
  };

  // Handle focus button click
  const handleFocusInput = () => {
    inputRef.current?.focus();
  };

  // Handle clear search
  const handleClear = () => {
    setSearchTerm('');
    setSearchParams({});
    inputRef.current?.focus();
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Search Courses</h2>
      
      {/* Search input with useRef */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={handleSearchChange}
          style={{
            padding: '10px',
            fontSize: '16px',
            flex: 1,
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
        />
        <button onClick={handleFocusInput} style={{ padding: '10px 15px' }}>
          Focus Input
        </button>
        <button onClick={handleClear} style={{ padding: '10px 15px' }}>
          Clear
        </button>
      </div>

      {/* Display current search */}
      {searchTerm && (
        <p style={{ color: '#666', marginBottom: '15px' }}>
          Searching for: <strong>{searchTerm}</strong>
        </p>
      )}

      {/* Loading state */}
      {loading && <p style={{ color: '#0066cc' }}>🔄 Loading courses...</p>}

      {/* Error state */}
      {error && (
        <div style={{ color: '#cc0000', marginBottom: '15px' }}>
          <p>❌ Error: {error?.message || String(error)}</p>
          <p style={{ fontSize: '14px' }}>
            Make sure the API is accessible at: {API_URL}
          </p>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button onClick={refetch} style={{ padding: '6px 10px', marginTop: '6px' }}>
            Retry
          </button>
            <span style={{ fontSize: '13px', color: '#666' }}>Status: {status || 'unknown'}</span>
          </div>
        </div>
      )}

      {/* Display results */}
      {data && !loading && (
        <div>
          <p style={{ color: '#009900', marginBottom: '15px' }}>
            ✅ Found {data.length} course{data.length !== 1 ? 's' : ''}
          </p>
          <div style={{ display: 'grid', gap: '15px' }}>
            {Array.isArray(data) && data.length > 0 ? (
              data.map((course, index) => (
                <div
                  key={index}
                  style={{
                    padding: '15px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    backgroundColor: '#f9f9f9',
                  }}
                >
                  <h3 style={{ margin: '0 0 10px 0' }}>{course.title || course.name}</h3>
                  <p style={{ margin: '5px 0', color: '#666' }}>
                    {course.description || 'No description available'}
                  </p>
                  {course.instructor && (
                    <p style={{ margin: '5px 0', color: '#666' }}>
                      <strong>Instructor:</strong> {course.instructor}
                    </p>
                  )}
                </div>
              ))
            ) : (
              <p style={{ color: '#666' }}>No courses match your search.</p>
            )}
          </div>
        </div>
      )}

      {!searchTerm && !loading && !error && (
        <p style={{ color: '#666' }}>
          Enter a search term to find courses (e.g., try navigating to /search?query=react)
        </p>
      )}
    </div>
  );
};

export default Search;