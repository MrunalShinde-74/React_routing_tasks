import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('query') || '');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const inputRef = useRef(null);

  // ✅ FIXED: Use proxy URL
  const { data: coursesResponse, loading, error } = useFetch('https://test.api.vspireinnovations.com/courses?limited=true');
  const courses = coursesResponse?.data || [];

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  // Sync URL
  useEffect(() => {
    if (search) setSearchParams({ query: search });
  }, [search, setSearchParams]);

  const filteredCourses = courses.filter(course =>
    course.title?.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const focusInput = () => inputRef.current?.focus();
  const clearSearch = () => {
    setSearch('');
    setSearchParams({});
  };

  if (loading) return <div>Loading courses...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error.message}</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '1200px' }}>
      <h1>Search Courses ({filteredCourses.length}/{courses.length})</h1>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <input
          ref={inputRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses... (debounced 500ms)"
          style={{ padding: '12px', fontSize: '16px', flex: 1 }}
        />
        <button onClick={focusInput} style={{ padding: '12px 16px' }}>
          Focus Input
        </button>
        <button onClick={clearSearch} style={{ padding: '12px 16px' }}>
          Clear
        </button>
      </div>
      
      <p><strong>Searching for:</strong> "{debouncedSearch}"</p>

      <div style={{ display: 'grid', gap: '15px', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))' }}>
        {filteredCourses.map(course => (
          <div key={course._id} style={{ 
            border: '1px solid #ddd', 
            borderRadius: '8px', 
            padding: '16px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{course.title}</h3>
            <p style={{ color: '#666', margin: '0 0 8px 0' }}>
              {course.descriptionShort}
            </p>
            <div style={{ fontSize: '14px', color: '#888' }}>
              <strong>₹{course.price}</strong> • {course.platform}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoursesPage;
