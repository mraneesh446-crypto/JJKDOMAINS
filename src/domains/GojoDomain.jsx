import React from 'react';
import { motion } from 'framer-motion';

export default function GojoDomain() {
    return (
        <motion.div 
            className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
        >
            <motion.div 
                className="absolute inset-0"
                style={{
                    background: "url('/unlimited_void.png') center/cover no-repeat",
                }}
                animate={{ scale: [1.05, 1.15], backgroundPosition: ["0% 50%", "100% 50%"] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear", repeatType: "mirror" }}
            />
            
            <motion.h1 
                className="font-cinzel text-7xl text-white whitespace-nowrap z-0 shadow-2xl"
                style={{ textShadow: '0 0 20px #000, 0 0 40px rgba(255,255,255,0.8)' }}
                initial={{ transform: 'scale(0.8)', opacity: 0 }}
                animate={{ transform: 'scale(1)', opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
            >
                領域展開 : 無量空処
            </motion.h1>
        </motion.div>
    )
}
