import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs.jsx';
import AnimatedGradientBorder from '../components/AnimatedGradientBorder.jsx';
import { User, Lock, Settings, Bell, Trash2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { cn } from '../lib/utils.js';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../components/ui/dialog.jsx';


const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [isDeleteAccountDialogOpen, setIsDeleteAccountDialogOpen] = useState(false);

  // Mock state for profile settings
  const [profileSettings, setProfileSettings] = useState({
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    gender: 'Female',
    preferences: ['Male', 'Non-binary'],
    bio: 'Passionate traveler and foodie looking for genuine connections.',
    minAge: 25,
    maxAge: 40,
    radius: 50, // km
  });

  const handleProfileChange = (e) => {
    const { id, value } = e.target;
    setProfileSettings((prev) => ({ ...prev, [id]: value }));
  };

  const handleGenderSelect = (gender) => {
    setProfileSettings((prev) => ({ ...prev, gender }));
  };

  const handlePreferenceToggle = (pref) => {
    setProfileSettings((prev) => {
      const currentPrefs = prev.preferences;
      if (currentPrefs.includes(pref)) {
        return { ...prev, preferences: currentPrefs.filter((p) => p !== pref) };
      } else {
        return { ...prev, preferences: [...currentPrefs, pref] };
      }
    });
  };


  const handleSaveChanges = () => {
    console.log("Saving profile settings:", profileSettings);
    // In a real app, send data to backend API
  };

  const handleDeleteAccount = () => {
    console.log("Deleting account...");
    // In a real app, send delete request to backend and log out user
    setIsDeleteAccountDialogOpen(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-8 md:py-12 bg-background text-foreground">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-4xl z-10"
      >
        <AnimatedGradientBorder className="p-1">
          <Card className="glass-card border-none p-6 md:p-8 text-foreground shadow-2xl backdrop-blur-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl font-display font-bold gradient-text-purple">
                Settings
              </CardTitle>
              <CardDescription className="text-md mt-2 text-muted-foreground">
                Manage your account, profile, and preferences.
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-4">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto bg-white/10 dark:bg-black/10 rounded-xl p-1 shadow-inner flex-wrap">
                  <TabsTrigger value="profile" className="flex-grow text-lg h-12 data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:transform data-[state=active]:scale-105 transition-all duration-300 rounded-lg group">
                    <User className="h-5 w-5 mr-2" /> Profile
                  </TabsTrigger>
                  <TabsTrigger value="account" className="flex-grow text-lg h-12 data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:transform data-[state=active]:scale-105 transition-all duration-300 rounded-lg group">
                    <Lock className="h-5 w-5 mr-2" /> Account
                  </TabsTrigger>
                  <TabsTrigger value="app" className="flex-grow text-lg h-12 data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:transform data-[state=active]:scale-105 transition-all duration-300 rounded-lg group">
                    <Settings className="h-5 w-5 mr-2" /> App
                  </TabsTrigger>
                  <TabsTrigger value="advanced" className="flex-grow text-lg h-12 data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:transform data-[state=active]:scale-105 transition-all duration-300 rounded-lg group">
                    <Zap className="h-5 w-5 mr-2" /> Advanced
                  </TabsTrigger>
                </TabsList>

                {/* Profile Tab Content */}
                <TabsContent value="profile" className="mt-6 space-y-6">
                  <h3 className="text-2xl font-bold gradient-text-gold">Your Profile</h3>
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={profileSettings.name} onChange={handleProfileChange} className="h-10 bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="bio">Bio</Label>
                    <textarea
                      id="bio"
                      value={profileSettings.bio}
                      onChange={handleProfileChange}
                      rows="4"
                      className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-32 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Gender</Label>
                    <div className="flex flex-wrap gap-2">
                      {["Female", "Male", "Non-binary"].map((genderOpt) => (
                        <Button
                          key={genderOpt}
                          variant={profileSettings.gender === genderOpt ? "gradient" : "glass-outline"}
                          onClick={() => handleGenderSelect(genderOpt)}
                          className="h-10 text-base"
                        >
                          {genderOpt}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label>Looking for</Label>
                    <div className="flex flex-wrap gap-2">
                      {["Female", "Male", "Non-binary"].map((prefOpt) => (
                        <Button
                          key={prefOpt}
                          variant={profileSettings.preferences.includes(prefOpt) ? "gradient" : "glass-outline"}
                          onClick={() => handlePreferenceToggle(prefOpt)}
                          className="h-10 text-base"
                        >
                          {prefOpt}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="ageRange">Age Range</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="minAge"
                        type="number"
                        value={profileSettings.minAge}
                        onChange={(e) => setProfileSettings((prev) => ({ ...prev, minAge: Number(e.target.value) }))}
                        min="18"
                        className="h-10 bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10"
                      />
                      <span>-</span>
                      <Input
                        id="maxAge"
                        type="number"
                        value={profileSettings.maxAge}
                        onChange={(e) => setProfileSettings((prev) => ({ ...prev, maxAge: Number(e.target.value) }))}
                        max="99"
                        className="h-10 bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10"
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="radius">Search Radius ({profileSettings.radius} km)</Label>
                    <input
                      id="radius"
                      type="range"
                      min="1"
                      max="200"
                      value={profileSettings.radius}
                      onChange={handleProfileChange}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer range-lg dark:bg-gray-700 accent-purple-500"
                    />
                  </div>
                  <Button variant="gradient" onClick={handleSaveChanges} className="w-full h-12 text-lg mt-6">
                    Save Profile Changes
                  </Button>
                </TabsContent>

                {/* Account Tab Content */}
                <TabsContent value="account" className="mt-6 space-y-6">
                  <h3 className="text-2xl font-bold gradient-text-gold">Account Settings</h3>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={profileSettings.email} onChange={handleProfileChange} className="h-10 bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="********" className="h-10 bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10" />
                    <Button variant="link" className="self-start p-0 h-auto">Change Password</Button>
                  </div>
                  <Button variant="gradient" onClick={handleSaveChanges} className="w-full h-12 text-lg mt-6">
                    Save Account Changes
                  </Button>
                  <div className="border-t border-white/10 dark:border-white/5 pt-6 mt-6 space-y-4">
                    <h3 className="text-xl font-bold text-destructive flex items-center gap-2">
                      <Trash2 className="h-5 w-5" /> Danger Zone
                    </h3>
                    <p className="text-muted-foreground">
                      Permanently delete your NovaSpark account and all associated data. This action cannot be undone.
                    </p>
                    <Button variant="destructive" onClick={() => setIsDeleteAccountDialogOpen(true)} className="h-10 px-6">
                      Delete Account
                    </Button>
                  </div>
                </TabsContent>

                {/* App Tab Content */}
                <TabsContent value="app" className="mt-6 space-y-6">
                  <h3 className="text-2xl font-bold gradient-text-gold">App Preferences</h3>
                  <div className="grid gap-2">
                    <Label>Theme</Label>
                    <div className="flex gap-2">
                      <Button
                        variant={theme === 'light' ? "gradient" : "glass-outline"}
                        onClick={() => theme !== 'light' && toggleTheme()}
                        className="h-10 text-base"
                      >
                        Light
                      </Button>
                      <Button
                        variant={theme === 'dark' ? "gradient" : "glass-outline"}
                        onClick={() => theme !== 'dark' && toggleTheme()}
                        className="h-10 text-base"
                      >
                        Dark
                      </Button>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label>Notifications</Label>
                    {/* Placeholder for notification toggles */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span>New Match Alerts</span>
                        <input type="checkbox" className="h-5 w-5 rounded form-checkbox text-purple-600 border-gray-300 focus:ring-purple-500 bg-white/10 dark:bg-black/10" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Message Notifications</span>
                        <input type="checkbox" className="h-5 w-5 rounded form-checkbox text-purple-600 border-gray-300 focus:ring-purple-500 bg-white/10 dark:bg-black/10" defaultChecked />
                      </div>
                    </div>
                  </div>
                  <Button variant="gradient" onClick={handleSaveChanges} className="w-full h-12 text-lg mt-6">
                    Save App Preferences
                  </Button>
                </TabsContent>

                {/* Advanced Tab Content */}
                <TabsContent value="advanced" className="mt-6 space-y-6">
                  <h3 className="text-2xl font-bold gradient-text-gold">Advanced Options</h3>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Export My Data</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <p className="text-muted-foreground">
                          Download a copy of your personal data, including profile information, matches, and chat history.
                        </p>
                        <Button variant="outline" className="h-10 px-6">
                          Download Data
                        </Button>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Privacy Settings</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span>Show my profile to new users</span>
                          <input type="checkbox" className="h-5 w-5 rounded form-checkbox text-purple-600 border-gray-300 focus:ring-purple-500 bg-white/10 dark:bg-black/10" defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Enable Read Receipts</span>
                          <input type="checkbox" className="h-5 w-5 rounded form-checkbox text-purple-600 border-gray-300 focus:ring-purple-500 bg-white/10 dark:bg-black/10" defaultChecked={false} />
                        </div>
                        <Button variant="gradient" className="h-10 px-6 mt-4">
                          Update Privacy
                        </Button>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </AnimatedGradientBorder>
      </motion.div>

      {/* Delete Account Confirmation Dialog */}
      <Dialog open={isDeleteAccountDialogOpen} onOpenChange={setIsDeleteAccountDialogOpen}>
        <DialogContent className="sm:max-w-[425px] glass-card">
          <DialogHeader>
            <DialogTitle className="gradient-text-purple">Confirm Account Deletion</DialogTitle>
            <DialogDescription>
              This action is irreversible. All your data, matches, and messages will be permanently deleted. Are you absolutely sure?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-between mt-4">
            <Button variant="outline" onClick={() => setIsDeleteAccountDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteAccount}>
              Delete My Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SettingsPage;