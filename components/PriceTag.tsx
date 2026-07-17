import React from 'react';

interface PriceTagProps {
  price: number;
  isFree: boolean;
  className?: string;
}

const PriceTag: React.FC<PriceTagProps> = ({ price, isFree, className = '' }) => {
  return (
    <span className={`text-lg font-semibold text-zinc-300 ${className}`}>
      {isFree ? 'Free' : `$${price}`}
    </span>
  );
};

export default PriceTag;