import React from 'react';
import { motion } from 'framer-motion';

export default function MegumiDomain() {
    return (
        <motion.div 
            className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
                background: 'url("/megumi_domain.png") center/cover no-repeat'
            }}
        >
            {/* Liquid Ink Pool effect */}
            <motion.div 
                className="absolute inset-0 mix-blend-screen opacity-50"
                style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
                    filter: 'contrast(300%) brightness(100%)'
                }}
                animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear", repeatType: "reverse" }}
            />
            {/* Swirling Shadows */}
            <motion.div 
                 className="absolute inset-x-0 bottom-0 h-[60vh] bg-gradient-to-t from-[#21004a] to-transparent blur-[100px]"
                 animate={{ scaleY: [1, 1.2, 1], y: [0, -20, 0] }}
                 transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <motion.h1 
                className="font-cinzel text-7xl text-white whitespace-nowrap z-0 origin-center mix-blend-color-dodge"
                style={{ textShadow: '0 0 40px #21004a, 0 0 100px #000' }}
                initial={{ filter: 'blur(10px)', y: 50 }}
                animate={{ filter: 'blur(0px)', y: 0 }}
                transition={{ duration: 2 }}
            >
                領域展開 : 嵌合暗翳庭
            </motion.h1>
            <h2 className="absolute top-1/2 mt-20 text-3xl font-bold tracking-[1em] text-[#ab7aff] opacity-60 mix-blend-screen">CHIMERA SHADOW GARDEN</h2>
        </motion.div>
    )
}
