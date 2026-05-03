import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function HakariDomain() {
    const [luckState, setLuckState] = useState('Rolling...');
    const [isJackpot, setIsJackpot] = useState(false);
    const [luckyColor, setLuckyColor] = useState('#ffd700'); // Gold

    useEffect(() => {
        // Simple JavaScript 'luck' function
        let rolls = 0;
        const interval = setInterval(() => {
            const num = Math.floor(Math.random() * 999);
            setLuckState(num.toString().padStart(3, '0'));
            
            // Randomize neon colors based on the number
            const colors = ['#ff00ff', '#00ffff', '#ffff00', '#00ff00', '#ff0000'];
            setLuckyColor(colors[num % colors.length]);

            rolls++;
            if (rolls > 15) { // 1.5 seconds of rolling
                clearInterval(interval);
                setLuckState('7 7 7');
                setLuckyColor('#ffd700');
                setIsJackpot(true);
                
                // Celebratory Confetti using canvas-confetti
                const duration = 5000;
                const end = Date.now() + duration;

                const frame = () => {
                    confetti({
                        particleCount: 5,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0 },
                        colors: ['#ffd700', '#ff00ff', '#00ffff']
                    });
                    confetti({
                        particleCount: 5,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1 },
                        colors: ['#ffd700', '#ff00ff', '#00ffff']
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                };
                frame();
            }
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div 
            className="absolute inset-0 z-0 flex flex-col items-center justify-center overflow-hidden"
            style={{ 
                background: `radial-gradient(circle at center, #1a0033 0%, #000 100%)`,
                boxShadow: `inset 0 0 100px ${luckyColor}`
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <motion.div 
                className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 20px, #000 20px, #000 40px)'
                }}
            />

            <motion.div 
                className="font-bold text-9xl tracking-[0.2em] mb-12 shadow-2xl px-12 py-4 border-4 rounded-xl relative overflow-hidden"
                style={{ 
                    color: isJackpot ? '#ffd700' : luckyColor, 
                    borderColor: isJackpot ? '#ffd700' : luckyColor,
                    textShadow: `0 0 50px ${luckyColor}, 0 0 100px ${luckyColor}`,
                    background: 'rgba(0,0,0,0.8)'
                }}
                animate={isJackpot ? { scale: [1, 1.2, 1], rotate: [0, -5, 5, 0] } : {}}
                transition={{ duration: 0.5, repeat: isJackpot ? Infinity : 0 }}
            >
                {luckState}
            </motion.div>

            <motion.h1 
                className="font-cinzel text-6xl text-white whitespace-nowrap z-10"
                style={{ textShadow: `0 0 20px ${luckyColor}, 0 0 40px #fff` }}
            >
                領域展開 : 坐殺博徒
            </motion.h1>

            {isJackpot && (
                <motion.h2 
                    className="mt-6 text-5xl font-black italic tracking-widest text-[#ffd700]"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                >
                    JACKPOT!!!
                </motion.h2>
            )}
        </motion.div>
    )
}
