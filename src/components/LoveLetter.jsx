import React, { useState, useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { triggerConfetti } from '../utils/confetti';
import { Lock, Heart, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LoveLetter = () => {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const letterRef = useRef(null);
  const navigate = useNavigate();

  const handleUnlock = (e) => {
    e.preventDefault();
    if (password.toLowerCase() === 'forever' || password.toLowerCase() === 'love') {
        setIsUnlocked(true);
        triggerConfetti();
    } else {
        setError(true);
        setTimeout(() => setError(false), 800);
    }
  };

  useEffect(() => {
    if (isUnlocked) {
        const lines = letterRef.current.querySelectorAll('.letter-line');
        gsap.fromTo(lines,
            { opacity: 0, y: 20, filter: 'blur(10px)' },
            { 
                opacity: 1, 
                y: 0, 
                filter: 'blur(0px)', 
                duration: 1.5, 
                stagger: 0.8, 
                ease: "power2.out" 
            }
        );

        // Floating sparkles
        const sparkles = [...Array(30)].map((_, i) => {
            const sparkle = document.createElement('div');
            sparkle.className = 'fixed pointer-events-none text-luxury-gold/40 z-0';
            sparkle.innerHTML = '✦';
            sparkle.style.left = `${Math.random() * 100}%`;
            sparkle.style.top = `${Math.random() * 100}%`;
            sparkle.style.fontSize = `${Math.random() * 20 + 10}px`;
            document.body.appendChild(sparkle);

            gsap.to(sparkle, {
                y: "-200%",
                x: `+=${Math.random() * 200 - 100}`,
                opacity: 0,
                duration: 5 + Math.random() * 5,
                repeat: -1,
                ease: "none"
            });
            return sparkle;
        });

        return () => sparkles.forEach(s => s.remove());
    }
  }, [isUnlocked]);

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <button 
            onClick={() => navigate('/')}
            className="fixed top-10 left-10 text-white/50 hover:text-white flex items-center gap-2 transition-colors uppercase tracking-widest text-xs"
        >
            <ArrowLeft size={16} /> Back to Magic
        </button>

        <form onSubmit={handleUnlock} className={`glass-card p-12 max-w-md w-full text-center transition-transform duration-300 ${error ? 'animate-shake' : ''}`}>
          <div className="w-16 h-16 bg-luxury-rose/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-luxury-rose/50">
            <Lock className="text-luxury-rose" size={24} />
          </div>
          <h2 className="text-3xl font-playfair font-bold text-white mb-4">Enter Password</h2>
          <p className="text-white/40 mb-8 text-sm uppercase tracking-widest italic">Hint: What we have is...</p>
          
          <input 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white text-center focus:outline-none focus:border-luxury-rose/50 transition-colors mb-6"
            placeholder="......"
          />
          
          <button type="submit" className="luxury-button w-full">
            Unlock My Heart
          </button>
        </form>

        <style jsx>{`
            .animate-shake { animation: shake 0.5s linear; }
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                20%, 60% { transform: translateX(-10px); }
                40%, 80% { transform: translateX(10px); }
            }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-deep relative overflow-hidden flex flex-col items-center justify-center p-8 py-24">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,77,136,0.15)_0%,transparent_70%)]" />
        
        <div ref={letterRef} className="max-w-3xl w-full relative z-10">
            <div className="text-center mb-16">
                <Heart className="text-luxury-rose mx-auto mb-6 fill-luxury-rose animate-pulse" size={32} />
                <div className="h-px w-24 bg-luxury-gold/50 mx-auto" />
            </div>

            <div className="space-y-12 text-center md:text-left">
                <p className="letter-line text-2xl md:text-3xl font-playfair italic text-white leading-relaxed">
                    My Dearest Piddu Badmash,
                </p>
                
                <p className="letter-line text-xl md:text-2xl font-inter font-light text-white/80 leading-loose">
                    Every laugh we share, every challenge we overcome, and every quiet breath in between is a testament to the magic we've built. I promise to hold your hand through the storms and dance with you in the golden light.
                </p>
                <p className="letter-line text-3xl md:text-4xl font-playfair italic text-luxury-gold mt-16">
                    You are my forever.
                </p>
                
                <div className="letter-line pt-16 flex flex-col items-center">
                    <div className="h-px w-32 bg-luxury-rose/50 mb-4" />
                    <p className="font-playfair text-xl text-white/50 tracking-[0.3em] uppercase">Always Yours</p>
                </div>
            </div>
            
            <button 
                onClick={() => navigate('/')}
                className="letter-line mt-24 text-white/30 hover:text-luxury-rose flex items-center gap-2 transition-colors uppercase tracking-widest text-xs mx-auto"
            >
                <ArrowLeft size={16} /> Return to our story
            </button>
        </div>
    </div>
  );
};

export default LoveLetter;
