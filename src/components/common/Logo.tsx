import React from 'react';
import { Infinity } from 'lucide-react';

const Logo: React.FC = () => {
  return (
    <a href="/" className="flex items-center space-x-2 group">
      <div className="w-10 h-10 flex items-center justify-center bg-gold text-dark rounded-sm transition-transform duration-500 group-hover:rotate-[360deg]">
        <Infinity size={24} className="text-dark-200" />
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-serif font-bold text-white tracking-wide">Infinate</span>
        <span className="text-xs tracking-widest text-gold uppercase">Media Hub</span>
      </div>
    </a>
  );
};

export default Logo;