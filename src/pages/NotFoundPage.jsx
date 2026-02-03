import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button.jsx';
import { Zap } from 'lucide-react';
import AnimatedGradientBorder from '../components/AnimatedGradientBorder.jsx';

const NotFoundPage = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 animated-bg-gradient text-foreground">
      <AnimatedGradientBorder className="max-w-md w-full p-1">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center glass-card p-8 rounded-xl shadow-2xl backdrop-blur-xl border-none"
        >
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-6"
          >
            <Zap className="h-24 w-24 text-purple-500 mx-auto" />
          </motion.div>
          <h1 className="text-7xl font-display font-bold gradient-text-purple mb-4">404</h1>
          <p className="text-2xl font-semibold mb-4">Page Not Found</p>
          <p className="text-muted-foreground mb-8">
            Oops! The spark seems to have gone out for this page.
          </p>
          <Button asChild variant="gradient" size="lg" className="text-lg h-12 px-8">
            <Link to="/swipe">Go to Swipe Page</Link>
          </Button>
        </motion.div>
      </AnimatedGradientBorder>
    </div>
  );
};

export default NotFoundPage;