import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function Constellation({ birthday }) {
    const canvasRef = useRef(null);
    const [stars, setStars] = useState([]);
    const [hoveredStar, setHoveredStar] = useState(null);
    const [selectedStar, setSelectedStar] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;

        // Real stars visible on December 15, 2002 - beautifully positioned
        const realStars = [
            // Orion constellation - centered and prominent
            { name: "Betelgeuse", x: 0.52, y: 0.35, magnitude: 0.5, constellation: "Orion", desc: "Red Supergiant", color: "#FFB6D9" },
            { name: "Rigel", x: 0.54, y: 0.62, magnitude: 0.12, constellation: "Orion", desc: "Blue Supergiant", color: "#B8E6FF" },
            { name: "Bellatrix", x: 0.42, y: 0.38, magnitude: 1.64, constellation: "Orion", desc: "Amazon Star", color: "#E6F0FF" },
            { name: "Alnitak", x: 0.47, y: 0.48, magnitude: 1.77, constellation: "Orion", desc: "Belt Star", color: "#B8E6FF" },
            { name: "Alnilam", x: 0.50, y: 0.49, magnitude: 1.69, constellation: "Orion", desc: "Belt Star", color: "#B8E6FF" },
            { name: "Mintaka", x: 0.53, y: 0.50, magnitude: 2.23, constellation: "Orion", desc: "Belt Star", color: "#B8E6FF" },
            { name: "Saiph", x: 0.44, y: 0.63, magnitude: 2.06, constellation: "Orion", desc: "Sword", color: "#B8E6FF" },

            // Surrounding constellations - balanced placement
            { name: "Aldebaran", x: 0.32, y: 0.52, magnitude: 0.85, constellation: "Taurus", desc: "Bull's Eye", color: "#FFD4B8" },
            { name: "Sirius", x: 0.58, y: 0.82, magnitude: -1.46, constellation: "Canis Major", desc: "Brightest Star", color: "#FFFFFF" },
            { name: "Procyon", x: 0.68, y: 0.58, magnitude: 0.38, constellation: "Canis Minor", desc: "Little Dog", color: "#FFF8E7" },
            { name: "Pollux", x: 0.72, y: 0.42, magnitude: 1.14, constellation: "Gemini", desc: "Immortal Twin", color: "#FFD4B8" },
            { name: "Castor", x: 0.75, y: 0.35, magnitude: 1.58, constellation: "Gemini", desc: "Mortal Twin", color: "#FFFFFF" },
            { name: "Capella", x: 0.28, y: 0.25, magnitude: 0.08, constellation: "Auriga", desc: "Goat Star", color: "#FFFACD" },
            { name: "Alcyone", x: 0.22, y: 0.38, magnitude: 2.87, constellation: "Taurus", desc: "Pleiades", color: "#B8E6FF" },
            { name: "Mirfak", x: 0.38, y: 0.22, magnitude: 1.79, constellation: "Perseus", desc: "Hero's Elbow", color: "#FFFACD" },
        ];

        const generatedStars = realStars.map(star => ({
            x: star.x * canvas.width,
            y: star.y * canvas.height,
            size: Math.max(3, 6 - star.magnitude * 0.8),
            name: star.name,
            constellation: star.constellation,
            magnitude: star.magnitude,
            desc: star.desc,
            color: star.color,
            message: getStarMessage(star.name)
        }));

        setStars(generatedStars);

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw constellation connections
            ctx.strokeStyle = 'rgba(255, 182, 217, 0.3)';
            ctx.lineWidth = 1.5;

            // Orion belt
            const belt = ['Alnitak', 'Alnilam', 'Mintaka'];
            for (let i = 0; i < belt.length - 1; i++) {
                const star1 = generatedStars.find(s => s.name === belt[i]);
                const star2 = generatedStars.find(s => s.name === belt[i + 1]);
                if (star1 && star2) {
                    ctx.beginPath();
                    ctx.moveTo(star1.x, star1.y);
                    ctx.lineTo(star2.x, star2.y);
                    ctx.stroke();
                }
            }

            // Orion body connections
            const connections = [
                ['Betelgeuse', 'Alnitak'],
                ['Bellatrix', 'Alnitak'],
                ['Rigel', 'Alnitak'],
                ['Saiph', 'Rigel'],
                ['Pollux', 'Castor'],
            ];

            connections.forEach(([star1Name, star2Name]) => {
                const star1 = generatedStars.find(s => s.name === star1Name);
                const star2 = generatedStars.find(s => s.name === star2Name);
                if (star1 && star2) {
                    ctx.beginPath();
                    ctx.moveTo(star1.x, star1.y);
                    ctx.lineTo(star2.x, star2.y);
                    ctx.stroke();
                }
            });

            // Draw stars
            generatedStars.forEach((star, idx) => {
                const isHovered = hoveredStar === idx;
                const isSelected = selectedStar?.name === star.name;
                const pulse = Math.sin(Date.now() / 1000 + idx * 0.5) * 0.2 + 1;

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size * (isSelected ? 1.8 : isHovered ? 1.4 : pulse), 0, Math.PI * 2);

                // Color based on state
                const starColor = isSelected ? '#FFD700' : isHovered ? '#FFFFFF' : star.color;
                ctx.fillStyle = starColor;
                ctx.shadowBlur = isSelected ? 25 : isHovered ? 15 : star.size * 3;
                ctx.shadowColor = starColor;
                ctx.fill();
                ctx.shadowBlur = 0;
            });

            requestAnimationFrame(animate);
        }

        animate();

        const handleResize = () => {
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [birthday, hoveredStar, selectedStar]);

    const handleCanvasClick = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        let clicked = null;
        stars.forEach((star) => {
            const distance = Math.sqrt((x - star.x) ** 2 + (y - star.y) ** 2);
            if (distance < 20) {
                clicked = star;
            }
        });

        setSelectedStar(clicked);
    };

    const handleMouseMove = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        let found = null;
        let foundStar = null;
        stars.forEach((star, idx) => {
            const distance = Math.sqrt((x - star.x) ** 2 + (y - star.y) ** 2);
            if (distance < 20) {
                found = idx;
                foundStar = star;
            }
        });

        if (foundStar) {
            setMousePos({
                x: rect.left + foundStar.x,
                y: rect.top + foundStar.y
            });
        }

        setHoveredStar(found);
    };

    return (
        <>
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full cursor-pointer"
                onClick={handleCanvasClick}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setHoveredStar(null)}
            />

            {/* Star Detail Card - 65% smaller */}
            <AnimatePresence>
                {selectedStar && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white rounded-xl shadow-xl p-3 max-w-[140px] z-50"
                    >
                        <button
                            onClick={() => setSelectedStar(null)}
                            className="absolute top-1.5 right-1.5 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-3 h-3" />
                        </button>

                        <h3 className="text-sm font-bold text-gray-800 mb-1 pr-4">{selectedStar.name}</h3>
                        <p className="text-xs text-pink-600 font-medium mb-0.5">{selectedStar.constellation}</p>
                        <p className="text-[10px] text-gray-500 mb-2">Magnitude: {selectedStar.magnitude}</p>

                        <div className="pt-2 border-t border-gray-200">
                            <p className="text-[10px] text-gray-700 italic leading-relaxed">
                                {selectedStar.message}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hover Tooltip */}
            <AnimatePresence>
                {hoveredStar !== null && !selectedStar && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="fixed pointer-events-none z-40 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg"
                        style={{
                            left: mousePos.x,
                            top: mousePos.y - 60,
                            transform: 'translateX(-50%)'
                        }}
                    >
                        <p className="text-sm text-gray-800 font-semibold">{stars[hoveredStar]?.name}</p>
                        <p className="text-xs text-pink-600">{stars[hoveredStar]?.constellation}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function getStarMessage(starName) {
    const messages = {
        "Betelgeuse": "Like this red giant, your warmth reaches everyone around you 🔴✨",
        "Rigel": "Bright and steadfast like this blue supergiant 💙⭐",
        "Sirius": "The brightest star - that's how you shine in my life 🌟",
        "Aldebaran": "The bull's eye - you see beauty in everything 👁️✨",
        "Pollux": "Immortal like this star - our bond is eternal 👥💖",
        "Castor": "Together with Pollux, inseparable like the twins 💫",
        "Capella": "The goat star - always climbing higher! 🐐⭐",
        "Procyon": "Rising before the dog - you're always one step ahead! 🐕💫",
        "Bellatrix": "The Amazon warrior - your strength inspires me 💪✨",
        "Alnitak": "First star of Orion's belt - a leader in every way 🌟",
        "Alnilam": "The pearl of the belt - rare and precious ⚖️✨",
        "Mintaka": "Completing the belt - you make everything perfect 🌟",
        "Saiph": "Orion's sword - sharp mind and brilliant heart 🗡️💫",
        "Alcyone": "Brightest of the Pleiades - you stand out beautifully 🌟",
        "Mirfak": "The hero's star - you're my hero every day 🦸‍♀️✨"
    };

    return messages[starName] || `${starName} shines brightly for you! ✨`;
}