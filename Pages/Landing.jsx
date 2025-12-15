import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { giftData } from '../Components/data/giftData';
import FloatingParticles from '../Components/effects/FloatingParticles';
import ButterflyAnimation from '../Components/effects/ButterflyAnimation';
import ProgressTracker, { resetJourney } from '../Components/navigation/ProgressTracker';
import { createPageUrl } from '../utils';

export default function Landing() {
    const navigate = useNavigate();
    const [config, setConfig] = useState(null);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        setConfig(giftData.config);
        setTimeout(() => setShowButton(true), 3000);
    }, []);

    const handleBegin = () => {
        resetJourney();
        navigate(createPageUrl('Letter'));
    };

    if (!config) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100">
                <p className="text-gray-400">Loading magic...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100">
            <ProgressTracker currentPage="Landing" />
            <FloatingParticles count={50} color={config.primary_color || "#FFB6D9"} />
            <ButterflyAnimation count={12} />

            <div className="relative z-10 text-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <motion.h1
                        className="text-6xl md:text-8xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 mb-4"
                        animate={{
                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                        }}
                        transition={{ duration: 5, repeat: Infinity }}
                        style={{ backgroundSize: '200% 200%' }}
                    >
                        {config.recipient_name}
                    </motion.h1>
                </motion.div>

                <motion.p
                    className="text-2xl md:text-3xl text-gray-700 font-light mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    A day made just for you
                </motion.p>

                {showButton && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleBegin}
                        className="group relative px-12 py-4 bg-gradient-to-r from-pink-400 via-purple-400 to-orange-400 text-white rounded-full text-lg font-medium shadow-2xl hover:shadow-pink-300/50 transition-all duration-300"
                    >
                        <span className="flex items-center gap-2">
                            Begin the Surprise
                            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                        </span>

                        {/* Glow effect */}
                        <motion.div
                            className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20"
                            animate={{
                                scale: [1, 1.2, 1],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </motion.button>
                )}

                {/* Decorative elements */}
                <motion.div
                    className="absolute top-20 right-20 text-6xl"
                    animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    ✨
                </motion.div>

                <motion.div
                    className="absolute bottom-32 left-20 text-5xl"
                    animate={{
                        y: [0, -20, 0],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    💖
                </motion.div>
            </div>
        </div>
    );
}