import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MessageSquare, Settings, User, Sun, Moon } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from './ui/dropdown-menu.jsx';
import { Avatar, AvatarFallback } from './ui/avatar.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { cn } from '../lib/utils.js';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const navItems = [
    { name: 'Profile', icon: User, path: '/profile-setup' }, // Re-use profile-setup for simplicity
    { name: 'Swipe', icon: Heart, path: '/swipe' },
    { name: 'Matches', icon: MessageSquare, path: '/matches' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
      className="sticky top-0 z-50 w-full glass-card h-16 flex items-center justify-between px-4 md:px-8 border-b border-white/[0.1] dark:border-white/[0.05] shadow-lg"
    >
      <Link to="/swipe" className="flex items-center space-x-2">
        <img src="/logo.svg" alt="NovaSpark Logo" className="h-8 w-8" />
        <span className="text-xl font-bold gradient-text-purple font-display hidden md:block">NovaSpark</span>
      </Link>

      <div className="flex items-center space-x-2 md:space-x-4">
        {navItems.map((item) => (
          <Button
            key={item.name}
            asChild
            variant="ghost"
            size="icon"
            className={cn(
              "relative group h-10 w-10 md:h-12 md:w-12 text-muted-foreground hover:text-primary transition-all duration-300",
              location.pathname === item.path && "text-primary dark:text-purple-400"
            )}
          >
            <Link to={item.path}>
              <item.icon className="h-5 w-5 md:h-6 md:w-6" />
              {location.pathname === item.path && (
                <motion.div
                  layoutId="underline"
                  className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 h-0.5 w-6 md:w-8 bg-purple-500 rounded-full"
                />
              )}
              <span className="sr-only">{item.name}</span>
            </Link>
          </Button>
        ))}

        <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-10 w-10 md:h-12 md:w-12 text-muted-foreground hover:text-primary transition-all duration-300">
          {theme === 'light' ? <Moon className="h-5 w-5 md:h-6 md:w-6" /> : <Sun className="h-5 w-5 md:h-6 w-6" />}
          <span className="sr-only">Toggle theme</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-10 w-10 md:h-12 md:w-12 rounded-full overflow-hidden border border-white/20 dark:border-white/10 hover:border-purple-400 transition-all duration-300">
              <Avatar className="h-full w-full">
                <AvatarFallback>NS</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-card border-white/10 dark:border-white/5 p-2 rounded-lg backdrop-blur-md">
            <DropdownMenuItem className="text-foreground hover:bg-white/10 dark:hover:bg-black/20 rounded-md p-2 cursor-pointer transition-colors duration-200">
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="text-foreground hover:bg-white/10 dark:hover:bg-black/20 rounded-md p-2 cursor-pointer transition-colors duration-200">
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive hover:bg-red-500/10 dark:hover:bg-red-500/20 rounded-md p-2 cursor-pointer transition-colors duration-200">
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.nav>
  );
};

export default Navbar;