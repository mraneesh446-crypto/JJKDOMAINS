import React from 'react';
import { motion } from 'framer-motion';

export default function SukunaDomain() {
    return (
        <motion.div 
            className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
        >
            <motion.div 
                className="absolute inset-0"
                style={{
                    background: "url('/malevolent_shrine.png') center/cover no-repeat",
                    filter: "brightness(0.8)"
                }}
                animate={{ scale: [1, 1.1] }}
                transition={{ duration: 15, ease: "easeOut" }}
            />
            
            {/* Slash Effects using linear gradients */}
            <motion.div 
                className="absolute inset-0 mix-blend-color-dodge opacity-80"
                style={{
                    backgroundImage: `
                        linear-gradient(45deg, transparent 48%, rgba(255,0,0,0.15) 49%, rgba(255,0,0,0.8) 50%, rgba(255,0,0,0.15) 51%, transparent 52%),
                        linear-gradient(-45deg, transparent 48%, rgba(255,0,0,0.15) 49%, rgba(255,0,0,0.8) 50%, rgba(255,0,0,0.15) 51%, transparent 52%)
                    `,
                    backgroundSize: '150px 150px'
                }}
                animate={{ backgroundPosition: ["0px 0px", "150px 150px"] }}
                transition={{ duration: 0.3, ease: 'linear', repeat: Infinity }}
            />

            <motion.h1 
                className="font-cinzel text-7xl text-[#ff3333] whitespace-nowrap z-0 shadow-2xl"
                style={{ textShadow: '0 0 20px #ff0033, 0 0 40px #000000, 0 0 60px #800000' }}
                initial={{ transform: 'scale(1.2)' }}
                animate={{ transform: 'scale(1)', x: [-2, 2, -2] }} /* Quick shake */
                transition={{ 
                    scale: { duration: 0.5 },
                    x: { duration: 0.1, repeat: Infinity } 
                }}
            >
                領域展開 : 伏魔御廚子
            </motion.h1>
        </motion.div>
    )
}
