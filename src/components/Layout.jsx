import React from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const showNavbar = location.pathname !== '/' && location.pathname !== '/auth' && location.pathname !== '/profile-setup';
  // You might also want to conditionally show the footer or have different footers per page
  const showFooter = true; // For now, always show footer

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {showNavbar && <Navbar />}
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};

export default Layout;