import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ImageCompareSlider({ originalImage, stylizedImage, styleName }) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);

    const handleMouseDown = () => setIsDragging(true);
    const handleMouseUp = () => setIsDragging(false);

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = (x / rect.width) * 100;
        setSliderPosition(Math.max(0, Math.min(100, percentage)));
    };

    return (
        <div className="relative">
            <motion.div
                className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl cursor-ew-resize"
                onMouseMove={handleMouseMove}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                {/* Stylized image (background) */}
                <img
                    src={stylizedImage}
                    alt={`${styleName} version`}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Original image (foreground with clip) */}
                <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                    <img
                        src={originalImage}
                        alt="Original"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>

                {/* Slider line */}
                <div
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
                    style={{ left: `${sliderPosition}%` }}
                >
                    {/* Slider handle */}
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center cursor-grab active:cursor-grabbing">
                        <div className="flex gap-1">
                            <div className="w-0.5 h-4 bg-gray-400" />
                            <div className="w-0.5 h-4 bg-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Labels */}
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    <p className="text-white text-xs font-medium">Original</p>
                </div>
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    <p className="text-white text-xs font-medium">{styleName}</p>
                </div>
            </motion.div>
        </div>
    );
}