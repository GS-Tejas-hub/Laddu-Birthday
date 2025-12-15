import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function AudioPlayer() {
    const location = useLocation();
    const [isMuted, setIsMuted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showPrompt, setShowPrompt] = useState(true);
    const mainAudioRef = useRef(null);
    const surpriseAudioRef = useRef(null);

    const isSuprisePage = location.pathname.includes('surprise');

    // Handle audio based on page
    useEffect(() => {
        if (isSuprisePage) {
            // On Surprise page: pause main song, play surprise song
            if (mainAudioRef.current) {
                mainAudioRef.current.pause();
            }
            if (surpriseAudioRef.current && isPlaying && !isMuted) {
                surpriseAudioRef.current.play().catch(() => { });
            }
        } else {
            // On other pages: pause surprise song, play main song
            if (surpriseAudioRef.current) {
                surpriseAudioRef.current.pause();
            }
            if (mainAudioRef.current && isPlaying && !isMuted) {
                mainAudioRef.current.play().catch(() => { });
            }
        }
    }, [isSuprisePage, isPlaying, isMuted]);

    // Handle mute/unmute
    useEffect(() => {
        if (mainAudioRef.current) {
            mainAudioRef.current.muted = isMuted;
        }
        if (surpriseAudioRef.current) {
            surpriseAudioRef.current.muted = isMuted;
        }
    }, [isMuted]);

    const startPlaying = () => {
        setShowPrompt(false);
        setIsPlaying(true);

        if (isSuprisePage) {
            surpriseAudioRef.current?.play().catch(() => { });
        } else {
            mainAudioRef.current?.play().catch(() => { });
        }
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    return (
        <>
            {/* Audio Elements */}
            <audio
                ref={mainAudioRef}
                src="/audio/main-song.mp3"
                loop
                preload="auto"
            />
            <audio
                ref={surpriseAudioRef}
                src="/audio/surprise-song.mp3"
                loop
                preload="auto"
            />

            {/* Initial Play Prompt - Browsers require user interaction to play audio */}
            <AnimatePresence>
                {showPrompt && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center"
                    >
                        <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            onClick={startPlaying}
                            className="bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 text-white px-8 py-4 rounded-full text-lg font-medium shadow-2xl flex items-center gap-3 hover:scale-105 transition-transform"
                        >
                            <Music className="w-6 h-6" />
                            Click to Start the Magic ✨
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Mute/Unmute Button */}
            {!showPrompt && (
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={toggleMute}
                    className={`fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all ${isMuted
                            ? 'bg-gray-500 hover:bg-gray-600'
                            : 'bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500'
                        }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {isMuted ? (
                        <VolumeX className="w-6 h-6 text-white" />
                    ) : (
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            <Volume2 className="w-6 h-6 text-white" />
                        </motion.div>
                    )}
                </motion.button>
            )}
        </>
    );
}
