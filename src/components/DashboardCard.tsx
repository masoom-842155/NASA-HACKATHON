'use client';

import { motion } from 'framer-motion';
import { Calendar, Tag, Rocket, Brain, ArrowRight } from 'lucide-react';

interface Publication {
  id: number;
  title: string;
  mission: string;
  year: number;
  organism: string;
  summary: string;
  tags: string[];
  impact: string;
}

interface DashboardCardProps {
  publication: Publication;
  onClick: () => void;
}

export default function DashboardCard({ publication, onClick }: DashboardCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -8, rotateX: 2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="glass-card-enhanced p-6 rounded-xl cursor-pointer group hover-lift hover-glow transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="font-orbitron text-xl font-bold mb-2 group-hover:gradient-text-nasa transition-all duration-300">
            {publication.title}
          </h3>
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
            <div className="flex items-center gap-1">
              <Rocket className="w-4 h-4" />
              <span>{publication.mission}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{publication.year}</span>
            </div>
          </div>
        </div>
        <motion.div
          whileHover={{ x: 4, rotate: 5 }}
          className="text-nasa-blue opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <ArrowRight className="w-5 h-5" />
        </motion.div>
      </div>

      <p className="text-gray-300 mb-4 line-clamp-2">
        {publication.summary}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {publication.tags.slice(0, 3).map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-nasa-blue/20 text-nasa-blue text-xs rounded-full flex items-center gap-1"
          >
            <Tag className="w-3 h-3" />
            {tag}
          </span>
        ))}
        {publication.tags.length > 3 && (
          <span className="px-2 py-1 bg-gray-600/20 text-gray-400 text-xs rounded-full">
            +{publication.tags.length - 3} more
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Brain className="w-4 h-4" />
          <span>AI Summary Available</span>
        </div>
        <div className="text-xs text-gray-500">
          Click for full insights
        </div>
      </div>
    </motion.div>
  );
}
