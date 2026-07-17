import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  title, 
  subtitle, 
  className = '',
  align = 'left' 
}) => {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }[align];

  return (
    <div className={`mb-8 ${alignClass} ${className}`}>
      <h2 className="text-2xl md:text-4xl font-heading font-bold text-white mb-2 tracking-wide">
        {title}
      </h2>
      {subtitle && (
        <p className="text-zinc-400 font-medium text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;