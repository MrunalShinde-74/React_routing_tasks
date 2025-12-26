import React from 'react';
import { Routes, Route } from 'react-router-dom'; 

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import User from './pages/User';
import Search from './pages/Searchpage';
import CoursesPage from './pages/coursespage';
import DashboardLayout from './pages/Dashboardlayout';
import Profile from './pages/profile';
import Settings from './pages/settings';

import Navbar from './components/Navbar';


function App() {
  return (
    <div className='App'>
      <Navbar />
      <main style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/user/:id" element={<User />} />
          <Route path="/search" element={<Search />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/dashboard/*" element={<DashboardLayout />}>
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
