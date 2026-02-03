import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import { LogIn, UserPlus } from 'lucide-react';
import AnimatedGradientBorder from '../components/AnimatedGradientBorder.jsx';

const AuthPage = ({ setIsAuthenticated }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError('');
    if (!loginEmail || !loginPassword) {
      setAuthError('Please fill in all fields.');
      return;
    }
    // Simulate API call
    if (loginEmail === 'test@example.com' && loginPassword === 'password') {
      setIsAuthenticated(true);
      // In a real app, store JWT and redirect to profile setup or swipe page
    } else {
      setAuthError('Invalid email or password.');
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setAuthError('');
    if (!signupEmail || !signupPassword || !confirmPassword) {
      setAuthError('Please fill in all fields.');
      return;
    }
    if (signupPassword !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    // Simulate API call
    console.log('Signing up with:', signupEmail, signupPassword);
    setIsAuthenticated(true);
    // In a real app, store JWT and redirect to profile setup
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative animated-bg-gradient">
      {/* Background blobs for visual interest */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{ duration: 2, ease: "easeOut", repeat: Infinity, repeatType: "mirror" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"
      />
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{ duration: 2.5, ease: "easeOut", repeat: Infinity, repeatType: "mirror", delay: 0.5 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md z-10"
      >
        <AnimatedGradientBorder className="p-1">
          <Card className="glass-card border-none p-6 md:p-8 text-foreground shadow-2xl backdrop-blur-xl">
            <CardHeader className="text-center">
              <img src="/logo.svg" alt="NovaSpark Logo" className="h-16 w-16 mx-auto mb-4 animate-float" />
              <CardTitle className="text-4xl font-display font-bold gradient-text-purple">
                NovaSpark
              </CardTitle>
              <CardDescription className="text-md mt-2 text-muted-foreground">
                Ignite Your Connections. Find meaningful relationships.
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-4">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 h-12 bg-white/10 dark:bg-black/10 rounded-xl p-1 shadow-inner">
                  <TabsTrigger
                    value="login"
                    className="relative text-lg data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:transform data-[state=active]:scale-105 transition-all duration-300 rounded-lg group"
                  >
                    <LogIn className="h-5 w-5 mr-2" /> Login
                  </TabsTrigger>
                  <TabsTrigger
                    value="signup"
                    className="relative text-lg data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:transform data-[state=active]:scale-105 transition-all duration-300 rounded-lg group"
                  >
                    <UserPlus className="h-5 w-5 mr-2" /> Sign Up
                  </TabsTrigger>
                </TabsList>
                {authError && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-destructive text-center mt-4 text-sm"
                  >
                    {authError}
                  </motion.p>
                )}
                <TabsContent value="login" className="mt-6 space-y-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="login-email">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="your@example.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                        className="h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="login-password">Password</Label>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="********"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                        className="h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>
                    <Button variant="gradient" type="submit" className="w-full text-lg h-12 mt-4">
                      Login
                    </Button>
                  </form>
                </TabsContent>
                <TabsContent value="signup" className="mt-6 space-y-4">
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="your@example.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        required
                        className="h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <Input
                        id="signup-password"
                        type="password"
                        placeholder="********"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        required
                        className="h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        placeholder="********"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>
                    <Button variant="gradient" type="submit" className="w-full text-lg h-12 mt-4">
                      Sign Up
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </AnimatedGradientBorder>
      </motion.div>
    </div>
  );
};

export default AuthPage;