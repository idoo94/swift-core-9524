import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const AnimatedGradientBorder = React.forwardRef(({ className, children, ...props }, ref) => {
  return (
    <motion.div
      ref={ref}
      className={cn(
        "relative p-[2px] rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-300 ease-out",
        className
      )}
      {...props}
    >
      <div className="absolute inset-[-1000%] animate-rotate-border bg-[conic-gradient(from_var(--angle,0deg),#FFD700_0%,#FFA500_20%,#EF4444_40%,#8B5CF6_60%,#06B6D4_80%,#FFD700_100%)] z-0" />
      <div className="relative h-full w-full rounded-[calc(1rem-2px)] bg-card text-foreground group-hover:bg-background/90 dark:group-hover:bg-card/90 transition-colors duration-300 ease-out">
        {children}
      </div>
    </motion.div>
  );
});

AnimatedGradientBorder.displayName = "AnimatedGradientBorder";

export default AnimatedGradientBorder;