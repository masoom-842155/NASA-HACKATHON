'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Rocket, Home, ArrowLeft, Satellite } from 'lucide-react';

export default function ErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-32 h-32 border border-nasa-blue/20 rounded-full"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 0.9, 1]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-plasma-orange/20 rounded-full"
        />
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/3 right-1/3 w-16 h-16 border border-white/10 rounded-full"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        {/* 404 Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", damping: 10 }}
          className="mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-9xl font-orbitron font-bold text-nasa-blue"
            >
              404
            </motion.div>
            <motion.div
              animate={{ 
                x: [0, 10, -10, 0],
                y: [0, -5, 5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-4 -right-4"
            >
              <Satellite className="w-16 h-16 text-plasma-orange" />
            </motion.div>
          </div>
        </motion.div>

        {/* Lost in Space Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="font-orbitron text-4xl md:text-6xl font-bold mb-4">
            <span className="text-white">Lost in</span>{' '}
            <span className="text-nasa-blue">Space?</span>
          </h1>
          <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
            Houston, we have a problem! The page you&apos;re looking for seems to have 
            drifted off into the cosmic void.
          </p>
        </motion.div>

        {/* Mission Control Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="glass-card p-8 rounded-xl mb-8 max-w-2xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-4">
            <Rocket className="w-6 h-6 text-nasa-blue" />
            <h2 className="font-orbitron text-xl font-bold">Mission Control Status</h2>
          </div>
          <div className="text-left space-y-2 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span>Navigation system offline</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span>Searching for target coordinates...</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Alternative routes available</span>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/" className="nasa-button group">
            <Home className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
            Return to Earth
          </Link>
          <Link href="/dashboard" className="nasa-button-secondary group">
            <Rocket className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
            Launch Dashboard
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="nasa-button-secondary group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Go Back
          </button>
        </motion.div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-12 glass-card p-6 rounded-xl max-w-2xl mx-auto"
        >
          <h3 className="font-orbitron text-lg font-bold mb-4 text-nasa-blue">Space Fact</h3>
          <p className="text-gray-300 text-sm">
            Did you know? The International Space Station travels at approximately 17,500 mph, 
            completing an orbit around Earth every 90 minutes. That&apos;s faster than a speeding bullet!
          </p>
        </motion.div>
      </div>
    </div>
  );
}
