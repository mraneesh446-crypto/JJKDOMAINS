import React from 'react';
import { motion } from 'framer-motion';

export default function MahitoDomain() {
    return (
        <motion.div 
            className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden bg-[#051108]"
            initial={{ filter: 'contrast(1)' }}
            animate={{ filter: 'contrast(1.2)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
        >
            {/* Organic displacement map definition */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <filter id="flesh-warp">
                    <feTurbulence type="fractalNoise" baseFrequency="0.01 0.05" numOctaves="3" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </svg>

            {/* Fleshy Background */}
            <motion.div 
                className="absolute inset-0 opacity-90"
                style={{ 
                    background: 'url("/mahito_domain.png") center/cover no-repeat',
                    filter: 'url(#flesh-warp) contrast(1.1)' 
                }}
                animate={{
                    scale: [1, 1.05, 1]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Giant grabbing hands */}
            <motion.div className="absolute top-0 left-0 text-gray-500 opacity-20 transform -translate-x-1/4 -translate-y-1/4 rotate-[130deg]">
                <HandSVG />
            </motion.div>
            <motion.div className="absolute bottom-0 right-0 text-gray-500 opacity-20 transform translate-x-1/4 translate-y-1/4 -rotate-[45deg]">
                <HandSVG />
            </motion.div>

            <motion.h1 
                className="font-cinzel text-7xl text-white whitespace-nowrap z-0 origin-center"
                style={{ textShadow: '0 0 20px #62ff70, 0 0 40px #203a22', filter: 'url(#flesh-warp)' }}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "anticipate" }}
            >
                領域展開 : 自閉円頓裹
            </motion.h1>
            <h2 className="absolute top-1/2 mt-20 text-3xl font-bold tracking-[0.5em] text-[#62ff70]">SELF-EMBODIMENT OF PERFECTION</h2>
        </motion.div>
    )
}

function HandSVG() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[800px] h-[800px]">
            {/* Simplified huge creepy hand icon */}
            <path d="M14.5 3a1.5 1.5 0 0 1 1.5 1.5v5H17A1.5 1.5 0 0 1 18.5 11v6a6.5 6.5 0 0 1-13 0v-4a1.5 1.5 0 0 1 3 0v4a3.5 3.5 0 0 0 7 0v-2.5h-1V6.5a1.5 1.5 0 0 1 3 0v3h1a1.5 1.5 0 0 1 3 0v4a8.5 8.5 0 0 1-17 0v-7A1.5 1.5 0 0 1 7 5h4V4.5A1.5 1.5 0 0 1 12.5 3h2z"/>
        </svg>
    )
}
