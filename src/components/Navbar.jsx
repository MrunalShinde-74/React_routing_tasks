import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [userId, setUserId] = useState('');
  const navigate = useNavigate();

  const handleNavigation = () => {
    if (userId) {
      navigate(`/user/${userId}`);
      setUserId('');
    }
  };

  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
      <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
      <Link to="/about" style={{ marginRight: '15px' }}>About</Link>
      <Link to="/contact" style={{ marginRight: '15px' }}>Contact</Link>
      <span style={{ marginRight: '15px' }}>| Quick Links:</span>
      <Link to="/user/1" style={{ marginRight: '10px' }}>User 1</Link>
      <Link to="/user/2" style={{ marginRight: '10px' }}>User 2</Link>
      <Link to="/user/3" style={{ marginRight: '15px' }}>User 3</Link>
      <Link to="/courses">Courses</Link>
    </nav>
  );
};

export default Navbar;
