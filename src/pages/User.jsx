import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

const User = () => {
  const { id } = useParams();
  
  // Combine user, loading, and error into a single state object for brevity
  const [state, setState] = useState({
    user: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch user');
        }
        
        const data = await response.json();
        setState({ user: data, loading: false, error: null });
      } catch (err) {
        setState({ user: null, loading: false, error: err.message });
      }
    };

    if (id) {
      fetchUserDetails();
    }
  }, [id]);

  // Simpler render logic
  if (state.loading) return <div>Loading...</div>;
  if (state.error) return <div>Error: {state.error}</div>;
  if (!state.user) return <div>No user data.</div>;

  // Destructure user for cleaner JSX
  const { user } = state;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
      <p>
        Address: {user.address.street}, {user.address.city}
      </p>
    </div>
  );
};

export default User;
