import React from 'react';

interface PillProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'accent';
  className?: string;
}

export const Pill: React.FC<PillProps> = ({ children, variant = 'default', className = '' }) => {
  const styles = {
    default: "bg-white/10 text-white border border-white/10",
    outline: "border border-vitta-green text-vitta-green",
    accent: "bg-vitta-green text-black font-bold"
  };

  return (
    <span className={`inline-block rounded-full px-4 py-1 text-xs font-bold tracking-widest uppercase ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};