import confetti from 'canvas-confetti';

export const triggerConfetti = () => {
  const duration = 5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  const randomInRange = (min, max) => Math.random() * (max - min) + min;

  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    
    // Gold + Pink
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ['#ffd700', '#ff4d88', '#ffffff']
    });
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ['#ffd700', '#ff4d88', '#ffffff']
    });
  }, 250);
};

export const triggerProposalConfetti = () => {
    const scalar = 2;
    const heart = confetti.shapeFromPath({ path: 'M0 10 C0 6, 3 2, 10 2 C15 2, 20 6, 20 10 C20 18, 12 24, 10 26 C8 24, 0 18, 0 10' });

    confetti({
        shapes: [heart],
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff4d88', '#ffd700'],
        scalar
    });
};
