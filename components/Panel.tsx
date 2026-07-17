import React from 'react';

interface PanelProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'default' | 'highlight';
}

const Panel: React.FC<PanelProps> = ({ 
  children, 
  className = '', 
  onClick,
  variant = 'default'
}) => {
  const baseStyles = "rounded-xl border transition-all duration-200";
  const variants = {
    default: "bg-zinc-900 border-zinc-800",
    highlight: "bg-zinc-800 border-brand-500 shadow-lg shadow-brand-900/10",
  };

  return (
    <div 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </div>
  );
};

export default Panel;