import React, { useEffect, useState } from 'react';
import { X, Calendar, Clock, MapPin, Users } from 'lucide-react';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({ isOpen, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isVisible && !isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className={`
        relative w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden
        transform transition-all duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}
      `}>
        {/* Header */}
        <div className="relative p-6 bg-gradient-to-br from-slate-800 to-slate-900 border-b border-white/5">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
              <Calendar size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Nossa Programação</h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* Item 1: Cultos */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-blue-300 flex items-center gap-2">
              Culto de Celebração
            </h3>
            <div className="pl-4 border-l-2 border-blue-500/20 space-y-2">
              <div className="flex items-start gap-2 text-slate-300">
                <Clock size={16} className="mt-1 text-blue-500" />
                <span>Domingos às 17h</span>
              </div>
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin size={16} className="mt-1 text-blue-500" />
                <span>Auditório da ASPLAN</span>
              </div>
            </div>
          </div>

          {/* Item 2: TADEL */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-blue-300 flex items-center gap-2">
              TADEL <span className="text-xs font-normal text-slate-500 border border-slate-700 px-2 py-0.5 rounded">Líderes</span>
            </h3>
            <p className="text-sm text-slate-400 pl-4 mb-2">Treinamento Avançado de Líderes</p>
            <div className="pl-4 border-l-2 border-blue-500/20 space-y-2">
              <div className="flex items-start gap-2 text-slate-300">
                <Clock size={16} className="mt-1 text-blue-500" />
                <span>Domingos às 16h</span>
              </div>
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin size={16} className="mt-1 text-blue-500" />
                <span>Auditório da ASPLAN</span>
              </div>
            </div>
          </div>

          {/* Item 3: Life Groups */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-blue-300 flex items-center gap-2">
              Life Groups
            </h3>
             <p className="text-sm text-slate-400 pl-4 mb-2">Igrejas nos lares</p>
            <div className="pl-4 border-l-2 border-blue-500/20 space-y-2">
              <div className="flex items-start gap-2 text-slate-300">
                <Calendar size={16} className="mt-1 text-blue-500" />
                <span>Quartas, quintas e sábados</span>
              </div>
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin size={16} className="mt-1 text-blue-500" />
                <span>Em diversos bairros de João Pessoa</span>
              </div>
               <div className="flex items-start gap-2 text-slate-300">
                <Users size={16} className="mt-1 text-blue-500" />
                <span>Crianças, adolescentes, jovens e adultos</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950/50 border-t border-white/5 text-center">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-colors font-medium text-sm"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};