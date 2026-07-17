import React from 'react';
import { Beat } from '../types';

interface BeatAttributesProps {
  beat: Beat;
  className?: string;
}

const BeatAttributes: React.FC<BeatAttributesProps> = ({ beat, className = '' }) => {
  const formatInstruments = (inst: string[]) => {
    if (!inst || inst.length === 0) return 'None';
    if (inst.length <= 3) return inst.join(', ');
    return `${inst.slice(0, 3).join(', ')} +${inst.length - 3}`;
  };

  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium w-full ${className}`}>
      <span className="flex items-center">
         <span className="text-zinc-500 mr-1.5">bpm:</span>
         <span className="text-zinc-100">{beat.bpm}</span>
      </span>
      <span className="flex items-center">
         <span className="text-zinc-500 mr-1.5">key:</span>
         <span className="text-zinc-100">{beat.key}</span>
      </span>
      <span className="flex items-center">
         <span className="text-zinc-500 mr-1.5">mood:</span>
         <span className="text-zinc-100">{beat.mood}</span>
      </span>
      <div className="flex items-center">
         <span className="text-zinc-500 mr-1.5 flex-shrink-0">instruments:</span>
         <span className="text-zinc-100 truncate max-w-[200px]">{formatInstruments(beat.instruments)}</span>
      </div>
    </div>
  );
};

export default BeatAttributes;