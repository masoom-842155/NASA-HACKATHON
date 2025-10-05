'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, User, Bell, Shield, Palette, Keyboard, Database, Download } from 'lucide-react';
import { useToast } from '@/components/ToastProvider';
import ProgressBar from '@/components/ProgressBar';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    research: true,
    updates: true
  });
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');
  const [dataUsage] = useState(75);
  const { showToast } = useToast();

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'shortcuts', label: 'Shortcuts', icon: Keyboard },
    { id: 'data', label: 'Data', icon: Database },
  ];

  const handleSave = () => {
    showToast({
      type: 'success',
      title: 'Settings Saved',
      message: 'Your preferences have been updated'
    });
  };

  const handleExport = () => {
    showToast({
      type: 'info',
      title: 'Export Started',
      message: 'Your data is being prepared for download'
    });
  };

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
            <SettingsIcon className="w-8 h-8 text-nasa-blue" />
            <h1 className="font-orbitron text-3xl font-bold gradient-text">Settings</h1>
          </div>
          <p className="text-gray-300 mt-2">
            Customize your NASA AI Explorer experience
          </p>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-80 flex-shrink-0"
          >
            <div className="glass-card-enhanced p-6 rounded-xl">
              <h2 className="font-orbitron text-lg font-bold mb-4 gradient-text">Preferences</h2>
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-nasa-blue/20 text-nasa-blue border border-nasa-blue/30'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.aside>

          {/* Main Content */}
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1"
          >
            <div className="glass-card-enhanced p-8 rounded-xl">
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <h2 className="font-orbitron text-2xl font-bold gradient-text">Profile Settings</h2>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nasa-blue focus-ring"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nasa-blue focus-ring"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nasa-blue focus-ring"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h2 className="font-orbitron text-2xl font-bold gradient-text">Notification Preferences</h2>
                  <div className="space-y-4">
                    {Object.entries(notifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div>
                          <h3 className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</h3>
                          <p className="text-sm text-gray-400">
                            {key === 'email' && 'Receive email notifications'}
                            {key === 'push' && 'Receive push notifications'}
                            {key === 'research' && 'Get notified about new research'}
                            {key === 'updates' && 'Receive app updates'}
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={value}
                            onChange={(e) => setNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-nasa-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-nasa-blue"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'appearance' && (
                <div className="space-y-6">
                  <h2 className="font-orbitron text-2xl font-bold gradient-text">Appearance</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Theme</label>
                      <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        className="w-full px-3 py-2 bg-jet-black/50 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nasa-blue focus:border-nasa-blue transition-all duration-300 hover:bg-jet-black/70 hover:border-white/30"
                        style={{
                          colorScheme: 'dark'
                        }}
                      >
                        <option value="dark" className="bg-jet-black text-white">Dark</option>
                        <option value="light" className="bg-jet-black text-white">Light</option>
                        <option value="auto" className="bg-jet-black text-white">Auto</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Language</label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full px-3 py-2 bg-jet-black/50 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nasa-blue focus:border-nasa-blue transition-all duration-300 hover:bg-jet-black/70 hover:border-white/30"
                        style={{
                          colorScheme: 'dark'
                        }}
                      >
                        <option value="en" className="bg-jet-black text-white">English</option>
                        <option value="es" className="bg-jet-black text-white">Spanish</option>
                        <option value="fr" className="bg-jet-black text-white">French</option>
                        <option value="de" className="bg-jet-black text-white">German</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'data' && (
                <div className="space-y-6">
                  <h2 className="font-orbitron text-2xl font-bold gradient-text">Data Management</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Storage Usage</h3>
                      <ProgressBar
                        progress={dataUsage}
                        label="Local Storage"
                        color="blue"
                        size="lg"
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <h3 className="font-medium">Export Data</h3>
                        <p className="text-sm text-gray-400">Download your research data</p>
                      </div>
                      <button
                        onClick={handleExport}
                        className="nasa-button-secondary flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        Export
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <button
                  onClick={handleSave}
                  className="nasa-button"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </motion.main>
        </div>
      </div>
    </div>
  );
}
