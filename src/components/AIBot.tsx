'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Loader2, BarChart3 } from 'lucide-react';
import { useToast } from './ToastProvider';
import DataVisualization from './DataVisualization';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  data?: Record<string, unknown>;
  visualizations?: VisualizationData[];
}

interface VisualizationData {
  type: 'chart' | 'graph' | 'table' | 'image';
  title: string;
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor?: string | string[];
      borderColor?: string | string[];
      borderWidth?: number;
    }[];
  };
  config?: Record<string, unknown>;
}

interface AIBotProps {
  className?: string;
}

export default function AIBot({ className = '' }: AIBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m your NASA AI Assistant. I can help you explore NASA data, analyze research, and create visualizations. What would you like to know about?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-bot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: input.trim(),
          conversationHistory: messages.slice(-5) // Send last 5 messages for context
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: data.response,
        timestamp: new Date(),
        data: data.data,
        visualizations: data.visualizations
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      showToast({
        type: 'error',
        title: 'Error',
        message: 'Failed to get AI response. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: 'NASA Missions', query: 'Show me recent NASA missions' },
    { label: 'Space Research', query: 'What are the latest space research findings?' },
    { label: 'Mars Data', query: 'Tell me about Mars exploration data' },
    { label: 'Astronaut Health', query: 'How does space affect astronaut health?' }
  ];

  return (
    <div className={`flex flex-col h-full bg-jet-black/50 backdrop-blur-md rounded-2xl border border-white/10 ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-nasa-blue/20 rounded-lg">
            <Bot className="w-6 h-6 text-nasa-blue" />
          </div>
          <div>
            <h2 className="font-orbitron text-xl font-bold gradient-text">NASA AI Assistant</h2>
            <p className="text-sm text-gray-400">Powered by Gemini AI</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'bot' && (
                <div className="p-2 bg-nasa-blue/20 rounded-lg flex-shrink-0">
                  <Bot className="w-5 h-5 text-nasa-blue" />
                </div>
              )}
              
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-first' : ''}`}>
                <div className={`p-4 rounded-2xl ${
                  message.type === 'user' 
                    ? 'bg-nasa-blue/20 text-white ml-auto' 
                    : 'bg-white/5 text-gray-100'
                }`}>
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  
                  {/* Visualizations */}
                  {message.visualizations && message.visualizations.length > 0 && (
                    <div className="mt-4 space-y-4">
                      {message.visualizations.map((viz, index) => (
                        <div key={index}>
                          {viz.type === 'table' ? (
                            <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                              <div className="flex items-center gap-2 mb-2">
                                <BarChart3 className="w-4 h-4 text-nasa-blue" />
                                <span className="font-medium text-sm">{viz.title}</span>
                              </div>
                              <pre className="text-xs text-gray-300 overflow-x-auto">
                                {JSON.stringify(viz.data, null, 2)}
                              </pre>
                            </div>
                          ) : (
                            <DataVisualization
                              type={viz.type as 'line' | 'bar' | 'pie' | 'scatter' | 'area'}
                              title={viz.title}
                              data={viz.data}
                              config={viz.config}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>

              {message.type === 'user' && (
                <div className="p-2 bg-gray-600/20 rounded-lg flex-shrink-0">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3 justify-start"
          >
            <div className="p-2 bg-nasa-blue/20 rounded-lg flex-shrink-0">
              <Bot className="w-5 h-5 text-nasa-blue" />
            </div>
            <div className="p-4 bg-white/5 rounded-2xl">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-nasa-blue" />
                <span className="text-gray-400">AI is thinking...</span>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {messages.length === 1 && (
        <div className="p-6 border-t border-white/10">
          <p className="text-sm text-gray-400 mb-3">Quick actions:</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => setInput(action.query)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-gray-300 hover:text-white transition-colors border border-white/10"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-6 border-t border-white/10">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about NASA data, research, or space exploration..."
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-nasa-blue focus:border-transparent"
              disabled={isLoading}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="px-6 py-3 bg-nasa-blue hover:bg-nasa-blue/80 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center gap-2"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
