import React from 'react';
import { motion } from 'framer-motion';

export default function YutaDomain() {
    return (
        <motion.div 
            className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            style={{
                background: 'url("/yuta_domain.png") center/cover no-repeat',
                backgroundBlendMode: 'multiply'
            }}
        >
            {/* Floating Katanas SVG background */}
            <div className="absolute inset-0 overflow-hidden opacity-30">
                {[...Array(15)].map((_, i) => (
                    <motion.svg 
                        key={i}
                        className="absolute w-32 h-32 text-gray-400 drop-shadow-[0_0_15px_#e2a3ff]"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            transform: `rotate(${Math.random() * 360}deg)`
                        }}
                        animate={{
                            y: [0, -40, 0],
                            rotate: [null, Math.random() * 20 - 10]
                        }}
                        transition={{ duration: 4 + Math.random() * 4, repeat: Infinity, ease: "easeInOut" }}
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"
                    >
                        {/* Katana path representation */}
                        <path d="M14 2L2 14v4h4L18 6" />
                        <path d="M14 2l4 4" />
                        <path d="M14 6l-4-4" />
                        <circle cx="16" cy="8" r="2" />
                    </motion.svg>
                ))}
            </div>

            {/* Glowing Ring Border effect via CSS inset box-shadow trick */}
            <motion.div 
                className="absolute inset-8 rounded-3xl border border-[#e2a3ff] pointer-events-none"
                style={{ boxShadow: 'inset 0 0 50px #e2a3ff, 0 0 50px #e2a3ff' }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 0.6, scale: 1 }}
                transition={{ duration: 2 }}
            />

            <motion.h1 
                className="font-cinzel text-7xl text-white whitespace-nowrap z-0 origin-center"
                style={{ textShadow: '0 0 20px #e2a3ff, 0 0 60px #fff' }}
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
            >
                領域展開 : 真贋相愛
            </motion.h1>
            <h2 className="absolute top-1/2 mt-20 text-3xl font-bold tracking-[0.8em] text-[#e2a3ff]">AUTHENTIC MUTUAL LOVE</h2>
        </motion.div>
    )
}
