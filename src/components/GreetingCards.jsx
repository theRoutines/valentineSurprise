import React, { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { Sparkles, Heart, Moon } from 'lucide-react';

const Card = ({ icon: Icon, title, message, delay }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 50, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 1.2, 
        delay, 
        ease: "power4.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        }
      }
    );
  }, [delay]);

  return (
    <div 
      ref={cardRef}
      className="group perspective-1000 w-full h-[400px] cursor-pointer"
    >
      <div className="relative w-full h-full duration-700 preserve-3d group-hover:rotate-y-180 transition-transform">
        {/* Front */}
        <div className="absolute inset-0 glass-card p-8 flex flex-col items-center justify-center text-center backface-hidden border-luxury-gold/20 group-hover:border-luxury-gold transition-colors">
          <Icon className="text-luxury-gold mb-6 animate-pulse" size={48} />
          <h3 className="text-2xl font-playfair font-bold text-white mb-2">{title}</h3>
          <p className="text-white/40 font-inter text-sm uppercase tracking-widest">Hover to reveal</p>
          <div className="absolute bottom-4 right-4 opacity-10">
            <Icon size={100} />
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 glass-card p-8 flex flex-col items-center justify-center text-center rotate-y-180 backface-hidden border-luxury-rose/50 bg-gradient-to-br from-luxury-deep to-luxury-rose/20">
          <Heart className="text-luxury-rose mb-6 fill-luxury-rose" size={40} />
          <p className="text-xl font-playfair italic text-white leading-relaxed">
            "{message}"
          </p>
          <div className="mt-8">
            <div className="h-[1px] w-12 bg-luxury-gold mx-auto" />
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-luxury-gold/60">Forever Yours</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const GreetingCards = () => {
  const cards = [
    {
      icon: Sparkles,
      title: "The Spark",
      message: "You are my peace in chaos.",
      delay: 0.2
    },
    {
      icon: Heart,
      title: "The Soul",
      message: "With you, every moment feels like magic.",
      delay: 0.4
    },
    {
      icon: Moon,
      title: "The Forever",
      message: "I choose you. Every day. Forever.",
      delay: 0.6
    }
  ];

  return (
    <section id="cards" className="py-24 px-4 bg-luxury-deep relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">Whispers of the Heart</h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-luxury-gold to-transparent mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <Card key={index} {...card} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </section>
  );
};

export default GreetingCards;
