import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
  icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  icon = false,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 active:scale-95 uppercase tracking-wide text-sm md:text-base";
  
  const variants = {
    primary: "bg-vitta-green text-black hover:bg-white hover:shadow-[0_0_20px_rgba(0,255,133,0.4)] px-8 py-4",
    secondary: "bg-transparent border-2 border-white/20 text-white hover:border-vitta-green hover:text-vitta-green px-8 py-4",
    ghost: "bg-transparent text-white hover:text-vitta-green px-0 py-2 group"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {icon && variant === 'ghost' && (
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      )}
    </button>
  );
};