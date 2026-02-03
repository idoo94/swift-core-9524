import React from 'react';
import { cn } from '../../lib/utils';
import { User } from 'lucide-react';

const Avatar = React.forwardRef(({ className, children, src, alt, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700",
      className
    )}
    {...props}
  >
    {src ? (
      <img src={src} alt={alt} className="aspect-square h-full w-full object-cover" />
    ) : (
      <div className="flex h-full w-full items-center justify-center text-gray-500 dark:text-gray-400">
        <User className="h-6 w-6" />
      </div>
    )}
    {children}
  </div>
));
Avatar.displayName = "Avatar";

const AvatarFallback = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-muted",
      className
    )}
    {...props}
  >
    {children}
  </div>
));
AvatarFallback.displayName = "AvatarFallback";

export { Avatar, AvatarFallback };