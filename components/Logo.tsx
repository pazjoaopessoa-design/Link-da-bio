import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* 
        This is a placeholder for the real logo. 
        In production, replace the SVG below with an <img src="logo.png" /> 
      */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center border border-white/10 shadow-xl overflow-hidden">
             {/* Using a placeholder image for visual context as requested by prompt style */}
             <img 
               src="https://picsum.photos/id/1033/200/200" 
               alt="Paz Church Logo" 
               className="w-full h-full object-cover opacity-80"
             />
             <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                 <span className="text-white font-bold text-xl tracking-tighter">PAZ</span>
             </div>
        </div>
      </div>
    </div>
  );
};