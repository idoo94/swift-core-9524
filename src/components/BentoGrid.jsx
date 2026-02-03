import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const BentoGrid = ({ className, children, ...props }) => {
  return (
    <motion.div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto p-4",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
  animationDelay = 0,
  ...props
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const variants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100,
        delay: animationDelay,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      className={cn(
        "row-span-1 rounded-xl group/bento hover:shadow-xl transition duration-300 shadow-input dark:shadow-none p-4 glass-card dark:bg-black/20 border border-white/10 dark:border-white/5 justify-between flex flex-col space-y-4",
        className
      )}
      {...props}
    >
      {header}
      <div className="group-hover/bento:translate-x-2 transition duration-200">
        {icon}
        <div className="font-sans font-bold text-xl text-foreground mb-2 mt-2">
          {title}
        </div>
        <div className="font-sans font-normal text-muted-foreground text-sm">
          {description}
        </div>
      </div>
    </motion.div>
  );
};

export { BentoGrid, BentoGridItem };