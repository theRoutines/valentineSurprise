import React, { useEffect, useRef } from 'react';
import QRCode from 'react-qr-code';
import { gsap } from '../animations/gsapConfig';
import { QrCode, Lock, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QRSection = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 100 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.5, 
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  const handleManualEntry = () => {
    navigate('/forever');
  };

  return (
    <section className="py-32 px-4 bg-gradient-to-b from-black to-luxury-deep relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />
        
      <div ref={containerRef} className="max-w-4xl mx-auto">
        <div className="glass-card p-12 md:p-20 relative border-luxury-gold/20 overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-luxury-gold/10 rounded-full blur-3xl group-hover:bg-luxury-gold/20 transition-colors duration-700" />
            
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 mb-8">
                <Lock size={14} className="text-luxury-gold" />
                <span className="text-xs font-inter uppercase tracking-[0.2em] text-luxury-gold">Secret Access</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-6">A Letter For You</h2>
              <p className="text-white/60 font-inter text-lg leading-relaxed mb-8">
                Some words are too precious to be out in the open. 
                Scan this at 9 PM for something special... or use your private key.
              </p>
              
              <button 
                onClick={handleManualEntry}
                className="flex items-center gap-3 text-luxury-gold font-inter uppercase tracking-[0.2em] hover:gap-6 transition-all duration-500 group/btn"
              >
                Enter Secret Portal <ChevronRight className="group-hover/btn:scale-125 transition-transform" />
              </button>
            </div>

            <div className="relative group/qr">
                <div className="absolute inset-0 bg-luxury-gold/20 blur-2xl rounded-2xl scale-0 group-hover/qr:scale-100 transition-transform duration-700" />
                <div className="relative p-4 bg-white rounded-2xl shadow-[0_0_50px_rgba(255,215,0,0.2)]">
                    <QRCode 
                        value={`${window.location.origin}/forever`}
                        size={200}
                        fgColor="#2b0a1f"
                        level="H"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg">
                            <QrCode className="text-luxury-rose" size={24} />
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QRSection;
