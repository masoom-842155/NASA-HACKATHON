'use client';

import { motion } from 'framer-motion';
import { Rocket, Brain, Database, Users, Award, ExternalLink } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen relative">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 border-b border-white/10 bg-jet-black/50 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Rocket className="w-8 h-8 text-nasa-blue" />
            <h1 className="font-orbitron text-3xl font-bold">About</h1>
          </div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Mission Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="glass-card p-8 rounded-xl nasa-glow">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-plasma-orange" />
              <h2 className="font-orbitron text-3xl font-bold">Our Mission</h2>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              The NASA AI Bioscience Explorer is a cutting-edge platform that leverages artificial intelligence 
              to unlock the vast potential of NASA&apos;s bioscience research data. Our mission is to make space 
              biology research accessible, understandable, and actionable for the next generation of space 
              explorers.
            </p>
            <p className="text-gray-300 leading-relaxed">
              By combining NASA&apos;s extensive bioscience database with Google&apos;s Gemini AI, we&apos;re creating 
              intelligent summaries, visualizations, and insights that help researchers, students, and space 
              enthusiasts understand the complex relationships between space biology and human exploration.
            </p>
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="font-orbitron text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300">
              <Brain className="w-12 h-12 text-nasa-blue mb-4" />
              <h3 className="font-orbitron text-xl font-bold mb-3">AI-Powered Analysis</h3>
              <p className="text-gray-300">
                Gemini AI analyzes complex bioscience research and provides intelligent, 
                easy-to-understand summaries of key findings and implications.
              </p>
            </div>

            <div className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300">
              <Database className="w-12 h-12 text-plasma-orange mb-4" />
              <h3 className="font-orbitron text-xl font-bold mb-3">Comprehensive Database</h3>
              <p className="text-gray-300">
                Access thousands of NASA bioscience publications, research papers, 
                and mission data in one centralized, searchable platform.
              </p>
            </div>

            <div className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300">
              <Rocket className="w-12 h-12 text-white mb-4" />
              <h3 className="font-orbitron text-xl font-bold mb-3">Mission Integration</h3>
              <p className="text-gray-300">
                Connect research findings to specific NASA missions, expeditions, 
                and space exploration initiatives.
              </p>
            </div>

            <div className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300">
              <Users className="w-12 h-12 text-nasa-blue mb-4" />
              <h3 className="font-orbitron text-xl font-bold mb-3">Knowledge Graph</h3>
              <p className="text-gray-300">
                Visualize complex relationships between organisms, missions, 
                and research findings through interactive network graphs.
              </p>
            </div>
          </div>
        </motion.section>

        {/* NASA Space Apps Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <div className="glass-card p-8 rounded-xl">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-plasma-orange" />
              <h2 className="font-orbitron text-3xl font-bold">NASA Space Apps 2025</h2>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              This project was developed for NASA Space Apps 2025, the world&apos;s largest annual hackathon. 
              Space Apps brings together coders, scientists, designers, storytellers, makers, builders, 
              and technologists to solve real-world problems on Earth and in space.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.spaceappschallenge.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="nasa-button-secondary flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                NASA Space Apps
              </a>
              <a
                href="https://www.nasa.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="nasa-button flex items-center gap-2"
              >
                <Rocket className="w-4 h-4" />
                NASA.gov
              </a>
            </div>
          </div>
        </motion.section>

        {/* Technology Stack */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-orbitron text-3xl font-bold text-center mb-12">Technology Stack</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-6 rounded-xl text-center">
              <h3 className="font-orbitron text-xl font-bold mb-3">Frontend</h3>
              <ul className="text-gray-300 space-y-2">
                <li>Next.js 14</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>Framer Motion</li>
                <li>shadcn/ui</li>
              </ul>
            </div>

            <div className="glass-card p-6 rounded-xl text-center">
              <h3 className="font-orbitron text-xl font-bold mb-3">AI & Data</h3>
              <ul className="text-gray-300 space-y-2">
                <li>Google Gemini AI</li>
                <li>NASA Open Data</li>
                <li>Axios HTTP Client</li>
                <li>JSON Data Processing</li>
              </ul>
            </div>

            <div className="glass-card p-6 rounded-xl text-center">
              <h3 className="font-orbitron text-xl font-bold mb-3">Deployment</h3>
              <ul className="text-gray-300 space-y-2">
                <li>Vercel Platform</li>
                <li>Edge Functions</li>
                <li>Static Generation</li>
                <li>CDN Distribution</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Credits */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <div className="glass-card p-8 rounded-xl">
            <h2 className="font-orbitron text-2xl font-bold mb-6">Credits & Acknowledgments</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div>
                <h3 className="font-orbitron text-lg font-bold mb-3 text-nasa-blue">Data Sources</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>• NASA Open Data Portal</li>
                  <li>• NASA Bioscience Research Database</li>
                  <li>• International Space Station Research</li>
                  <li>• NASA Technical Reports Server</li>
                </ul>
              </div>
              <div>
                <h3 className="font-orbitron text-lg font-bold mb-3 text-plasma-orange">AI Technology</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>• Google Gemini AI</li>
                  <li>• Natural Language Processing</li>
                  <li>• Machine Learning Analysis</li>
                  <li>• Intelligent Summarization</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-gray-400 text-sm">
                Built with ❤️ for NASA Space Apps 2025 • Powered by Gemini AI • 
                Open source and available for the space exploration community
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
