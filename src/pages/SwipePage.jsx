import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Sparkles, MessageSquare, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { cn } from '../lib/utils.js';

const mockProfiles = [
  {
    id: 'p1',
    name: 'Alexandra',
    age: 28,
    bio: 'Adventure seeker, coffee lover, and aspiring photographer. Always up for a good hike or a cozy movie night. Let\'s explore the world together!',
    photos: [
      "https://images.pexels.com/photos/6833565/pexels-photo-6833565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/3585092/pexels-photo-3585092.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    interests: ['Photography', 'Hiking', 'Traveling', 'Coffee'],
    location: 'New York, NY',
    isVerified: true,
  },
  {
    id: 'p2',
    name: 'Ben',
    age: 30,
    bio: 'Software engineer by day, amateur chef by night. Passionate about tech, jazz music, and trying new cuisines. Looking for someone to share laughs and create memories.',
    photos: [
      "https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/6833569/pexels-photo-6833569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    interests: ['Cooking', 'Gaming', 'Music', 'Tech'],
    location: 'Brooklyn, NY',
    isVerified: false,
  },
  {
    id: 'p3',
    name: 'Sophia',
    age: 27,
    bio: 'Artist and cat enthusiast. Love spending my weekends at art galleries, exploring antique shops, or just chilling with my feline overlords. Searching for someone creative and kind.',
    photos: [
      "https://images.pexels.com/photos/6833567/pexels-photo-6833567.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      "https://images.pexels.com/photos/7339183/pexels-photo-7339183.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ],
    interests: ['Art', 'Animals', 'Reading', 'Movies'],
    location: 'Queens, NY',
    isVerified: true,
  },
];

const SwipePage = () => {
  const [profiles, setProfiles] = useState(mockProfiles);
  const [lastSwipedDirection, setLastSwipedDirection] = useState(null);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState(null);

  const removeTopCard = (id) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSwipe = (direction, profile) => {
    setLastSwipedDirection(direction);
    removeTopCard(profile.id);

    if (direction === 'right' && Math.random() > 0.6) { // Simulate a match
      setMatchedProfile(profile);
      setShowMatchModal(true);
    }
  };

  const cardVariants = {
    initial: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      rotate: 0,
    },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotate: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
    swipeLeft: {
      opacity: 0,
      x: -500,
      rotate: -30,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    swipeRight: {
      opacity: 0,
      x: 500,
      rotate: 30,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const MatchModal = ({ profile, onClose }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-8 rounded-2xl text-center max-w-lg w-full shadow-2xl relative border-white/[0.15] dark:border-white/[0.05]"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <Sparkles className="h-20 w-20 text-yellow-400 mx-auto mb-6 animate-pulse-light" />
        <h2 className="text-5xl font-display font-bold gradient-text-gold mb-4">
          It's a Match!
        </h2>
        <p className="text-xl text-foreground mb-6">You and {profile.name} have liked each other!</p>

        <div className="flex items-center justify-center -space-x-4 mb-8">
          <img
            src="https://images.pexels.com/photos/6833565/pexels-photo-6833565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" // User's avatar (mocked)
            alt="Your avatar"
            className="h-32 w-32 rounded-full border-4 border-white dark:border-card object-cover shadow-lg"
          />
          <img
            src={profile.photos[0]}
            alt={profile.name}
            className="h-32 w-32 rounded-full border-4 border-white dark:border-card object-cover shadow-lg"
          />
        </div>

        <div className="flex flex-col gap-4">
          <Button variant="gradient" size="lg" className="w-full text-lg h-14">
            <MessageSquare className="h-6 w-6 mr-2" /> Start Chatting
          </Button>
          <Button variant="glass-outline" size="lg" className="w-full text-lg h-14" onClick={onClose}>
            Keep Swiping <ArrowLeft className="h-6 w-6 ml-2" />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 relative overflow-hidden bg-background">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-20 dark:opacity-10">
        <video autoPlay loop muted className="w-full h-full object-cover">
          <source src="https://videos.pexels.com/video-files/6833576/6833576-uhd_4096_2160_25fps.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
      </div>

      <h1 className="relative z-10 text-4xl md:text-5xl font-display font-bold gradient-text-purple mb-8 mt-4 md:mt-0">
        Discover New Connections
      </h1>

      <div className="relative w-full max-w-md h-[550px] md:h-[600px] flex items-center justify-center z-20">
        <AnimatePresence>
          {profiles.length > 0 ? (
            profiles.map((profile, index) => {
              const isTopCard = index === profiles.length - 1;
              const cardProps = {
                key: profile.id,
                variants: cardVariants,
                initial: "initial",
                animate: "animate",
                exit: lastSwipedDirection === 'left' ? "swipeLeft" : "swipeRight",
                style: {
                  position: isTopCard ? 'relative' : 'absolute',
                  zIndex: profiles.length - index,
                  width: '100%',
                  height: '100%',
                  transformOrigin: 'bottom center', // For better rotation
                  transform: `scale(${1 - (profiles.length - 1 - index) * 0.05}) translateY(-${(profiles.length - 1 - index) * 10}px)`
                },
                drag: isTopCard,
                dragConstraints: { left: -300, right: 300, top: -100, bottom: 100 },
                onDragEnd: (event, info) => {
                  if (info.offset.x < -100) {
                    handleSwipe('left', profile);
                  } else if (info.offset.x > 100) {
                    handleSwipe('right', profile);
                  } else {
                    // Snap back if not swiped far enough
                  }
                },
              };

              return (
                <motion.div
                  {...cardProps}
                  className="rounded-2xl glass-card flex flex-col overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing border-white/[0.15] dark:border-white/[0.05]"
                >
                  <div className="relative h-2/3 w-full bg-cover bg-center" style={{ backgroundImage: `url(${profile.photos[0]})` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white p-4">
                      <h2 className="text-4xl font-bold font-display flex items-center gap-2">
                        {profile.name}, {profile.age}
                        {profile.isVerified && <Sparkles className="h-6 w-6 text-yellow-400" />}
                      </h2>
                      <p className="text-lg flex items-center gap-1 mt-1">
                        <MapPin className="h-4 w-4" /> {profile.location}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-6 pt-4 flex-grow flex flex-col justify-between">
                    <p className="text-foreground text-md leading-relaxed mb-4 flex-grow">{profile.bio}</p>
                    <div className="flex flex-wrap gap-2">
                      {profile.interests.map((interest) => (
                        <span key={interest} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium glass-card border-none hover:scale-105 transition-transform duration-200">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center justify-center text-center glass-card p-8 rounded-2xl w-full h-full shadow-xl border-white/[0.15] dark:border-white/[0.05]"
            >
              <Heart className="h-20 w-20 text-muted-foreground mb-6 opacity-40 animate-pulse-light" />
              <h2 className="text-3xl font-bold text-foreground mb-3">No More Profiles</h2>
              <p className="text-lg text-muted-foreground max-w-sm">
                You've reached the end of the line for today! Check back later for new people, or adjust your filters in settings.
              </p>
              <Button variant="gradient" size="lg" className="mt-8 text-lg h-12">
                Refresh Profiles
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {profiles.length > 0 && (
        <div className="relative z-20 flex space-x-6 mt-8">
          <motion.div
            whileHover={{ scale: 1.1, rotate: -10 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              variant="destructive"
              size="icon"
              className="h-16 w-16 rounded-full shadow-lg bg-red-500/80 hover:bg-red-600/90 backdrop-blur-sm border-2 border-red-400"
              onClick={() => handleSwipe('left', profiles[profiles.length - 1])}
            >
              <X className="h-8 w-8 text-white" />
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              variant="premium"
              size="icon"
              className="h-16 w-16 rounded-full shadow-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 border-2 border-purple-400"
              onClick={() => handleSwipe('right', profiles[profiles.length - 1])}
            >
              <Heart className="h-8 w-8 text-white" />
            </Button>
          </motion.div>
        </div>
      )}

      <AnimatePresence>
        {showMatchModal && matchedProfile && (
          <MatchModal profile={matchedProfile} onClose={() => setShowMatchModal(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default SwipePage;