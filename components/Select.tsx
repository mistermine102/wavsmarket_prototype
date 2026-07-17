import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  fullWidth?: boolean;
}

const Select: React.FC<SelectProps> = ({
  label,
  fullWidth = false,
  className = '',
  children,
  ...props
}) => {
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <div className={`${widthClass} ${className}`}>
      {label && (
        <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          className="w-full bg-zinc-950/50 border border-zinc-800 text-white rounded-lg px-3 py-3 text-sm focus:outline-none focus:border-zinc-600 font-medium appearance-none cursor-pointer"
          {...props}
        >
          {children}
        </select>
        {/* Arrow Icon */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
           <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
        </div>
      </div>
    </div>
  );
};

export default Select;