import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, CalendarHeart, MapPin } from 'lucide-react';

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

  const easing = [0.22, 1, 0.36, 1];

  if (!opened) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-marfim relative overflow-hidden">
        {/* Watercolor Blobs (Simulating the floral colors) */}
        <div className="absolute top-0 left-0 w-[40rem] h-[40rem] bg-bordo rounded-full mix-blend-multiply blur-[120px] opacity-10 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-ambar rounded-full mix-blend-multiply blur-[120px] opacity-10 translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

        {/* Elegant Frame */}
        <div className="absolute inset-4 md:inset-8 border border-dourado/20 pointer-events-none rounded-sm"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1.5, ease: easing }}
          className="text-center z-10 px-6"
        >
          <div className="text-5xl font-titulo text-dourado mb-6 flex items-center justify-center gap-3">
            M <Heart size={24} className="text-bordo" strokeWidth={1} /> L
          </div>
          <p className="font-titulo italic text-xl text-marrom mb-12">Uma história escrita por Deus.</p>
          
          <button 
            onClick={() => setOpened(true)}
            className="text-dourado font-titulo tracking-[0.2em] uppercase text-sm border-b border-dourado/50 pb-2 hover:text-bordo hover:border-bordo transition-colors duration-500"
          >
            Abra o nosso convite
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <main className="w-full bg-marfim text-marrom overflow-hidden relative selection:bg-dourado selection:text-white">
      
      {/* GLOBAL LUXURY FRAME */}
      <div className="fixed inset-4 md:inset-8 border border-dourado/20 pointer-events-none rounded-sm z-50"></div>
      <div className="fixed inset-5 md:inset-9 border border-dourado/10 pointer-events-none rounded-sm z-50"></div>

      {/* ABSTRACT WATERCOLOR ACCENTS (CSS BASED) */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-bordo rounded-full mix-blend-multiply blur-[120px] opacity-[0.07] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-ambar rounded-full mix-blend-multiply blur-[120px] opacity-[0.07] pointer-events-none z-0"></div>
      <div className="fixed top-[40%] right-[-5%] w-[30vw] h-[30vw] bg-rosa rounded-full mix-blend-multiply blur-[100px] opacity-[0.05] pointer-events-none z-0"></div>

      {/* HERO SECTION */}
      <section className="min-h-screen relative flex flex-col items-center justify-center p-6 text-center z-10 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 1.5, ease: easing }}
          className="flex flex-col items-center"
        >
          <div className="text-4xl md:text-5xl font-titulo text-dourado mb-8 flex items-center justify-center gap-4">
            M <Heart size={20} className="text-bordo" strokeWidth={1} fill="currentColor" opacity={0.2} /> L
          </div>
          
          <h1 className="text-6xl md:text-8xl font-caligrafia text-bordo mb-2 leading-tight">
            Maria Eduarda
          </h1>
          <span className="text-3xl md:text-5xl font-titulo text-dourado/70 italic my-2">&</span>
          <h1 className="text-6xl md:text-8xl font-caligrafia text-bordo mt-2 leading-tight mb-8">
            Lucas Freire
          </h1>

          <div className="w-px h-16 bg-gradient-to-b from-dourado to-transparent mx-auto my-6"></div>

          <p className="font-titulo italic text-xl md:text-2xl text-marrom max-w-lg mx-auto mb-10 leading-relaxed px-4">
            "Para que todos vejam, e saibam, e considerem, e juntamente entendam que a mão do Senhor fez isso."
          </p>

          <div className="text-dourado font-titulo tracking-[0.3em] text-sm md:text-base uppercase border-y border-dourado/30 py-4 px-8 max-w-xs mx-auto">
            01 • Maio • 2027
          </div>
        </motion.div>
      </section>

      {/* COUNTDOWN SECTION */}
      <section className="min-h-[80vh] py-24 px-6 flex flex-col items-center justify-center text-center relative z-10">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.5 }}>
          <h2 className="font-titulo text-4xl text-marrom mb-4">O dia em que seremos um</h2>
          <p className="italic font-titulo text-xl text-bordo mb-16">Cada segundo nos aproxima do nosso para sempre.</p>
          
          <div className="flex gap-6 md:gap-12 font-titulo text-bordo justify-center items-center">
            {[
              { label: 'DIAS', value: timeLeft.days },
              { label: 'HORAS', value: timeLeft.hours },
              { label: 'MINUTOS', value: timeLeft.minutes },
              { label: 'SEGUNDOS', value: timeLeft.seconds }
            ].map((item, i, arr) => (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center w-16 md:w-24">
                  <span className="text-5xl md:text-7xl mb-4 font-light">{item.value.toString().padStart(2, '0')}</span>
                  <span className="text-[10px] md:text-xs tracking-[0.3em] text-dourado font-semibold">{item.label}</span>
                </div>
                {i !== arr.length - 1 && (
                  <div className="w-px h-16 bg-dourado/30 hidden md:block"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </section>

      {/* DETAILS SECTION */}
      <section className="py-32 px-6 flex flex-col items-center justify-center text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.5 }}>
          <div className="w-px h-24 bg-gradient-to-b from-transparent via-dourado to-transparent mx-auto mb-12"></div>
          
          <h2 className="font-titulo text-4xl text-marrom mb-12">Onde e Quando</h2>
          
          <div className="font-titulo text-6xl md:text-8xl text-dourado mb-4">01</div>
          <div className="text-xl md:text-2xl text-marrom tracking-widest uppercase mb-8">Maio 2027</div>
          <div className="text-lg text-bordo italic mb-12">Sábado, às 16h30</div>

          <div className="mb-16">
            <h3 className="font-titulo text-2xl text-marrom mb-2">Ilha Festas Eventos</h3>
            <div className="w-12 h-px bg-dourado mx-auto mt-4"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
             <button className="flex items-center gap-3 px-8 py-4 bg-transparent border border-dourado text-dourado font-titulo tracking-widest text-sm uppercase hover:bg-dourado hover:text-marfim transition-all duration-500">
               <CalendarHeart size={18} /> Adicionar à agenda
             </button>
             <button className="flex items-center gap-3 px-8 py-4 bg-bordo text-marfim font-titulo tracking-widest text-sm uppercase hover:bg-bordo/80 transition-all duration-500">
               <MapPin size={18} /> Como chegar
             </button>
          </div>
        </motion.div>
      </section>
      
      {/* FOOTER */}
      <section className="py-32 px-6 text-center relative z-10 flex flex-col items-center">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 2 }}>
          <div className="font-caligrafia text-5xl md:text-6xl text-dourado mb-6">Até o nosso grande dia</div>
          <div className="text-sm tracking-[0.4em] text-marrom font-titulo uppercase mb-12">Maria Eduarda & Lucas Freire</div>
          <Heart size={24} className="text-bordo mx-auto" strokeWidth={1} fill="currentColor" opacity={0.3} />
        </motion.div>
      </section>
    </main>
  );
}