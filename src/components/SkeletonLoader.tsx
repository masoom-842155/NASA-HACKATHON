'use client';

import { motion } from 'framer-motion';

interface SkeletonLoaderProps {
  className?: string;
  lines?: number;
  animated?: boolean;
}

export default function SkeletonLoader({ 
  className = '', 
  lines = 1, 
  animated = true 
}: SkeletonLoaderProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <motion.div
          key={index}
          className="h-4 bg-white/10 rounded-lg"
          initial={animated ? { opacity: 0.3 } : { opacity: 1 }}
          animate={animated ? { 
            opacity: [0.3, 0.6, 0.3],
          } : {}}
          transition={animated ? {
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.1
          } : {}}
          style={{
            width: `${Math.random() * 40 + 60}%`
          }}
        />
      ))}
    </div>
  );
}
