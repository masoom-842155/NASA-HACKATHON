'use client';

import { motion } from 'framer-motion';
import { SignIn } from '@clerk/nextjs';
import { Rocket, Brain, Database } from 'lucide-react';

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative">
      {/* Background Elements */}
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
      </div>

      <div className="max-w-md w-full mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Rocket className="w-8 h-8 text-nasa-blue" />
            <h1 className="font-orbitron text-3xl font-bold">NASA AI Explorer</h1>
          </div>
          <p className="text-gray-300">
            Sign in to access the full NASA bioscience research database
          </p>
        </motion.div>

        {/* Clerk Sign In Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 rounded-xl"
        >
          <SignIn 
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "bg-transparent shadow-none border-none",
                headerTitle: "text-white font-orbitron text-2xl font-bold",
                headerSubtitle: "text-gray-300",
                socialButtonsBlockButton: "bg-white/10 border border-white/20 text-white hover:bg-nasa-blue/20 hover:border-nasa-blue/50 transition-all duration-300",
                formButtonPrimary: "bg-nasa-blue hover:bg-nasa-blue/80 text-white font-exo font-medium transition-all duration-300",
                formFieldInput: "bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:border-nasa-blue focus:ring-2 focus:ring-nasa-blue/20",
                formFieldLabel: "text-gray-300 font-exo font-medium",
                footerActionLink: "text-nasa-blue hover:text-nasa-blue/80",
                identityPreviewText: "text-gray-300",
                formResendCodeLink: "text-nasa-blue hover:text-nasa-blue/80",
                otpCodeFieldInput: "bg-white/5 border border-white/20 text-white focus:border-nasa-blue focus:ring-2 focus:ring-nasa-blue/20",
                formFieldSuccessText: "text-green-400",
                formFieldErrorText: "text-red-400"
              }
            }}
          />
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 grid grid-cols-3 gap-4"
        >
          <div className="text-center">
            <Brain className="w-6 h-6 text-nasa-blue mx-auto mb-2" />
            <p className="text-xs text-gray-400">AI Analysis</p>
          </div>
          <div className="text-center">
            <Database className="w-6 h-6 text-plasma-orange mx-auto mb-2" />
            <p className="text-xs text-gray-400">Research Data</p>
          </div>
          <div className="text-center">
            <Rocket className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-xs text-gray-400">Space Missions</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
