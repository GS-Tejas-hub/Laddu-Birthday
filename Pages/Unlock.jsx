import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, Unlock as UnlockIcon, Heart } from 'lucide-react';
import { giftData } from '../Components/data/giftData';
import ProgressTracker, { trackPageVisit } from '../Components/navigation/ProgressTracker';
import { createPageUrl } from '../utils';

export default function UnlockPage() {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [config, setConfig] = useState(null);
    const [isUnlocking, setIsUnlocking] = useState(false);

    useEffect(() => {
        setConfig(giftData.config);
        trackPageVisit('Unlock');
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!config) return;

        // Normalize input: remove all spaces and convert to lowercase
        const normalizedInput = password.replace(/\s/g, '').toLowerCase();

        const validPasswords = config.unlock_passwords || [];
        // Compare normalized input against normalized passwords
        if (validPasswords.some(pwd => normalizedInput === pwd.replace(/\s/g, '').toLowerCase())) {
            setIsUnlocking(true);
            setTimeout(() => {
                navigate(createPageUrl('Surprise'));
            }, 2000);
        } else {
            setError('Not quite... Think of something special to us ❤️');
            setPassword('');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 flex items-center justify-center px-6 relative overflow-hidden">
            <ProgressTracker currentPage="Unlock" />

            {/* Yellow hearts floating on the RIGHT side */}
            {[...Array(15)].map((_, i) => (
                <motion.div
                    key={`heart-${i}`}
                    className="absolute text-3xl md:text-4xl"
                    initial={{
                        x: (typeof window !== 'undefined' ? window.innerWidth * 0.6 : 600) + Math.random() * (typeof window !== 'undefined' ? window.innerWidth * 0.4 : 400),
                        y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
                    }}
                    animate={{
                        y: -100,
                        x: (typeof window !== 'undefined' ? window.innerWidth * 0.6 : 600) + Math.random() * (typeof window !== 'undefined' ? window.innerWidth * 0.4 : 400),
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                    }}
                >
                    💛
                </motion.div>
            ))}

            {/* Sparkling glitters on the LEFT side */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={`glitter-${i}`}
                    className="absolute text-2xl md:text-3xl"
                    initial={{
                        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth * 0.4 : 400),
                        y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
                    }}
                    animate={{
                        y: -100,
                        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth * 0.4 : 400),
                        rotate: [0, 360],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: Math.random() * 4 + 4,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                        rotate: { duration: 2, repeat: Infinity },
                        scale: { duration: 1.5, repeat: Infinity },
                    }}
                >
                    ✨
                </motion.div>
            ))}

            <div className="relative z-10 max-w-md w-full">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12"
                >
                    {/* Lock icon */}
                    <motion.div
                        className="flex justify-center mb-8"
                        animate={isUnlocking ? {
                            rotate: [0, -10, 10, 0],
                            scale: [1, 1.2, 0],
                        } : {}}
                    >
                        {isUnlocking ? (
                            <UnlockIcon className="w-20 h-20 text-green-500" />
                        ) : (
                            <Lock className="w-20 h-20 text-pink-500" />
                        )}
                    </motion.div>

                    <h1 className="text-4xl font-serif text-gray-800 text-center mb-4">
                        One Last Step
                    </h1>
                    <p className="text-gray-600 text-center mb-8">
                        Enter something that's special to both of us
                    </p>

                    {/* Password form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <input
                                type="text"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter the magic word..."
                                className="w-full px-6 py-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none text-center text-lg transition-all"
                                disabled={isUnlocking}
                                autoFocus
                            />
                            {error && (
                                <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-red-500 text-sm text-center mt-2"
                                >
                                    {error}
                                </motion.p>
                            )}
                        </div>

                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={!password || isUnlocking}
                            className="w-full py-4 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-2xl text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isUnlocking ? (
                                <>
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                    >
                                        <Heart className="w-5 h-5" />
                                    </motion.div>
                                    Unlocking...
                                </>
                            ) : (
                                'Unlock the Surprise'
                            )}
                        </motion.button>
                    </form>

                    {/* Hint */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 3 }}
                        className="text-xs text-gray-400 text-center mt-6"
                    >
                        Hint: Think about our favorite memory together 💭
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
}