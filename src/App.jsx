import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './context/ThemeContext.jsx';

// Pages
import LandingPage from './pages/LandingPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import ProfileSetupPage from './pages/ProfileSetupPage.jsx';
import SwipePage from './pages/SwipePage.jsx';
import MatchesChatPage from './pages/MatchesChatPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx'; // A simple 404 page

// Components
import AgeVerificationModal from './components/AgeVerificationModal.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  const { theme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [showAgeVerification, setShowAgeVerification] = useState(true); // Always show on initial load for demo
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const handleAgeVerificationSuccess = () => {
    setIsVerified(true);
    setShowAgeVerification(false);
  };

  // Simulate authentication for demo purposes
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProfileComplete, setIsProfileComplete] = useState(false); // Simulate profile completion

  useEffect(() => {
    // Redirect logic based on authentication and profile status
    if (isVerified) {
      if (!isAuthenticated && location.pathname !== '/auth' && location.pathname !== '/') {
        navigate('/auth');
      } else if (isAuthenticated && !isProfileComplete && location.pathname !== '/profile-setup') {
        navigate('/profile-setup');
      } else if (isAuthenticated && isProfileComplete && (location.pathname === '/auth' || location.pathname === '/profile-setup')) {
        navigate('/swipe');
      }
    } else if (location.pathname !== '/' && location.pathname !== '/auth') {
      // If not verified, only allow landing and auth
      navigate('/');
    }
  }, [isVerified, isAuthenticated, isProfileComplete, location.pathname, navigate]);


  // Page transition variants
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.98,
    },
    in: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1], // Custom ease-out
      },
    },
    out: {
      opacity: 0,
      y: -20,
      scale: 0.98,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const showNavbar = location.pathname !== '/' && location.pathname !== '/auth' && location.pathname !== '/profile-setup';

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 ease-in-out font-sans antialiased flex flex-col relative overflow-hidden">
      {showNavbar && <Navbar />}

      <AgeVerificationModal
        isOpen={showAgeVerification && !isVerified}
        onVerify={handleAgeVerificationSuccess}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          className="flex-grow flex flex-col" // Ensure content stretches
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="/profile-setup" element={<ProfileSetupPage setIsProfileComplete={setIsProfileComplete} />} />
            <Route path="/swipe" element={<SwipePage />} />
            <Route path="/matches" element={<MatchesChatPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;