import React, { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const heartsRef = useRef([]);

  useEffect(() => {
    // manual split text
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

    const titleChars = splitText(titleRef.current);
    const subtitleChars = splitText(subtitleRef.current);

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(titleChars, 
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.05 }
    )
    .fromTo(subtitleChars, 
      { opacity: 0, y: 30, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.02 },
      "-=0.5"
    )
    .fromTo('.scroll-indicator', 
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, repeat: -1, yoyo: true },
      "-=0.5"
    );

    // Floating hearts
    heartsRef.current.forEach((heart, i) => {
      gsap.to(heart, {
        y: "-100vh",
        x: `+=${Math.random() * 200 - 100}`,
        rotation: Math.random() * 360,
        duration: 5 + Math.random() * 5,
        repeat: -1,
        delay: Math.random() * 5,
        ease: "none",
        opacity: 0,
        onStart: () => gsap.set(heart, { opacity: 0.6, y: "100vh" })
      });
    });

    // Parallax mouse move
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 40;
      const yPos = (clientY / window.innerHeight - 0.5) * 40;

      gsap.to('.parallax-layer', {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToNext = () => {
    gsap.to(window, { duration: 1.5, scrollTo: "#cards", ease: "power4.inOut" });
  };

  return (
    <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-luxury-deep">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-deep/20 via-luxury-rose/10 to-luxury-deep" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-luxury-rose/20 blur-[120px] rounded-full" />
      
      {/* Floating Hearts */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (heartsRef.current[i] = el)}
          className="absolute text-luxury-rose/40 pointer-events-none"
          style={{ 
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 10}px` 
          }}
        >
          ❤️
        </div>
      ))}

      {/* Content */}
      <div className="parallax-layer z-10 text-center px-4">
        <h1 
          ref={titleRef}
          className="text-6xl md:text-8xl font-playfair font-bold text-white mb-6 drop-shadow-2xl"
        >
          Hi My Piddu 💖
        </h1>
        <p 
          ref={subtitleRef}
          className="text-xl md:text-2xl font-inter text-luxury-rose font-light tracking-widest uppercase italic"
        >
          I built something magical just for you...
        </p>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="scroll-indicator absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer z-20 group"
      >
        <span className="text-sm font-inter tracking-tighter text-white/50 group-hover:text-luxury-rose transition-colors uppercase">Explore our magic</span>
        <ChevronDown className="text-white/30 group-hover:text-luxury-rose transition-colors" size={32} />
      </button>
    </section>
  );
};

export default Hero;
