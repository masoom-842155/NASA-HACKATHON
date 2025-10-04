'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Rocket, Menu, X, Database, Network, Info, User, LogOut, Search } from 'lucide-react';
import { UserButton, SignInButton, useUser } from '@clerk/nextjs';
import KeyboardShortcuts from './KeyboardShortcuts';
import { useToast } from './ToastProvider';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { isSignedIn, user } = useUser();
  const { showToast } = useToast();

  const navItems = [
    { href: '/', label: 'Home', icon: Rocket },
    { href: '/dashboard', label: 'Dashboard', icon: Database },
    { href: '/knowledge-graph', label: 'Knowledge Graph', icon: Network },
    { href: '/about', label: 'About', icon: Info },
  ];

  return (
    <nav className="relative z-50 border-b border-white/10 bg-jet-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          className="flex items-center justify-between h-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Rocket className="w-8 h-8 text-nasa-blue" />
            </motion.div>
            <span className="font-orbitron text-xl font-bold group-hover:gradient-text-nasa transition-all duration-300">
              NASA AI Explorer
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 hover-lift ${
                      isActive
                        ? 'text-nasa-blue bg-nasa-blue/10 nasa-glow'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <motion.div
                      whileHover={{ rotate: 15 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.div>
                    <span className="font-exo font-medium">{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
            
            {/* Search and Command Palette */}
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => showToast({
                  type: 'info',
                  title: 'Search Feature',
                  message: 'Advanced search coming soon!'
                })}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title="Search (Ctrl+/)"
              >
                <Search className="w-4 h-4" />
              </motion.button>
              
            </div>

            {/* Authentication Section */}
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
              {isSignedIn ? (
                <div className="flex items-center gap-3">
                  <div className="text-sm text-gray-300">
                    Welcome, <span className="text-nasa-blue font-medium">{user?.firstName || 'Astronaut'}</span>
                  </div>
                  <UserButton 
                    appearance={{
                      elements: {
                        avatarBox: "w-8 h-8",
                        userButtonPopoverCard: "bg-jet-black border border-white/10",
                        userButtonPopoverActionButton: "text-white hover:bg-nasa-blue/10",
                        userButtonPopoverActionButtonText: "text-gray-300",
                        userButtonPopoverFooter: "hidden"
                      }
                    }}
                  />
                </div>
              ) : (
                <SignInButton mode="modal">
                  <button className="nasa-button-secondary flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Sign In
                  </button>
                </SignInButton>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </motion.div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'text-nasa-blue bg-nasa-blue/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-exo font-medium">{item.label}</span>
                </Link>
              );
            })}
            
            {/* Mobile Authentication */}
            <div className="pt-4 border-t border-white/10">
              {isSignedIn ? (
                <div className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-nasa-blue" />
                    <div>
                      <div className="text-sm text-gray-300">
                        Welcome, <span className="text-nasa-blue font-medium">{user?.firstName || 'Astronaut'}</span>
                      </div>
                    </div>
                  </div>
                  <UserButton 
                    appearance={{
                      elements: {
                        avatarBox: "w-8 h-8",
                        userButtonPopoverCard: "bg-jet-black border border-white/10",
                        userButtonPopoverActionButton: "text-white hover:bg-nasa-blue/10",
                        userButtonPopoverActionButtonText: "text-gray-300",
                        userButtonPopoverFooter: "hidden"
                      }
                    }}
                  />
                </div>
              ) : (
                <SignInButton mode="modal">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300">
                    <User className="w-5 h-5" />
                    <span className="font-exo font-medium">Sign In</span>
                  </button>
                </SignInButton>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Keyboard Shortcuts */}
      <KeyboardShortcuts
        onSearch={() => showToast({
          type: 'info',
          title: 'Search Feature',
          message: 'Advanced search coming soon!'
        })}
      />
    </nav>
  );
}
