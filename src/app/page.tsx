'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Rocket, Brain, Database, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto text-center">
          {/* NASA Space Apps Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
              <Rocket className="w-5 h-5 text-plasma-orange" />
              <span className="font-exo font-medium text-sm">NASA Space Apps 2025</span>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-orbitron text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-white via-blue-200 to-nasa-blue bg-clip-text text-transparent">
              AI Bioscience
            </span>
            <br />
            <span className="text-plasma-orange">Explorer</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-exo"
          >
            Unlocking Space Biology Data for Human Exploration
            <br />
            <span className="text-lg text-gray-400">Powered by Gemini AI</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Link href="/dashboard" className="nasa-button group">
              <Database className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
              Explore Publications
            </Link>
            <Link href="/knowledge-graph" className="nasa-button-secondary group">
              <Brain className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Knowledge Graph
            </Link>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300">
              <Brain className="w-12 h-12 text-nasa-blue mx-auto mb-4" />
              <h3 className="font-orbitron text-xl font-bold mb-2">AI Summarization</h3>
              <p className="text-gray-300 text-sm">
                Gemini AI analyzes NASA bioscience research and provides intelligent summaries
              </p>
            </div>

            <div className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300">
              <Database className="w-12 h-12 text-plasma-orange mx-auto mb-4" />
              <h3 className="font-orbitron text-xl font-bold mb-2">Research Database</h3>
              <p className="text-gray-300 text-sm">
                Explore thousands of NASA bioscience publications and research papers
              </p>
            </div>

            <div className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300">
              <Zap className="w-12 h-12 text-white mx-auto mb-4" />
              <h3 className="font-orbitron text-xl font-bold mb-2">Interactive Insights</h3>
              <p className="text-gray-300 text-sm">
                Visualize relationships between missions, organisms, and discoveries
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navigation Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative z-10 border-t border-white/10 py-8"
      >
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Rocket className="w-6 h-6 text-nasa-blue" />
            <span className="font-orbitron font-bold text-lg">NASA AI Explorer</span>
          </div>
          <div className="flex gap-6">
            <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/knowledge-graph" className="text-gray-300 hover:text-white transition-colors">
              Knowledge Graph
            </Link>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
