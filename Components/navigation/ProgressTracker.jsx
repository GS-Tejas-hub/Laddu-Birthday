import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pages = ['Landing', 'Letter', 'Timeline', 'Wishes', 'Unlock', 'Surprise'];

let visitedPages = new Set();

export const trackPageVisit = (pageName) => {
    visitedPages.add(pageName);
};

export const resetJourney = () => {
    visitedPages.clear();
};

export default function ProgressTracker({ currentPage }) {
    const [visited, setVisited] = useState(new Set());

    useEffect(() => {
        setVisited(new Set(visitedPages));
    }, [currentPage]);

    const currentIndex = pages.indexOf(currentPage);

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/10 backdrop-blur-md rounded-full px-6 py-3 shadow-lg">
            <div className="flex items-center gap-2">
                {pages.map((page, index) => {
                    const isVisited = visited.has(page);
                    const isCurrent = page === currentPage;

                    return (
                        <React.Fragment key={page}>
                            <div className="relative">
                                <motion.div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${isCurrent
                                            ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white scale-110'
                                            : isVisited
                                                ? 'bg-green-400 text-white'
                                                : 'bg-white/20 text-white/50'
                                        }`}
                                    whileHover={{ scale: 1.2 }}
                                >
                                    {isVisited && !isCurrent ? (
                                        <Check className="w-4 h-4" />
                                    ) : (
                                        index + 1
                                    )}
                                </motion.div>

                                {/* Page name tooltip on hover */}
                                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-white bg-black/60 px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                                    {page}
                                </div>
                            </div>

                            {index < pages.length - 1 && (
                                <div className="relative">
                                    <div className="w-8 h-0.5 bg-white/20" />
                                    {isVisited && (
                                        <motion.div
                                            className="absolute top-0 left-0 h-0.5 bg-green-400"
                                            initial={{ width: 0 }}
                                            animate={{ width: '100%' }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    )}
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
}
