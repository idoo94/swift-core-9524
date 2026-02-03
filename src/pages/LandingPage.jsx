import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button.jsx';
import { BentoGrid, BentoGridItem } from '../components/BentoGrid.jsx';
import { Heart, MessageSquare, ShieldCheck, Zap, TrendingUp } from 'lucide-react';
import AnimatedGradientBorder from '../components/AnimatedGradientBorder.jsx';

const images = [
  "https://images.pexels.com/photos/6833565/pexels-photo-6833565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/6833569/pexels-photo-6833569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  "https://images.pexels.com/photos/7339183/pexels-photo-7339183.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
];

const videos = [
  "https://videos.pexels.com/video-files/4232959/4232959-sd_960_540_24fps.mp4",
];

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 10 } },
  };

  const features = [
    {
      title: "Swipe & Match",
      description: "Effortlessly find profiles that catch your eye. Swipe right to like, left to pass. Mutual likes spark a connection!",
      icon: <Heart className="h-6 w-6 text-pink-500" />,
      header: (
        <motion.div
          className="relative w-full h-40 rounded-lg overflow-hidden bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center"
          initial={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img src={images[0]} alt="Swipe & Match" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover/bento:scale-110 transition-transform duration-500" />
          <Heart className="h-16 w-16 text-white absolute z-10 opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </motion.div>
      ),
      className: "md:col-span-2",
    },
    {
      title: "Real-time Chat",
      description: "Connect instantly with your matches through our secure and seamless messaging system.",
      icon: <MessageSquare className="h-6 w-6 text-blue-500" />,
      header: (
        <motion.div
          className="relative w-full h-40 rounded-lg overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center"
          initial={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img src={images[1]} alt="Real-time Chat" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover/bento:scale-110 transition-transform duration-500" />
          <MessageSquare className="h-16 w-16 text-white absolute z-10 opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </motion.div>
      ),
      className: "md:col-span-1",
    },
    {
      title: "Enhanced Safety",
      description: "Your safety is our priority. Report and block unwanted interactions with ease.",
      icon: <ShieldCheck className="h-6 w-6 text-green-500" />,
      header: (
        <motion.div
          className="relative w-full h-40 rounded-lg overflow-hidden bg-gradient-to-br from-green-500 to-lime-600 flex items-center justify-center"
          initial={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img src={images[2]} alt="Enhanced Safety" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover/bento:scale-110 transition-transform duration-500" />
          <ShieldCheck className="h-16 w-16 text-white absolute z-10 opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </motion.div>
      ),
      className: "md:col-span-1",
    },
    {
      title: "Personalized Discovery",
      description: "Our intelligent matching algorithm helps you find compatible connections.",
      icon: <TrendingUp className="h-6 w-6 text-orange-500" />,
      header: (
        <motion.div
          className="relative w-full h-40 rounded-lg overflow-hidden bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center"
          initial={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <video autoPlay loop muted className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover/bento:scale-110 transition-transform duration-500">
            <source src={videos[0]} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <TrendingUp className="h-16 w-16 text-white absolute z-10 opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </motion.div>
      ),
      className: "md:col-span-2",
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen overflow-hidden relative flex flex-col items-center justify-start py-12 md:py-24 animated-bg-gradient"
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 w-full h-full opacity-30 dark:opacity-20 z-0">
        <img
          src="https://images.pexels.com/photos/3585092/pexels-photo-3585092.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Abstract background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>


      {/* Hero Section */}
      <section className="relative z-10 text-center max-w-5xl mx-auto px-6 mb-24">
        <motion.img
          variants={itemVariants}
          src="/logo.svg"
          alt="NovaSpark Logo"
          className="h-24 w-24 mx-auto mb-6 animate-float"
        />
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl font-display font-extrabold gradient-text-purple leading-tight drop-shadow-lg mb-6"
        >
          NovaSpark
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-foreground max-w-2xl mx-auto mb-10 opacity-90 leading-relaxed"
        >
          Ignite meaningful connections. Discover, match, and chat with incredible people around you.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Button asChild variant="gradient" size="lg" className="text-xl h-14 px-10 transition-all duration-300 transform hover:scale-105">
            <Link to="/auth">Get Started</Link>
          </Button>
        </motion.div>
      </section>

      {/* Bento Grid Features Section */}
      <section className="relative z-10 w-full py-16 bg-gradient-to-br from-background/90 via-background/95 to-background rounded-t-[4rem] shadow-2xl">
        <motion.h2
          className="text-5xl md:text-6xl font-display font-bold text-center mb-16 gradient-text-gold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Discover NovaSpark's Power
        </motion.h2>
        <BentoGrid className="max-w-7xl mx-auto px-4">
          {features.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={item.className}
              animationDelay={i * 0.1} // Stagger delay for items
            />
          ))}
        </BentoGrid>
      </section>

      {/* Call to Action Section */}
      <section className="relative z-10 w-full bg-card dark:bg-card/70 py-24 text-center">
        <motion.h2
          className="text-5xl md:text-6xl font-display font-bold text-foreground mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Ready to spark something new?
        </motion.h2>
        <motion.p
          className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Join NovaSpark today and start your journey towards genuine connections.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <Button asChild variant="premium" size="lg" className="text-xl h-16 px-12 rounded-full shadow-lg group-hover:scale-105 transition-all duration-300">
            <Link to="/auth">Create Your Profile</Link>
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full bg-primary text-primary-foreground py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} NovaSpark. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <Link to="#" className="hover:underline">Privacy Policy</Link>
          <Link to="#" className="hover:underline">Terms of Service</Link>
        </div>
      </footer>
    </motion.div>
  );
};

export default LandingPage;