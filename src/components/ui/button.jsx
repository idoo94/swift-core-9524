import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        premium: "relative overflow-hidden group bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold tracking-wide hover:from-pink-500 hover:to-purple-500 transition-all duration-300 ease-in-out transform hover:scale-105",
        glass: "backdrop-blur-md bg-white/20 dark:bg-black/20 border border-white/30 dark:border-white/10 text-white shadow-xl hover:bg-white/30 dark:hover:bg-black/30 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 ease-in-out",
        "glass-outline": "backdrop-blur-md bg-transparent border border-white/50 dark:border-white/20 text-white shadow-md hover:bg-white/10 dark:hover:bg-white/5 transform hover:-translate-y-[2px] transition-all duration-300 ease-in-out",
        gradient: "relative overflow-hidden group bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold tracking-wide hover:from-pink-500 hover:to-indigo-500 transition-all duration-500 ease-in-out transform hover:scale-[1.02] shadow-lg",
        "gradient-bordered": "relative overflow-hidden group bg-background text-foreground border border-transparent shadow-lg transform hover:scale-[1.02] transition-all duration-300 ease-in-out",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-8 py-2",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }), {
        'relative before:content-[""] before:absolute before:inset-0 before:bg-gradient-to-r before:from-indigo-500 before:via-purple-500 before:to-pink-500 before:rounded-md before:p-[2px] before:z-[-1] before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-300': variant === "gradient-bordered",
        'z-10 bg-background dark:bg-card px-4 py-2 rounded-[calc(var(--radius)-2px)]': variant === "gradient-bordered",
        'group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-500 group-hover:via-purple-500 group-hover:to-pink-500': variant === "gradient-bordered",
      })}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };