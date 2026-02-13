import React, { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { triggerProposalConfetti } from '../utils/confetti';
import { Heart } from 'lucide-react';

const FinalSection = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    // Spotlight movement
    const handleMouseMove = (e) => {
        if (!spotlightRef.current) return;
        const { clientX, clientY } = e;
        gsap.to(spotlightRef.current, {
            cx: clientX,
            cy: clientY,
            duration: 0.5,
            ease: "power2.out"
        });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Entrance animation
    const splitText = (el) => {
        const text = el.innerText;
        el.innerHTML = '';
        text.split('').forEach((char) => {
          const span = document.createElement('span');
          span.innerText = char === ' ' ? '\u00A0' : char;
          span.style.display = 'inline-block';
          el.appendChild(span);
        });
        return el.querySelectorAll('span');
    };

    const chars = splitText(titleRef.current);
    gsap.fromTo(chars,
        { opacity: 0, y: 100, filter: 'blur(20px)' },
        { 
            opacity: 1, 
            y: 0, 
            filter: 'blur(0px)', 
            duration: 2, 
            stagger: 0.1, 
            ease: "power4.out",
            scrollTrigger: {
                trigger: titleRef.current,
                start: "top 80%",
            }
        }
    );

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleProposal = (response) => {
    triggerProposalConfetti();
    
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-luxury-deep/90 backdrop-blur-3xl pointer-events-none opacity-0';
    overlay.innerHTML = `
        <div class="text-center">
            <h2 class="text-7xl md:text-9xl font-playfair italic text-white mb-8 opacity-0 scale-50">My Only One.</h2>
            <p class="text-luxury-rose text-2xl font-inter tracking-[0.5em] uppercase opacity-0">I Love You Forever</p>
        </div>
    `;
    document.body.appendChild(overlay);

    const tl = gsap.timeline();
    tl.to(overlay, { opacity: 1, duration: 1.5, ease: "power4.out" })
      .to(overlay.querySelector('h2'), { opacity: 1, scale: 1, duration: 2, ease: "elastic.out(1, 0.3)" }, "-=0.5")
      .to(overlay.querySelector('p'), { opacity: 1, y: -20, duration: 1.5, ease: "power4.out" }, "-=1")
      .to(overlay, { opacity: 0, duration: 2, delay: 3, onComplete: () => overlay.remove() });
  };

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center bg-black overflow-hidden py-24">
      {/* Interactive Spotlight Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <defs>
          <mask id="spotlight-mask">
            <rect width="100%" height="100%" fill="white" />
            <circle ref={spotlightRef} r="250" fill="black" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="rgba(0,0,0,0.85)" mask="url(#spotlight-mask)" />
      </svg>

      <div className="relative z-20 text-center px-4 max-w-4xl">
        <Heart className="text-luxury-rose mx-auto mb-12 animate-pulse" size={64} fill="currentColor" />
        
        <h2 
          ref={titleRef}
          className="text-5xl md:text-8xl font-playfair font-bold text-white mb-16 leading-tight"
        >
          Will you continue this forever with me?
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12">
          <button 
            onClick={() => handleProposal('yes')}
            className="luxury-button group relative overflow-hidden px-16 py-6 text-2xl"
          >
            <span className="relative z-10 flex items-center gap-4">
              Yes 💖 <Sparkle size={24} />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>

          <button 
            onClick={() => handleProposal('always')}
            className="luxury-button-outline px-16 py-6 text-2xl border-white/20 text-white hover:border-luxury-gold hover:text-luxury-gold"
          >
            Always 💍
          </button>
        </div>
      </div>

      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,77,136,0.1)_0%,transparent_70%)]" />
    </section>
  );
};

const Sparkle = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
);

export default FinalSection;
