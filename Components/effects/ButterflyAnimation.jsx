import React from 'react';
import { motion } from 'framer-motion';

const Butterfly = ({ delay = 0, startX = 0, startY = 0, color = "#FFB6D9" }) => {
  return (
    <motion.div
      className="absolute"
      initial={{ x: startX, y: startY, opacity: 0 }}
      animate={{
        x: [startX, startX + 300, startX + 150, startX + 400, startX + 200],
        y: [startY, startY - 200, startY - 100, startY - 300, startY - 150],
        opacity: [0, 1, 1, 1, 0],
      }}
      transition={{
        duration: 15,
        delay: delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ pointerEvents: 'none' }}
    >
      <svg width="40" height="40" viewBox="0 0 40 40">
        <motion.g
          animate={{
            rotateY: [0, 45, 0, -45, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Left wing */}
          <motion.ellipse
            cx="15"
            cy="20"
            rx="10"
            ry="15"
            fill={color}
            opacity="0.8"
            animate={{
              ry: [15, 18, 15],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Right wing */}
          <motion.ellipse
            cx="25"
            cy="20"
            rx="10"
            ry="15"
            fill={color}
            opacity="0.8"
            animate={{
              ry: [15, 18, 15],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Body */}
          <ellipse cx="20" cy="20" rx="2" ry="8" fill="#333" />
          {/* Antenna left */}
          <path
            d="M 19 14 Q 17 10 16 8"
            stroke="#333"
            strokeWidth="1"
            fill="none"
          />
          {/* Antenna right */}
          <path
            d="M 21 14 Q 23 10 24 8"
            stroke="#333"
            strokeWidth="1"
            fill="none"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
};

export default function ButterflyAnimation({ count = 15 }) {
  const butterflies = [];
  const colors = ['#FFB6D9', '#E6B8FF', '#FFD4B8', '#B8E6FF', '#FFB8E6'];

  for (let i = 0; i < count; i++) {
    butterflies.push({
      id: i,
      delay: Math.random() * 10,
      startX: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
      startY: (typeof window !== 'undefined' ? window.innerHeight : 800) + Math.random() * 200,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {butterflies.map((butterfly) => (
        <Butterfly
          key={butterfly.id}
          delay={butterfly.delay}
          startX={butterfly.startX}
          startY={butterfly.startY}
          color={butterfly.color}
        />
      ))}
    </div>
  );
}