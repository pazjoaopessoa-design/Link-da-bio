import React, { useState } from 'react';
import { MapPin, MessageCircle, Calendar, Users, Instagram, Share2 } from 'lucide-react';
import { Background } from './components/Background';
import { Logo } from './components/Logo';
import { LinkCard } from './components/LinkCard';
import { ScheduleModal } from './components/ScheduleModal';
import { LinkItem } from './types';

const App: React.FC = () => {
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  const links: LinkItem[] = [
    {
      id: 'maps',
      title: 'Como Chegar',
      subtitle: 'Auditório da ASPLAN - Centro',
      icon: MapPin,
      url: 'https://maps.app.goo.gl/wAjAE2FY2dAkhYZM6',
    },
    {
      id: 'whatsapp',
      title: 'Fale Conosco',
      subtitle: 'WhatsApp Oficial',
      icon: MessageCircle,
      url: 'https://wa.me/5583991659581',
      highlight: true,
    },
    {
      id: 'schedule',
      title: 'Programação',
      subtitle: 'Cultos, TADEL e Eventos',
      icon: Calendar,
      action: () => setIsScheduleOpen(true),
    },
    {
      id: 'lifegroups',
      title: 'Life Groups',
      subtitle: 'Encontre um perto de você',
      icon: Users,
      action: () => alert("Em breve: Localizador de Life Groups!"), // Placeholder as requested
    }
  ];

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Paz Church João Pessoa',
          text: 'Uma igreja para viver o Reino de Deus.',
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      alert('Link copiado para a área de transferência!');
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <>
      <Background />
      <ScheduleModal isOpen={isScheduleOpen} onClose={() => setIsScheduleOpen(false)} />

      <main className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10 w-full overflow-x-hidden">
        
        {/* Container */}
        <div className="w-full max-w-[500px] flex flex-col items-center">
          
          {/* Header */}
          <header className="flex flex-col items-center text-center mb-10 animate-fade-in">
            <Logo className="mb-6 scale-100 hover:scale-105 transition-transform duration-300" />
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
              Paz Church João Pessoa
            </h1>
            <p className="text-blue-200/80 font-light text-base sm:text-lg max-w-xs leading-relaxed">
              Uma igreja para viver o Reino de Deus
            </p>
            
            {/* Optional Social/Share strip */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-slate-300 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <button onClick={handleShare} className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-slate-300 hover:text-white transition-colors">
                <Share2 size={20} />
              </button>
            </div>
          </header>

          {/* Links Section */}
          <section className="w-full mb-12">
            {links.map((link, index) => (
              <LinkCard key={link.id} item={link} delay={index * 100} />
            ))}
          </section>

          {/* 2026 Theme Highlight Section */}
          <section className="w-full mb-12 animate-fade-in" style={{ animationDelay: '400ms' }}>
            <div className="relative overflow-hidden rounded-2xl p-8 text-center group">
              {/* Background for this specific card */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 to-slate-900/80 backdrop-blur-md border border-blue-500/20"></div>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
              
              {/* Glowing orb effect behind text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500/20 blur-[50px] rounded-full group-hover:bg-blue-400/30 transition-colors duration-700"></div>

              <div className="relative z-10 flex flex-col items-center">
                <span className="text-xs font-semibold tracking-[0.2em] text-blue-300 uppercase mb-3 border border-blue-500/30 px-3 py-1 rounded-full">
                  Tema 2026
                </span>
                <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-200 tracking-tight leading-none mb-4 drop-shadow-lg">
                  O REINO<br/>IMPARÁVEL
                </h2>
                <p className="text-slate-300 font-light italic text-sm mb-4">
                  "Prepare-se para viver um novo tempo."
                </p>
                <div className="h-px w-12 bg-gradient-to-r from-transparent via-blue-400 to-transparent mb-4"></div>
                <span className="text-xs text-blue-400 font-medium">Isaías 9:7</span>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center animate-fade-in" style={{ animationDelay: '600ms' }}>
            <div className="flex justify-center items-center gap-2 mb-4 opacity-50">
               {/* Small logo icon */}
               <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center">
                 <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
               </div>
            </div>
            <p className="text-xs text-slate-500 mb-2">
              &copy; 2026 – Paz Church João Pessoa
            </p>
            <p className="text-[10px] text-slate-600 uppercase tracking-widest">
              Nada pode deter o avanço do Reino de Deus
            </p>
          </footer>

        </div>
      </main>
    </>
  );
};

export default App;