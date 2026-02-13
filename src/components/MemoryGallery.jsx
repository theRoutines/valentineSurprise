import React, { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';

const MemoryItem = ({ imageUrl, title, index }) => {
  const itemRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
        if (!itemRef.current) return;
        const { left, top, width, height } = itemRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;

        gsap.to(imageRef.current, {
            x: x * 30,
            y: y * 30,
            rotationY: x * 15,
            rotationX: -y * 15,
            duration: 0.6,
            ease: "power2.out"
        });
    };

    const handleMouseLeave = () => {
        gsap.to(imageRef.current, {
            x: 0,
            y: 0,
            rotationY: 0,
            rotationX: 0,
            duration: 1,
            ease: "elastic.out(1, 0.3)"
        });
    };

    const el = itemRef.current;
    if (el) {
        el.addEventListener('mousemove', handleMouseMove);
        el.addEventListener('mouseleave', handleMouseLeave);
    }

    // Entrance animation
    gsap.fromTo(itemRef.current,
        { opacity: 0, filter: 'blur(20px)', scale: 0.8 },
        {
            opacity: 1,
            filter: 'blur(0px)',
            scale: 1,
            duration: 1.5,
            ease: "power4.out",
            scrollTrigger: {
                trigger: itemRef.current,
                start: "top 90%",
            }
        }
    );

    return () => {
        if (el) {
            el.removeEventListener('mousemove', handleMouseMove);
            el.removeEventListener('mouseleave', handleMouseLeave);
        }
    };
  }, []);

  return (
    <div 
      ref={itemRef} 
      className={`relative group overflow-hidden rounded-2xl aspect-[4/5] perspective-1000 ${index % 2 === 0 ? 'mt-0' : 'mt-12 md:mt-24'}`}
    >
      <div 
        ref={imageRef}
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-deep via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h4 className="text-2xl font-playfair font-bold text-white drop-shadow-lg">{title}</h4>
        <div className="h-[2px] w-0 group-hover:w-16 bg-luxury-gold transition-all duration-500 mt-2" />
      </div>
    </div>
  );
};

const MemoryGallery = () => {
  const images = [
    { title: "Moments of Gold", url: "/cin1.jpeg" },
    { title: "Eternal Grace", url: "/cin2.jpeg" },
    { title: "Pure Serenity", url: "/cin3.jpeg" },
    { title: "Magic Evenings", url: "/cin4.jpeg" },
    { title: "Heartfelt Gaze", url: "/cin5.jpeg" },
    { title: "Silent Vows", url: "/cin6.jpeg" },
  ];

  return (
    <section id="gallery" className="py-32 px-4 bg-luxury-deep relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-luxury-gold/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
            <div className="max-w-xl">
                <h2 className="text-6xl md:text-7xl font-playfair font-bold text-white mb-6">Cinematic Memories</h2>
                <p className="text-luxury-rose font-inter tracking-widest uppercase">Captured in time, held in heart.</p>
            </div>
            <p className="text-white/40 italic max-w-sm text-right font-inter leading-relaxed">
                "We do not remember days, we remember moments."
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {images.map((img, index) => (
            <MemoryItem key={index} index={index} imageUrl={img.url} title={img.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoryGallery;
