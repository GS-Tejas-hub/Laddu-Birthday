import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, Sparkles, ArrowRight } from 'lucide-react';
import { giftData } from '../Components/data/giftData';
import ProgressTracker, { trackPageVisit } from '../Components/navigation/ProgressTracker';
import { createPageUrl } from '../utils';

export default function Wishes() {
    const navigate = useNavigate();
    const [wishes, setWishes] = useState([]);
    const [collectedWishes, setCollectedWishes] = useState([]);
    const [selectedWish, setSelectedWish] = useState(null);
    const [config, setConfig] = useState(null);

    useEffect(() => {
        setWishes(giftData.wishes);
        setConfig(giftData.config);
        trackPageVisit('Wishes');
    }, []);

    const handleWishClick = (wish) => {
        setSelectedWish(wish);

        if (!collectedWishes.includes(wish.id)) {
            setCollectedWishes([...collectedWishes, wish.id]);
        }
    };

    const allCollected = wishes.length > 0 && collectedWishes.length === wishes.length;

    return (
        <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-900 to-pink-900 relative overflow-hidden">
            <ProgressTracker currentPage="Wishes" />
            {/* Stars background */}
            <div className="absolute inset-0">
                {[...Array(100)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            opacity: [0.2, 1, 0.2],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <Sparkles className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
                    <h1 className="text-5xl md:text-6xl font-serif text-white mb-4">
                        Catch the Stars
                    </h1>
                    <p className="text-xl text-purple-200">
                        Each star holds a wish for you
                    </p>
                    <p className="text-sm text-purple-300 mt-2">
                        Collected: {collectedWishes.length} / {wishes.length}
                    </p>
                </motion.div>

                {/* Falling stars */}
                <div className="relative h-[500px] mb-16">
                    {wishes.map((wish, index) => {
                        const isCollected = collectedWishes.includes(wish.id);
                        const startX = (index * 137.5) % 100; // Golden angle distribution

                        return (
                            <motion.div
                                key={wish.id}
                                className="absolute cursor-pointer"
                                style={{
                                    left: `${startX}%`,
                                }}
                                initial={{ y: -100, opacity: 0 }}
                                animate={{
                                    y: isCollected ? 500 : [0, 450],
                                    opacity: isCollected ? 0 : 1,
                                }}
                                transition={{
                                    y: {
                                        duration: 8 + (index % 5),
                                        repeat: isCollected ? 0 : Infinity,
                                        ease: 'linear',
                                        delay: index * 0.5,
                                    },
                                    opacity: {
                                        duration: 0.5,
                                    }
                                }}
                                onClick={() => handleWishClick(wish)}
                            >
                                <motion.div
                                    animate={{
                                        rotate: 360,
                                        scale: [1, 1.2, 1],
                                    }}
                                    transition={{
                                        rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
                                        scale: { duration: 2, repeat: Infinity },
                                    }}
                                >
                                    <Star
                                        className="w-10 h-10 text-yellow-300 fill-yellow-300"
                                        style={{
                                            filter: 'drop-shadow(0 0 10px rgba(253, 224, 71, 0.8))',
                                        }}
                                    />
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>

                {wishes.length === 0 && (
                    <div className="text-center py-20">
                        <Star className="w-20 h-20 mx-auto mb-4 text-purple-300/50" />
                        <p className="text-purple-200">No wishes yet...</p>
                    </div>
                )}

                {/* All collected message */}
                <AnimatePresence>
                    {allCollected && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center mb-8"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                className="inline-block mb-4"
                            >
                                <Sparkles className="w-16 h-16 text-yellow-300" />
                            </motion.div>
                            <h2 className="text-3xl font-serif text-white mb-2">
                                You've collected all the wishes! ✨
                            </h2>
                            <p className="text-purple-200">
                                Ready for the final surprise?
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Continue button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: allCollected ? 1 : 0.3 }}
                    className="text-center mt-16"
                >
                    <button
                        onClick={() => navigate(createPageUrl('Unlock'))}
                        disabled={!allCollected}
                        className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-400 to-pink-400 text-white rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        {allCollected ? 'Unlock the Final Gift' : 'Collect all stars first'}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>

            {/* Wish modal */}
            <AnimatePresence>
                {selectedWish && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedWish(null)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.5, rotate: -10 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0.5, rotate: 10 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-gradient-to-br from-yellow-100 to-pink-100 rounded-3xl p-8 max-w-md shadow-2xl relative"
                        >
                            <Star className="w-12 h-12 text-yellow-500 fill-yellow-500 mx-auto mb-4" />
                            <p className="text-2xl text-gray-800 text-center font-serif leading-relaxed">
                                {selectedWish.message}
                            </p>

                            {/* Sparkles around */}
                            {[...Array(8)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute"
                                    style={{
                                        left: `${50 + Math.cos((i * Math.PI) / 4) * 40}%`,
                                        top: `${50 + Math.sin((i * Math.PI) / 4) * 40}%`,
                                    }}
                                    animate={{
                                        scale: [0, 1, 0],
                                        rotate: 360,
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: i * 0.2,
                                    }}
                                >
                                    <Sparkles className="w-4 h-4 text-yellow-400" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}