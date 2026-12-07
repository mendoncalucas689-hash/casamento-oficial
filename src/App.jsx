import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarHeart, MapPin, Heart } from 'lucide-react';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2027-05-01T16:30:00-03:00').getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!opened) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#F4EDE1] relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center z-10"
        >
          <div className="text-4xl font-titulo text-[#9B793A] mb-4 flex items-center justify-center gap-2">
            M <Heart size={20} className="text-[#9B793A]" fill="#9B793A" /> L
          </div>
          <p className="font-titulo italic text-[#51462F] mb-12">Uma história escrita por Deus.</p>
          
          <button 
            onClick={() => setOpened(true)}
            className="text-[#9B793A] font-titulo tracking-widest uppercase text-sm border-b border-[#9B793A] pb-1 hover:opacity-70 transition-opacity"
          >
            Abra o nosso convite
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <main className="w-full bg-[#F4EDE1]">
      {/* Hero Section */}
      <section className="min-h-[100svh] relative flex flex-col items-center justify-center p-6 text-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          {/* O fundo do heroi utilizará a imagem do convite em CSS caso eles adicionem em public */}
          <div className="absolute inset-0 bg-[url('/Convite%20de%20casamento%20floral%20com%20foto%20do%20casal.png')] bg-cover bg-center opacity-30 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F4EDE1]"></div>
        </motion.div>

        <div className="z-10 mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.5 }}
            className="text-5xl md:text-7xl font-caligrafia text-[#9B793A] mb-4"
          >
            Maria Eduarda <br/><span className="text-3xl md:text-5xl">&</span><br/> Lucas Freire
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1.5 }}>
            <p className="font-titulo italic text-lg text-[#51462F] max-w-sm mx-auto mb-8">
              "Deus escreveu os nossos caminhos. O amor nos trouxe até aqui."
            </p>
            <div className="text-[#9B793A] font-titulo tracking-[0.2em] text-sm uppercase">
              01 • 05 • 2027
            </div>
          </motion.div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-24 px-6 flex flex-col items-center justify-center text-center">
        <h2 className="font-titulo text-3xl text-[#51462F] mb-2">O dia em que seremos um</h2>
        <p className="italic font-titulo text-[#8D233D] mb-12">Cada segundo nos aproxima do nosso para sempre.</p>
        
        <div className="flex gap-4 md:gap-8 font-titulo text-[#9B793A]">
          {[
            { label: 'DIAS', value: timeLeft.days },
            { label: 'HORAS', value: timeLeft.hours },
            { label: 'MINUTOS', value: timeLeft.minutes },
            { label: 'SEGUNDOS', value: timeLeft.seconds }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl mb-2">{item.value.toString().padStart(2, '0')}</span>
              <span className="text-[10px] tracking-widest text-[#51462F]">{item.label}</span>
            </div>
          ))}
        </div>
      </section>
      
      {/* Footer */}
      <section className="py-32 px-6 text-center">
        <div className="font-caligrafia text-4xl text-[#9B793A] mb-4">Até o nosso grande dia</div>
        <div className="text-sm tracking-widest text-[#51462F] font-titulo">01 . 05 . 2027</div>
      </section>
    </main>
  );
}
