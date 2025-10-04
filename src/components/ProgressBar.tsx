'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ProgressBarProps {
  progress: number;
  label?: string;
  showPercentage?: boolean;
  animated?: boolean;
  color?: 'blue' | 'orange' | 'green' | 'red';
  size?: 'sm' | 'md' | 'lg';
}

export default function ProgressBar({ 
  progress, 
  label, 
  showPercentage = true, 
  animated = true,
  color = 'blue',
  size = 'md'
}: ProgressBarProps) {
  const [displayProgress, setDisplayProgress] = useState(0);

  const colorClasses = {
    blue: 'bg-nasa-blue',
    orange: 'bg-plasma-orange',
    green: 'bg-green-500',
    red: 'bg-red-500'
  };

  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  };

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setDisplayProgress(progress);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setDisplayProgress(progress);
    }
  }, [progress, animated]);

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-300">{label}</span>
          {showPercentage && (
            <span className="text-sm text-gray-400">{Math.round(displayProgress)}%</span>
          )}
        </div>
      )}
      
      <div className={`w-full bg-white/10 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <motion.div
          className={`h-full rounded-full ${colorClasses[color]}`}
          initial={{ width: 0 }}
          animate={{ width: `${displayProgress}%` }}
          transition={{ 
            duration: animated ? 1 : 0,
            ease: "easeOut"
          }}
        />
      </div>
    </div>
  );
}
