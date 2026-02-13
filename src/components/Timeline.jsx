import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../animations/gsapConfig';

const TimelineEvent = ({ title, date, description, side, image, index }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const circleRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play reverse play reverse"
      }
    });

    tl.fromTo(textRef.current,
      { x: side === 'left' ? -100 : 100, opacity: 0, filter: 'blur(10px)' },
      { x: 0, opacity: 1, filter: 'blur(0px)', duration: 1, ease: "power4.out" }
    )
    .fromTo(circleRef.current,
      { scale: 0, backgroundColor: "#ff4d88" },
      { scale: 1, backgroundColor: "#ffd700", duration: 0.5, boxShadow: "0 0 20px #ffd700" },
      "-=0.7"
    )
    .fromTo(imageRef.current,
      { scale: 0.8, opacity: 0, rotateY: side === 'left' ? 20 : -20 },
      { scale: 1, opacity: 1, rotateY: 0, duration: 1.2, ease: "back.out(1.7)" },
      "-=1"
    );
  }, [side]);

  return (
    <div ref={containerRef} className={`flex w-full mb-32 items-center justify-between ${side === 'right' ? 'flex-row-reverse' : ''}`}>
      <div className="w-[45%] group overflow-hidden rounded-2xl aspect-video relative border border-white/10 shadow-2xl">
        <div ref={imageRef} className="w-full h-full relative">
            <img 
                src={image} 
                alt={title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-deep/80 via-transparent to-transparent opacity-60" />
            <div className="absolute inset-0 border-2 border-luxury-gold/0 group-hover:border-luxury-gold/50 transition-colors duration-500 rounded-2xl pointer-events-none" />
        </div>
      </div>
      
      <div className="relative z-10 mx-4">
        <div ref={circleRef} className="w-4 h-4 rounded-full bg-luxury-rose border-2 border-white shadow-[0_0_10px_rgba(255,77,136,0.5)]" />
      </div>

      <div ref={textRef} className={`w-[45%] glass-card p-8 ${side === 'left' ? 'text-right' : 'text-left'} border-luxury-rose/10 hover:border-luxury-rose/40 transition-colors group`}>
        <span className="text-luxury-gold font-inter text-sm tracking-widest uppercase mb-2 block group-hover:tracking-[0.2em] transition-all duration-500">{date}</span>
        <h3 className="text-3xl font-playfair font-bold text-white mb-4 group-hover:text-luxury-rose transition-colors duration-500">{title}</h3>
        <p className="text-white/60 font-inter leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const Timeline = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  const events = [
    { title: "The First Connection", date: "Initial Whisper", description: "Where it all began. A simple notification that changed everything forever.", side: "right", image: "/img1.jpeg" },
    { title: "Endless Conversations", date: "The Deepening", description: "Hours turned into minutes as we discovered pieces of each other's souls.", side: "left", image: "/img2.jpeg" },
    { title: "The Magic Meet", date: "Reality Check", description: "The moment the digital world became color and warmth in person.", side: "right", image: "/img3.jpeg" },
    { title: "Storms & Stillness", date: "Building Strength", description: "Navigating life together, finding home in each other's arms through every season.", side: "left", image: "/img4.jpeg" },
    { title: "Our Today", date: "The Present Perfection", description: "Every morning with you is a gift I never knew I deserved.", side: "right", image: "/img5.jpeg" },
  ];

  useEffect(() => {
    gsap.fromTo(lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 20%",
          end: "bottom 20%",
          scrub: 1,
        }
      }
    );
  }, []);

  return (
    <section id="timeline" ref={containerRef} className="py-32 px-4 bg-luxury-deep relative">
      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold text-white mb-6">Our Narrative</h2>
          <p className="text-white/40 italic font-inter tracking-[0.2em]">A journey of a thousand heartbeats</p>
        </div>

        {/* Timeline Axis */}
        <div className="absolute left-1/2 top-[150px] bottom-0 w-[2px] bg-white/10 -translate-x-1/2" />
        <div 
          ref={lineRef} 
          className="absolute left-1/2 top-[150px] bottom-0 w-[2px] bg-gradient-to-b from-luxury-rose via-luxury-gold to-luxury-rose -translate-x-1/2 origin-top shadow-[0_0_15px_rgba(255,77,136,0.3)]" 
        />

        <div className="relative mt-20">
          {events.map((event, index) => (
            <TimelineEvent key={index} {...event} index={index} />
          ))}
        </div>

        <div className="mt-20 text-center">
            <div className="inline-block glass-card px-8 py-4 border-luxury-gold/50 animate-bounce">
                <p className="text-luxury-gold font-playfair text-xl italic">And our story continues...</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
