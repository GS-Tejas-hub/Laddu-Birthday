import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { giftData } from '../Components/data/giftData';
import TypeWriter from '../Components/effects/TypeWriter';
import FloatingParticles from '../Components/effects/FloatingParticles';
import ProgressTracker, { trackPageVisit } from '../Components/navigation/ProgressTracker';
import { createPageUrl } from '../utils';

export default function Letter() {
    const navigate = useNavigate();
    const [config, setConfig] = useState(null);
    const [isComplete, setIsComplete] = useState(false);
    const [showHidden, setShowHidden] = useState(false);
    const [isHolding, setIsHolding] = useState(false);
    const holdTimeoutRef = useRef(null);

    useEffect(() => {
        setConfig(giftData.config);
        trackPageVisit('Letter');
    }, []);

    const handleHoldStart = () => {
        setIsHolding(true);
        holdTimeoutRef.current = setTimeout(() => {
            setShowHidden(true);
            setIsHolding(false);
        }, 1500);
    };

    const handleHoldEnd = () => {
        setIsHolding(false);
        if (holdTimeoutRef.current) {
            clearTimeout(holdTimeoutRef.current);
            holdTimeoutRef.current = null;
        }
    };

    if (!config) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
            <ProgressTracker currentPage="Letter" />
            <FloatingParticles count={30} color={config.primary_color || "#FFB6D9"} />

            <div className="relative z-10 max-w-4xl mx-auto px-6 py-20">
                {/* Decorative header */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <Heart className="w-12 h-12 mx-auto mb-4 text-pink-400" />
                    <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-2">
                        A Letter for You
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full" />
                </motion.div>

                {/* Letter content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 mb-8"
                >
                    <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-serif">
                        <TypeWriter
                            text={config.letter_content || "My dearest...\n\nToday is your special day, and I wanted to create something magical just for you..."}
                            speed={30}
                            onComplete={() => setIsComplete(true)}
                        />
                    </div>

                    {/* Hidden content reveal */}
                    {isComplete && config.hidden_letter_content && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-12 pt-8 border-t border-pink-200"
                        >
                            <AnimatePresence>
                                {!showHidden ? (
                                    <motion.button
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        onMouseDown={handleHoldStart}
                                        onMouseUp={handleHoldEnd}
                                        onMouseLeave={handleHoldEnd}
                                        onTouchStart={handleHoldStart}
                                        onTouchEnd={handleHoldEnd}
                                        className="relative w-full py-6 bg-gradient-to-r from-pink-200 to-purple-200 rounded-2xl overflow-hidden group"
                                    >
                                        <span className="relative z-10 text-gray-700 font-medium">
                                            Hold to reveal more...
                                        </span>
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 origin-left"
                                            initial={{ scaleX: 0 }}
                                            animate={isHolding ? { scaleX: 1 } : { scaleX: 0 }}
                                            transition={{ duration: 1.5 }}
                                        />
                                    </motion.button>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-gray-700 font-serif italic"
                                    >
                                        <TypeWriter text={config.hidden_letter_content} speed={30} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </motion.div>

                {/* Continue button */}
                {isComplete && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <button
                            onClick={() => navigate(createPageUrl('Timeline'))}
                            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                        >
                            Continue the Journey
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}