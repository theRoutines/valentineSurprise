import React, { useState, useEffect, useRef } from 'react';
import { Music, Music2 } from 'lucide-react';
import { gsap } from '../animations/gsapConfig';

const BackgroundMusic = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        // Create audio element
        const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); // Placeholder romantic music
        audio.loop = true;
        audio.volume = 0;
        audioRef.current = audio;

        return () => {
            audio.pause();
            audio.src = '';
        };
    }, []);

    const toggleMusic = () => {
        if (isPlaying) {
            gsap.to(audioRef.current, { volume: 0, duration: 2, onComplete: () => audioRef.current.pause() });
        } else {
            audioRef.current.play();
            gsap.to(audioRef.current, { volume: 0.3, duration: 2 });
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <button 
            onClick={toggleMusic}
            className="fixed bottom-6 right-6 z-[100] w-12 h-12 glass-card flex items-center justify-center border-luxury-rose/30 hover:border-luxury-rose transition-all group"
        >
            <div className={`absolute inset-0 bg-luxury-rose/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500`} />
            {isPlaying ? (
                <Music className="text-luxury-rose animate-spin-slow" size={20} />
            ) : (
                <Music2 className="text-white/50" size={20} />
            )}
        </button>
    );
};

export default BackgroundMusic;
