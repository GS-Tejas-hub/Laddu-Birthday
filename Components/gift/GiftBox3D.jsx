import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';

export default function GiftBox3D({ onOpen }) {
    const [isHovered, setIsHovered] = useState(false);
    const [isOpening, setIsOpening] = useState(false);

    const handleClick = () => {
        setIsOpening(true);
        setTimeout(() => {
            onOpen && onOpen();
        }, 1500);
    };

    return (
        <div className="relative flex items-center justify-center min-h-[400px]">
            {/* Sparkles around box */}
            {isHovered && !isOpening && (
                <>
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute"
                            initial={{ scale: 0, rotate: 0 }}
                            animate={{
                                scale: [0, 1, 0],
                                rotate: 360,
                                x: Math.cos(i * Math.PI / 4) * 100,
                                y: Math.sin(i * Math.PI / 4) * 100,
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.1
                            }}
                        >
                            <Sparkles className="w-4 h-4 text-yellow-400" />
                        </motion.div>
                    ))}
                </>
            )}

            {/* Gift Box */}
            <motion.div
                className="relative cursor-pointer"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                onClick={handleClick}
                whileHover={{ scale: 1.1 }}
                animate={isOpening ? {
                    scale: [1, 1.2, 0],
                    rotate: [0, 10, -10, 0],
                    opacity: [1, 1, 0]
                } : {}}
                transition={{ duration: 1.5 }}
            >
                <div className="relative">
                    {/* Box body */}
                    <motion.div
                        className="w-48 h-48 rounded-lg relative"
                        style={{
                            background: 'linear-gradient(135deg, #FFB6D9 0%, #E6B8FF 100%)',
                            boxShadow: '0 20px 60px rgba(255, 182, 217, 0.4)'
                        }}
                        animate={isOpening ? {
                            y: -200,
                            rotateX: -180
                        } : {}}
                    >
                        {/* Ribbon vertical */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full bg-yellow-300" />
                        {/* Ribbon horizontal */}
                        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-8 bg-yellow-300" />
                        {/* Bow */}
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                            <Gift className="w-12 h-12 text-yellow-400" />
                        </div>
                    </motion.div>

                    {/* Click hint */}
                    {!isOpening && (
                        <motion.p
                            className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-white text-sm font-medium whitespace-nowrap"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            Click to open ✨
                        </motion.p>
                    )}
                </div>
            </motion.div>

            {/* Burst effect */}
            {isOpening && (
                <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 1.5 }}
                >
                    <div className="w-32 h-32 rounded-full bg-yellow-300" />
                </motion.div>
            )}
        </div>
    );
}