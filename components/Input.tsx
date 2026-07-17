import React from 'react';
import { LucideIcon } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelAction?: React.ReactNode;
  icon?: LucideIcon;
  fullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  labelAction,
  icon: Icon,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <div className={`${widthClass} ${className}`}>
      {(label || labelAction) && (
         <div className="flex justify-between items-center mb-2">
            {label && (
                <label className="block text-xs font-bold text-zinc-500 uppercase">
                {label}
                </label>
            )}
            {labelAction}
         </div>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
            <Icon size={18} />
          </div>
        )}
        <input
          className={`w-full bg-zinc-950/50 border border-zinc-800 rounded-lg py-3 ${Icon ? 'pl-10' : 'pl-4'} pr-4 text-white focus:outline-none focus:border-zinc-600 transition-colors font-medium text-sm placeholder-zinc-600`}
          {...props}
        />
      </div>
    </div>
  );
};

export default Input;