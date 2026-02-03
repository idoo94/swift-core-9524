import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import AnimatedGradientBorder from '../components/AnimatedGradientBorder.jsx';
import { Image, MapPin, Sparkles, CheckCircle, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils.js';

const mockImages = [
  "https://images.pexels.com/photos/6833565/pexels-photo-6833565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/6833569/pexels-photo-6833569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/7339183/pexels-photo-7339183.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
];

const interestsOptions = [
  "Reading", "Hiking", "Cooking", "Gaming", "Photography", "Traveling",
  "Music", "Movies", "Sports", "Art", "Dancing", "Volunteering"
];

const ProfileSetupPage = ({ setIsProfileComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [profileData, setProfileData] = useState({
    name: '',
    gender: '',
    preferences: [],
    bio: '',
    photos: [],
    location: '',
    interests: [],
    minAge: 18,
    maxAge: 99,
  });
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setProfileData((prev) => ({ ...prev, [id]: value }));
  };

  const handleGenderChange = (gender) => {
    setProfileData((prev) => ({ ...prev, gender }));
  };

  const handlePreferenceChange = (pref) => {
    setProfileData((prev) => {
      const currentPrefs = prev.preferences;
      if (currentPrefs.includes(pref)) {
        return { ...prev, preferences: currentPrefs.filter((p) => p !== pref) };
      } else {
        return { ...prev, preferences: [...currentPrefs, pref] };
      }
    });
  };

  const handleInterestChange = (interest) => {
    setProfileData((prev) => {
      const currentInterests = prev.interests;
      if (currentInterests.includes(interest)) {
        return { ...prev, interests: currentInterests.filter((i) => i !== interest) };
      } else {
        return { ...prev, interests: [...currentInterests, interest] };
      }
    });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (profileData.photos.length + files.length > 3) {
      setError('You can upload a maximum of 3 photos.');
      return;
    }
    const newPhotos = files.map(file => URL.createObjectURL(file));
    setProfileData((prev) => ({ ...prev, photos: [...prev.photos, ...newPhotos] }));
    setError('');
  };

  const handleRemovePhoto = (index) => {
    setProfileData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }));
  };

  const nextStep = () => {
    setError('');
    if (step === 1 && !profileData.name) {
      setError('Name is required.');
      return;
    }
    if (step === 2 && !profileData.gender) {
      setError('Please select your gender.');
      return;
    }
    if (step === 3 && profileData.preferences.length === 0) {
      setError('Please select at least one preference.');
      return;
    }
    if (step === 4 && profileData.photos.length === 0) {
      setError('Please upload at least one photo.');
      return;
    }
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    setError('');
    if (!profileData.bio) {
      setError('Bio is required.');
      return;
    }
    if (!profileData.location) {
      setError('Location is required.');
      return;
    }

    // Simulate API call to save profile
    console.log("Profile data saved:", profileData);
    setIsProfileComplete(true); // Mark profile as complete
    navigate('/swipe'); // Redirect to the swipe page
  };

  const progress = (step / 5) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative animated-bg-gradient">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl z-10"
      >
        <AnimatedGradientBorder className="p-1">
          <Card className="glass-card border-none p-6 md:p-8 text-foreground shadow-2xl backdrop-blur-xl">
            <CardHeader className="text-center relative">
              {step > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={prevStep}
                  className="absolute top-0 left-0 text-muted-foreground hover:text-purple-500"
                >
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              )}
              <CardTitle className="text-4xl font-display font-bold gradient-text-purple">
                Create Your Profile
              </CardTitle>
              <CardDescription className="text-md mt-2 text-muted-foreground">
                Step {step} of 5: Let's get to know you!
              </CardDescription>
              <div className="w-full bg-muted rounded-full h-2 mt-4 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
            </CardHeader>
            <CardContent className="mt-6">
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-destructive text-center mb-4 text-sm"
                >
                  {error}
                </motion.p>
              )}
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid gap-2">
                    <Label htmlFor="name" className="text-lg">Your Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Jane Doe"
                      className="h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="location" className="text-lg">Your Location</Label>
                    <div className="relative">
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={handleInputChange}
                        placeholder="e.g., New York, NY"
                        className="h-12 text-base pl-10 bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10"
                        required
                      />
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>
                  <Button variant="gradient" onClick={nextStep} className="w-full h-12 text-lg mt-4">
                    Next
                  </Button>
                </motion.div>
              )}

              {/* Step 2: Gender */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid gap-2">
                    <Label className="text-lg mb-2">I identify as:</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {["Female", "Male", "Non-binary"].map((genderOpt) => (
                        <Button
                          key={genderOpt}
                          variant={profileData.gender === genderOpt ? "gradient" : "glass-outline"}
                          onClick={() => handleGenderChange(genderOpt)}
                          className={cn("h-14 text-lg border-2", profileData.gender === genderOpt ? "shadow-lg scale-105" : "hover:border-purple-400")}
                        >
                          {genderOpt}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <Button variant="gradient" onClick={nextStep} className="w-full h-12 text-lg mt-4">
                    Next
                  </Button>
                </motion.div>
              )}

              {/* Step 3: Preferences */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid gap-2">
                    <Label className="text-lg mb-2">I'm interested in:</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {["Female", "Male", "Non-binary"].map((prefOpt) => (
                        <Button
                          key={prefOpt}
                          variant={profileData.preferences.includes(prefOpt) ? "gradient" : "glass-outline"}
                          onClick={() => handlePreferenceChange(prefOpt)}
                          className={cn("h-14 text-lg border-2", profileData.preferences.includes(prefOpt) ? "shadow-lg scale-105" : "hover:border-purple-400")}
                        >
                          {prefOpt}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="minAge" className="text-lg">Age Range:</Label>
                    <div className="flex items-center space-x-4">
                      <Input
                        id="minAge"
                        type="number"
                        value={profileData.minAge}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, minAge: Number(e.target.value) }))}
                        min="18"
                        max={profileData.maxAge}
                        className="h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10"
                      />
                      <span className="text-xl font-bold text-foreground">-</span>
                      <Input
                        id="maxAge"
                        type="number"
                        value={profileData.maxAge}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, maxAge: Number(e.target.value) }))}
                        min={profileData.minAge}
                        max="99"
                        className="h-12 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10"
                      />
                    </div>
                  </div>
                  <Button variant="gradient" onClick={nextStep} className="w-full h-12 text-lg mt-4">
                    Next
                  </Button>
                </motion.div>
              )}

              {/* Step 4: Photos */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid gap-2">
                    <Label className="text-lg">Upload Photos (Max 3)</Label>
                    <div className="grid grid-cols-3 gap-4">
                      {profileData.photos.map((photo, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.3 }}
                          className="relative h-28 w-full rounded-lg overflow-hidden group border-2 border-purple-400 shadow-md"
                        >
                          <img src={photo} alt={`Profile ${index + 1}`} className="w-full h-full object-cover" />
                          <button
                            onClick={() => handleRemovePhoto(index)}
                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </motion.div>
                      ))}
                      {profileData.photos.length < 3 && (
                        <label className="flex items-center justify-center h-28 w-full rounded-lg border-2 border-dashed border-muted-foreground/50 bg-white/5 dark:bg-black/5 cursor-pointer hover:border-purple-400 transition-colors duration-200">
                          <input type="file" onChange={handleFileChange} className="hidden" accept="image/*" multiple />
                          <div className="flex flex-col items-center text-muted-foreground">
                            <Image className="h-8 w-8 mb-1" />
                            <span className="text-sm">Add Photo</span>
                          </div>
                        </label>
                      )}
                    </div>
                  </div>
                  <Button variant="gradient" onClick={nextStep} className="w-full h-12 text-lg mt-4">
                    Next
                  </Button>
                </motion.div>
              )}

              {/* Step 5: Bio & Interests */}
              {step === 5 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid gap-2">
                    <Label htmlFor="bio" className="text-lg">Tell us about yourself</Label>
                    <textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={handleInputChange}
                      placeholder="Write a captivating bio..."
                      rows="4"
                      className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-32 text-base bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label className="text-lg mb-2">Your Interests (Select a few)</Label>
                    <div className="flex flex-wrap gap-3">
                      {interestsOptions.map((interest) => (
                        <Button
                          key={interest}
                          variant={profileData.interests.includes(interest) ? "gradient" : "glass-outline"}
                          onClick={() => handleInterestChange(interest)}
                          className={cn("text-base px-5 py-2", profileData.interests.includes(interest) ? "shadow-lg scale-105" : "hover:border-purple-400")}
                        >
                          {interest}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <Button variant="premium" onClick={handleSubmit} className="w-full h-14 text-xl mt-6 group">
                    Complete Profile <CheckCircle className="h-6 w-6 ml-2 group-hover:animate-bounce-y" />
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </AnimatedGradientBorder>
      </motion.div>
    </div>
  );
};

export default ProfileSetupPage;