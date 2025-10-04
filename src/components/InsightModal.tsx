'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Brain, Rocket, Calendar, Dna, Tag, Zap, ArrowRight } from 'lucide-react';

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

interface InsightModalProps {
  isOpen: boolean;
  onClose: () => void;
  publication: Publication | null;
}

export default function InsightModal({ isOpen, onClose, publication }: InsightModalProps) {
  if (!publication) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 glass-card-enhanced border-b border-white/10 p-6 rounded-t-2xl">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Brain className="w-6 h-6 text-nasa-blue" />
                    </motion.div>
                    <span className="font-orbitron text-lg font-bold gradient-text-nasa">AI Insights</span>
                  </div>
                  <h1 className="font-orbitron text-2xl font-bold mb-2">{publication.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Rocket className="w-4 h-4" />
                      <span>{publication.mission}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{publication.year}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Dna className="w-4 h-4" />
                      <span>{publication.organism}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* AI Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card-enhanced p-6 rounded-xl nasa-glow hover-lift"
              >
                <div className="flex items-center gap-2 mb-4">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Zap className="w-5 h-5 text-plasma-orange" />
                  </motion.div>
                  <h2 className="font-orbitron text-xl font-bold gradient-text">AI-Generated Summary</h2>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {publication.summary}
                </p>
                <div className="p-4 bg-nasa-blue/10 border border-nasa-blue/20 rounded-lg">
                  <h3 className="font-orbitron text-sm font-bold text-nasa-blue mb-2">Impact on Human Space Exploration</h3>
                  <p className="text-sm text-gray-300">{publication.impact}</p>
                </div>
              </motion.div>

              {/* Key Findings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card-enhanced p-6 rounded-xl hover-lift"
              >
                <h2 className="font-orbitron text-xl font-bold mb-4 gradient-text">Key Findings</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-nasa-blue rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 text-sm">
                      Significant changes in growth patterns observed in microgravity conditions
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-plasma-orange rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 text-sm">
                      Root orientation shows adaptation mechanisms for space environment
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 text-sm">
                      Potential applications for lunar and Mars agriculture systems
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card-enhanced p-6 rounded-xl hover-lift"
              >
                <h2 className="font-orbitron text-xl font-bold mb-4 gradient-text">Research Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {publication.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-nasa-blue/20 text-nasa-blue text-sm rounded-full flex items-center gap-1"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Related Research */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card-enhanced p-6 rounded-xl hover-lift"
              >
                <h2 className="font-orbitron text-xl font-bold mb-4 gradient-text">Related Research</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                    <div>
                      <h3 className="font-medium text-sm">Space Agriculture Systems</h3>
                      <p className="text-xs text-gray-400">ISS Expedition 64 • 2021</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                    <div>
                      <h3 className="font-medium text-sm">Microgravity Plant Biology</h3>
                      <p className="text-xs text-gray-400">ISS Expedition 63 • 2020</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 glass-card-enhanced border-t border-white/10 p-6 rounded-b-2xl">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-400">
                  Powered by Gemini AI • NASA Bioscience Database
                </div>
                <button
                  onClick={onClose}
                  className="nasa-button-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
