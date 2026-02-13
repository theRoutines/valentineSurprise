import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from '@studio-freight/lenis'
import Hero from './components/Hero'
import GreetingCards from './components/GreetingCards'
import Timeline from './components/Timeline'
import MemoryGallery from './components/MemoryGallery'
import FinalSection from './components/FinalSection'
import QRSection from './components/QRSection'
import LoveLetter from './components/LoveLetter'
import BackgroundMusic from './components/BackgroundMusic'
import { gsap } from './animations/gsapConfig'

function App() {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Easter Egg: 5 clicks anywhere
  useEffect(() => {
    let clickCount = 0;
    let timer;

    const handleClick = () => {
      clickCount++;
      clearTimeout(timer);
      timer = setTimeout(() => {
        clickCount = 0;
      }, 1000);

      if (clickCount === 5) {
        // Trigger secret message
        const secretOverlay = document.createElement('div');
        secretOverlay.className = 'fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-2xl pointer-events-none opacity-0';
        secretOverlay.innerHTML = `<h1 class="text-6xl md:text-9xl font-playfair italic text-white text-center opacity-0 scale-50">You are my forever.</h1>`;
        document.body.appendChild(secretOverlay);

        const tl = gsap.timeline({ onComplete: () => secretOverlay.remove() });
        tl.to(secretOverlay, { opacity: 1, duration: 1, ease: "power4.out" })
          .to(secretOverlay.querySelector('h1'), { opacity: 1, scale: 1, duration: 2, ease: "elastic.out(1, 0.3)" }, "-=0.5")
          .to(secretOverlay, { opacity: 0, duration: 2, delay: 2, ease: "power4.in" });
        
        clickCount = 0;
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="relative">
      <Routes>
        <Route path="/" element={
          <main>
            <Hero />
            <GreetingCards />
            <Timeline />
            <MemoryGallery />
            <FinalSection />
            <QRSection />
          </main>
        } />
        <Route path="/forever" element={<LoveLetter />} />
      </Routes>
      <BackgroundMusic />
    </div>
  )
}

export default App
