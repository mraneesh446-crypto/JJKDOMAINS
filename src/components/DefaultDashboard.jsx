import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function DefaultDashboard({ currentDomain, setCurrentDomain, energyLevel, videoRef, canvasRef }) {
    const isDomainActive = currentDomain !== 'none';
    
    // Dynamic color mapping
    const getColors = () => {
        switch (currentDomain) {
            case 'gojo': return { accent: '#00f3ff', bg: 'rgba(0, 5, 20, 0.15)' };
            case 'sukuna': return { accent: '#ff0033', bg: 'rgba(20, 0, 0, 0.15)' };
            case 'megumi': return { accent: '#21004a', bg: 'rgba(10, 0, 20, 0.5)' };
            case 'yuta': return { accent: '#e2a3ff', bg: 'rgba(50, 0, 60, 0.4)' };
            case 'mahito': return { accent: '#62ff70', bg: 'rgba(5, 20, 5, 0.4)' };
            case 'hakari': return { accent: '#ffd700', bg: 'rgba(40, 30, 0, 0.5)' };
            default: return { accent: '#4a90e2', bg: 'rgba(10, 10, 10, 0.7)' };
        }
    };
    
    const colors = getColors();
    const style = { '--accent-color': colors.accent };

    const isMegumi = currentDomain === 'megumi';
    const isYuta = currentDomain === 'yuta';
    const isMahito = currentDomain === 'mahito';

    // Draggable constraints for Megumi ink pool
    const dragConstraints = isMegumi ? { left: -50, right: 50, top: -50, bottom: 50 } : false;

    return (
        <motion.div 
            className="absolute inset-0 z-10 flex flex-col p-8 transition-colors duration-1000"
            style={{ 
                backgroundColor: colors.bg, 
                ...style,
                backdropFilter: isYuta ? 'blur(10px)' : 'none',
                mixBlendMode: isMegumi ? 'multiply' : 'normal',
                filter: isMegumi ? 'blur(0.5px)' : 'none'
            }}
            initial={{ opacity: 1 }}
            animate={{
                opacity: isDomainActive ? 0.05 : 1, // Drops nearly invisible when domain is active
                scale: isMahito && !isDomainActive ? [1, 1.02, 1] : 1
            }}
            whileHover={{ opacity: 1 }} // Hovering your mouse instantly reveals the dashboard again!
            transition={{ opacity: { duration: 1 }, scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        >
            <motion.header 
                className="flex justify-between items-center mb-8 pb-4 border-b border-gray-700 pointer-events-auto"
                drag={isMegumi} dragConstraints={dragConstraints}
            >
                <div>
                    <h1 className="font-cinzel text-4xl uppercase tracking-widest text-[var(--accent-color)]" style={{ textShadow: `0 0 10px ${colors.accent}` }}>
                        Cursed Energy Tracker
                    </h1>
                </div>
                <div className="flex gap-4">
                    <select 
                        value={currentDomain} 
                        onChange={(e) => setCurrentDomain(e.target.value)}
                        className="bg-black border border-[var(--accent-color)] text-white px-3 py-2 rounded font-bold cursor-pointer"
                    >
                        <option value="none">Cancel Domain</option>
                        <option value="gojo">Unlimited Void (Gojo)</option>
                        <option value="sukuna">Malevolent Shrine (Sukuna)</option>
                        <option value="megumi">Chimera Shadow (Megumi)</option>
                        <option value="yuta">Authentic Love (Yuta)</option>
                        <option value="mahito">Perfection (Mahito)</option>
                        <option value="hakari">Idle Death (Hakari)</option>
                    </select>
                    <div className="text-xl font-bold bg-black/50 px-4 py-2 rounded border border-[var(--accent-color)] shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                        Domain: {currentDomain.toUpperCase()}
                    </div>
                </div>
            </motion.header>

            <div className="flex gap-8 flex-1 min-h-0 pointer-events-auto">
                <motion.div 
                    className="flex-2 relative bg-black border-2 border-[var(--accent-color)] rounded-lg overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.8)] flex justify-center items-center h-full max-w-[66%]"
                    drag={isMegumi} dragConstraints={dragConstraints}
                    whileHover={isMahito ? { scale: 1.05 } : {}}
                >
                    <video ref={videoRef} className="hidden" autoPlay playsInline />
                    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-contain -scale-x-100 bg-black" />
                    
                    <div className="absolute inset-0 pointer-events-none z-10 w-full h-full">
                        <motion.div 
                            className="absolute top-0 left-0 right-0 h-0.5 bg-[var(--accent-color)] opacity-50 shadow-[0_0_10px_var(--accent-color)]"
                            animate={{ top: ['0%', '100%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        />
                        <div className="absolute top-5 left-5 w-8 h-8 border-t-4 border-l-4 border-[var(--accent-color)] opacity-80" />
                        <div className="absolute top-5 right-5 w-8 h-8 border-t-4 border-r-4 border-[var(--accent-color)] opacity-80" />
                        <div className="absolute bottom-5 left-5 w-8 h-8 border-b-4 border-l-4 border-[var(--accent-color)] opacity-80" />
                        <div className="absolute bottom-5 right-5 w-8 h-8 border-b-4 border-r-4 border-[var(--accent-color)] opacity-80" />
                    </div>
                </motion.div>

                <motion.div 
                    className="flex-1 bg-black/60 rounded-lg p-6 border border-gray-700 backdrop-blur-md flex flex-col h-full"
                    drag={isMegumi} dragConstraints={dragConstraints}
                    whileHover={isMahito ? { scale: 1.05 } : {}}
                >
                    <h2 className="font-cinzel text-xl text-[var(--accent-color)] mb-6 border-b border-gray-700 pb-2">Hand Signs Detected</h2>
                    
                    <ul className="flex flex-col gap-4 flex-1 overflow-y-auto">
                        <SignItem name="Unlimited Void" req="Index + Middle" active={currentDomain==='gojo'} acc={colors.accent} color="#00f3ff" />
                        <SignItem name="Malevolent Shrine" req="Open Hand" active={currentDomain==='sukuna'} acc={colors.accent} color="#ff0033" />
                        <SignItem name="Chimera Shadow" req="Index + Pinky" active={currentDomain==='megumi'} acc={colors.accent} color="#21004a"/>
                        <SignItem name="Authentic Love" req="Ring + Pinky" active={currentDomain==='yuta'} acc={colors.accent} color="#e2a3ff"/>
                        <SignItem name="Emb. of Perfection" req="Thumb + Pinky" active={currentDomain==='mahito'} acc={colors.accent} color="#62ff70"/>
                        <SignItem name="Idle Death Gamble" req="Thumb + Index" active={currentDomain==='hakari'} acc={colors.accent} color="#ffd700"/>
                        <SignItem name="Cancel Domain" req="Fist" active={currentDomain==='none'} acc={colors.accent} color="#fff"/>
                    </ul>
                    
                    <div className="mt-auto pt-6">
                        <div className="font-bold uppercase text-sm tracking-wider mb-3">Cursed Energy Output</div>
                        <div className="h-6 bg-gray-900 rounded-full overflow-hidden border border-gray-700 relative">
                            <motion.div 
                                className="h-full bg-gradient-to-r from-black"
                                style={{ 
                                    width: `${energyLevel}%`,
                                    boxShadow: `0 0 15px ${colors.accent}`
                                }}
                                animate={{ backgroundColor: colors.accent }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

function SignItem({ name, req, active, acc, color }) {
    return (
        <motion.li 
            className="p-4 bg-black/50 rounded flex flex-col border-l-4 transition-colors"
            style={{ borderLeftColor: active ? acc : 'transparent' }}
            animate={{ 
                backgroundColor: active ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.5)',
                x: active ? 10 : 0
            }}
        >
            <span className="font-bold text-lg" style={{ color: active ? acc : '#fff' }}>{name}</span>
            <span className="text-sm text-gray-400 mt-1">{req}</span>
        </motion.li>
    )
}
