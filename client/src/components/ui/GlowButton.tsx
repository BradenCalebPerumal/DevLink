import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "glass";
  children: React.ReactNode;
}

export function GlowButton({ variant = "primary", className, children, ...props }: GlowButtonProps) {
  const baseClasses = "relative inline-flex items-center justify-center px-8 py-3.5 font-display font-semibold rounded-xl transition-all duration-300 overflow-hidden group";
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:glow-box-primary hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:glow-box-secondary hover:bg-secondary/90",
    glass: "glass-panel text-white hover:bg-white/10 hover:border-white/20",
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      className={cn(baseClasses, variants[variant], className)}
      {...props}
    >
      {/* Subtle overlay shine effect */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:animate-[shimmer_1.5s_infinite]" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
