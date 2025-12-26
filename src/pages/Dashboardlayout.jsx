// src/pages/DashboardLayout.jsx

import { Link, Outlet } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar Navigation */}
      <aside style={{ width: '200px', backgroundColor: '#333', color: 'white', padding: '20px' }}>
        <h3>Dashboard </h3>
        <nav style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Links use relative paths, but react-router knows they are nested under /dashboard/ */}
          <Link to="profile" style={{ color: 'white', marginTop: '10px' }}>Profile</Link>
          <Link to="settings" style={{ color: 'white', marginTop: '10px' }}>Settings</Link>
          <Link to="/" style={{ color: '#aaa', marginTop: '20px' }}>Go Home</Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main style={{ flexGrow: 1, padding: '20px' }}>
        <h2>Welcome to the Dashboard</h2>
        
        {/* The Outlet renders the matched child route (Profile or Settings) */}
        <Outlet /> 

      </main>
    </div>
  );
};

export default DashboardLayout;
