import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowRight, Image as ImageIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { giftData } from '../Components/data/giftData';
import { format } from 'date-fns';
import ProgressTracker, { trackPageVisit } from '../Components/navigation/ProgressTracker';
import { createPageUrl } from '../utils';

// Auto-scrolling Image Carousel Component for Cards
function ImageCarousel({ images, title }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-scroll effect
    useEffect(() => {
        if (!images || images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3000); // Change image every 3 seconds

        return () => clearInterval(interval);
    }, [images]);

    if (!images || images.length === 0) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-200 to-purple-200">
                <ImageIcon className="w-16 h-16 text-white/50" />
            </div>
        );
    }

    return (
        <div className="relative w-full h-full">
            <AnimatePresence mode="wait">
                <motion.img
                    key={currentIndex}
                    src={images[currentIndex].src}
                    alt={`${title} - ${currentIndex + 1}`}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                />
            </AnimatePresence>

            {/* Only show dots and counter - no navigation buttons on cards */}
            {images.length > 1 && (
                <>
                    {/* Dots Indicator */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {images.map((_, idx) => (
                            <div
                                key={idx}
                                className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex
                                    ? 'bg-white scale-125'
                                    : 'bg-white/50'
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Image Counter */}
                    <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full text-white text-xs z-10">
                        {currentIndex + 1} / {images.length}
                    </div>
                </>
            )}
        </div>
    );
}


export default function Timeline() {
    const navigate = useNavigate();
    const [memories, setMemories] = useState([]);
    const scrollRef = useRef(null);
    const [selectedMemory, setSelectedMemory] = useState(null);
    const [modalImageIndex, setModalImageIndex] = useState(0);

    useEffect(() => {
        setMemories(giftData.memories);
        trackPageVisit('Timeline');
    }, []);

    const handleMemoryClick = (memory) => {
        setSelectedMemory(memory);
        setModalImageIndex(0);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 py-20">
            <ProgressTracker currentPage="Timeline" />
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-serif text-gray-800 mb-4">
                        Our Journey Together
                    </h1>
                    <p className="text-xl text-gray-600">
                        Every moment a treasure
                    </p>
                </motion.div>

                {/* Horizontal scroll timeline */}
                <div
                    ref={scrollRef}
                    className="flex gap-8 overflow-x-auto pb-8 px-4 snap-x snap-mandatory scrollbar-hide"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {memories.map((memory, index) => (
                        <motion.div
                            key={memory.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex-shrink-0 w-80 snap-center"
                        >
                            <motion.div
                                whileHover={{ scale: 1.05, rotateY: 5 }}
                                onClick={() => handleMemoryClick(memory)}
                                className="bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer group h-[500px] flex flex-col"
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {/* Image Carousel */}
                                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-pink-200 to-purple-200">
                                    <ImageCarousel images={memory.images} title={memory.title} />

                                    {/* Sparkle effect on hover */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
                                        animate={{
                                            y: ['-100%', '100%'],
                                        }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                                        <Calendar className="w-4 h-4" />
                                        <span>{format(new Date(memory.date), 'MMMM d, yyyy')}</span>
                                    </div>

                                    <h3 className="text-2xl font-serif text-gray-800 mb-3">
                                        {memory.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed flex-1 line-clamp-4">
                                        {memory.description}
                                    </p>

                                    {/* Image count badge */}
                                    {memory.images && memory.images.length > 1 && (
                                        <div className="mt-3 flex items-center gap-2 text-sm text-pink-500">
                                            <ImageIcon className="w-4 h-4" />
                                            <span>{memory.images.length} photos</span>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}

                    {memories.length === 0 && (
                        <div className="flex-shrink-0 w-80">
                            <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-12 text-center h-[500px] flex items-center justify-center">
                                <p className="text-gray-400">No memories yet...</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Continue button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-16"
                >
                    <button
                        onClick={() => navigate(createPageUrl('Wishes'))}
                        className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                        Next: Collect Your Wishes
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>

            {/* Memory detail modal with carousel */}
            <AnimatePresence>
                {selectedMemory && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedMemory(null)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                        >
                            {/* Modal Carousel */}
                            {selectedMemory.images && selectedMemory.images.length > 0 && (
                                <div className="relative h-80">
                                    <AnimatePresence mode="wait">
                                        <motion.img
                                            key={modalImageIndex}
                                            src={selectedMemory.images[modalImageIndex].src}
                                            alt={selectedMemory.title}
                                            className="w-full h-full object-cover"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </AnimatePresence>

                                    {/* Close button */}
                                    <button
                                        onClick={() => setSelectedMemory(null)}
                                        className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>

                                    {/* Navigation for modal */}
                                    {selectedMemory.images.length > 1 && (
                                        <>
                                            <button
                                                onClick={() => setModalImageIndex((prev) => (prev - 1 + selectedMemory.images.length) % selectedMemory.images.length)}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all"
                                            >
                                                <ChevronLeft className="w-6 h-6" />
                                            </button>
                                            <button
                                                onClick={() => setModalImageIndex((prev) => (prev + 1) % selectedMemory.images.length)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all"
                                            >
                                                <ChevronRight className="w-6 h-6" />
                                            </button>

                                            {/* Dots */}
                                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                                {selectedMemory.images.map((_, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => setModalImageIndex(idx)}
                                                        className={`w-2.5 h-2.5 rounded-full transition-all ${idx === modalImageIndex
                                                            ? 'bg-white scale-125'
                                                            : 'bg-white/50 hover:bg-white/75'
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                            <div className="p-8">
                                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                    <Calendar className="w-4 h-4" />
                                    <span>{format(new Date(selectedMemory.date), 'MMMM d, yyyy')}</span>
                                </div>
                                <h2 className="text-3xl font-serif text-gray-800 mb-4">
                                    {selectedMemory.title}
                                </h2>

                                {/* Show current image description */}
                                {selectedMemory.images && selectedMemory.images[modalImageIndex]?.description && (
                                    <p className="text-gray-600 leading-relaxed whitespace-pre-wrap mb-4 p-4 bg-pink-50 rounded-xl">
                                        {selectedMemory.images[modalImageIndex].description}
                                    </p>
                                )}

                                {/* Fallback to main description if no image description */}
                                {(!selectedMemory.images || !selectedMemory.images[modalImageIndex]?.description) && (
                                    <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                                        {selectedMemory.description}
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </div>
    );
}