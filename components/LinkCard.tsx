import React from 'react';
import { ChevronRight } from 'lucide-react';
import { LinkItem } from '../types';

interface LinkCardProps {
  item: LinkItem;
  delay?: number;
}

export const LinkCard: React.FC<LinkCardProps> = ({ item, delay = 0 }) => {
  const CardContent = () => (
    <div className="flex items-center w-full p-4 sm:p-5">
      <div className={`
        flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center mr-4 
        ${item.highlight ? 'bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-800/80 text-blue-400 border border-white/5'}
        transition-colors duration-300
      `}>
        <item.icon size={24} strokeWidth={1.5} />
      </div>
      
      <div className="flex-grow min-w-0 text-left">
        <h3 className={`font-semibold text-lg leading-tight truncate ${item.highlight ? 'text-white' : 'text-slate-100'}`}>
          {item.title}
        </h3>
        {item.subtitle && (
          <p className="text-sm text-slate-400 mt-1 truncate">
            {item.subtitle}
          </p>
        )}
      </div>

      <div className="flex-shrink-0 ml-3 text-slate-500">
        <ChevronRight size={20} />
      </div>
    </div>
  );

  const containerClasses = `
    group relative w-full mb-4 overflow-hidden rounded-2xl
    bg-slate-900/40 backdrop-blur-md border border-white/5 
    hover:border-blue-500/50 hover:bg-slate-800/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]
    transition-all duration-300 ease-out transform hover:-translate-y-1 active:scale-[0.98]
    opacity-0 animate-slide-up
  `;

  const style = { animationDelay: `${delay}ms` };

  if (item.url) {
    return (
      <a 
        href={item.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className={containerClasses}
        style={style}
      >
        <CardContent />
      </a>
    );
  }

  return (
    <button 
      onClick={item.action}
      className={containerClasses}
      style={style}
    >
      <CardContent />
    </button>
  );
};