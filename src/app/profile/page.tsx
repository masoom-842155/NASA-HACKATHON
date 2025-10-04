'use client';

import { motion } from 'framer-motion';
import { UserProfile } from '@clerk/nextjs';
import { Rocket, Brain, Database, Calendar } from 'lucide-react';

export default function ProfilePage() {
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
            <h1 className="font-orbitron text-3xl font-bold">Mission Control Profile</h1>
          </div>
          <p className="text-gray-300 mt-2">
            Manage your NASA AI Explorer account and preferences
          </p>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 rounded-xl"
        >
          <UserProfile 
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "bg-transparent shadow-none border-none",
                headerTitle: "text-white font-orbitron text-2xl font-bold",
                headerSubtitle: "text-gray-300",
                profileSectionTitle: "text-white font-orbitron text-lg font-bold",
                formButtonPrimary: "bg-nasa-blue hover:bg-nasa-blue/80 text-white font-exo font-medium transition-all duration-300",
                formFieldInput: "bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:border-nasa-blue focus:ring-2 focus:ring-nasa-blue/20",
                formFieldLabel: "text-gray-300 font-exo font-medium",
                identityPreviewText: "text-gray-300",
                formFieldSuccessText: "text-green-400",
                formFieldErrorText: "text-red-400",
                formFieldWarningText: "text-yellow-400",
                navbarButton: "text-gray-300 hover:text-white hover:bg-white/5",
                navbarButtonActive: "text-nasa-blue bg-nasa-blue/10",
                formFieldInputShowPasswordButton: "text-gray-400 hover:text-white",
                formFieldInputShowPasswordIcon: "text-gray-400",
                accordionTriggerButton: "text-gray-300 hover:text-white hover:bg-white/5",
                accordionContent: "text-gray-300",
                badge: "bg-nasa-blue/20 text-nasa-blue border border-nasa-blue/30",
                avatarBox: "w-16 h-16",
                avatarImageActionsUpload: "bg-nasa-blue hover:bg-nasa-blue/80",
                avatarImageActionsUploadIcon: "text-white",
                formButtonReset: "text-gray-400 hover:text-white",
                formButtonSecondary: "bg-white/10 border border-white/20 text-white hover:bg-white/20",
                formResendCodeLink: "text-nasa-blue hover:text-nasa-blue/80",
                otpCodeFieldInput: "bg-white/5 border border-white/20 text-white focus:border-nasa-blue focus:ring-2 focus:ring-nasa-blue/20"
              }
            }}
          />
        </motion.div>

        {/* Mission Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 grid md:grid-cols-3 gap-6"
        >
          <div className="glass-card p-6 rounded-xl text-center">
            <Brain className="w-8 h-8 text-nasa-blue mx-auto mb-3" />
            <h3 className="font-orbitron text-lg font-bold mb-2">AI Analysis</h3>
            <p className="text-gray-300 text-sm">
              Access to Gemini AI-powered research analysis and insights
            </p>
          </div>

          <div className="glass-card p-6 rounded-xl text-center">
            <Database className="w-8 h-8 text-plasma-orange mx-auto mb-3" />
            <h3 className="font-orbitron text-lg font-bold mb-2">Research Database</h3>
            <p className="text-gray-300 text-sm">
              Full access to NASA bioscience research publications
            </p>
          </div>

          <div className="glass-card p-6 rounded-xl text-center">
            <Calendar className="w-8 h-8 text-white mx-auto mb-3" />
            <h3 className="font-orbitron text-lg font-bold mb-2">Mission Timeline</h3>
            <p className="text-gray-300 text-sm">
              Track your exploration journey through space research
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
