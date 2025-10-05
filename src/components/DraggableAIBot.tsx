'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Loader2, X, Move, Minimize2, Maximize2 } from 'lucide-react';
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

interface Position {
  x: number;
  y: number;
}

export default function DraggableAIBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [position, setPosition] = useState<Position>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('draggable-bot-position');
      if (saved) {
        return JSON.parse(saved);
      }
    }
    return { x: 20, y: 20 };
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<Position>({ x: 0, y: 0 });
  const [hasNewMessages, setHasNewMessages] = useState(false);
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
  const dragRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target !== dragRef.current && !dragRef.current?.contains(e.target as Node)) return;
    
    setIsDragging(true);
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    
    // Keep within viewport bounds
    const maxX = window.innerWidth - 400; // Chat window width
    const maxY = window.innerHeight - 600; // Chat window height
    
    const newPosition = {
      x: Math.max(0, Math.min(newX, maxX)),
      y: Math.max(0, Math.min(newY, maxY))
    };
    setPosition(newPosition);
    
    // Save position to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('draggable-bot-position', JSON.stringify(newPosition));
    }
  }, [isDragging, dragOffset]);

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset, handleMouseMove]);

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
          conversationHistory: messages.slice(-5)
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
      
      // Show notification if chat is closed
      if (!isOpen) {
        setHasNewMessages(true);
      }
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
    <>
      {/* Floating Bot Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsOpen(true);
            setHasNewMessages(false);
          }}
          className="relative w-16 h-16 bg-nasa-blue hover:bg-nasa-blue/80 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-300 hover:shadow-nasa-blue/50"
        >
          <Bot className="w-8 h-8" />
          {hasNewMessages && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-plasma-orange rounded-full flex items-center justify-center"
            >
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            </motion.div>
          )}
        </motion.button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed z-50"
            style={{
              left: position.x,
              top: position.y,
              width: isMinimized ? '300px' : '400px',
              height: isMinimized ? '60px' : '600px'
            }}
          >
            <div className="flex flex-col h-full bg-jet-black/95 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl draggable-bot">
              {/* Header - Draggable */}
              <div
                ref={dragRef}
                className="p-4 border-b border-white/10 draggable-bot-header"
                onMouseDown={handleMouseDown}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-nasa-blue/20 rounded-lg">
                      <Bot className="w-5 h-5 text-nasa-blue" />
                    </div>
                    <div>
                      <h3 className="font-orbitron text-lg font-bold gradient-text">NASA AI Assistant</h3>
                      <p className="text-xs text-gray-400">Powered by Gemini AI</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsMinimized(!isMinimized)}
                      className="p-1 hover:bg-white/10 rounded transition-colors"
                    >
                      {isMinimized ? <Maximize2 className="w-4 h-4 text-gray-400" /> : <Minimize2 className="w-4 h-4 text-gray-400" />}
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-1 hover:bg-white/10 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Move className="w-3 h-3 text-gray-500" />
                  <span className="text-xs text-gray-500">Drag to move</span>
                </div>
              </div>

              {!isMinimized && (
                <>
                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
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
                              <Bot className="w-4 h-4 text-nasa-blue" />
                            </div>
                          )}
                          
                          <div className={`max-w-[80%] ${message.type === 'user' ? 'order-first' : ''}`}>
                            <div className={`p-3 rounded-2xl ${
                              message.type === 'user' 
                                ? 'bg-nasa-blue/20 text-white ml-auto' 
                                : 'bg-white/5 text-gray-100'
                            }`}>
                              <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                              
                              {/* Visualizations */}
                              {message.visualizations && message.visualizations.length > 0 && (
                                <div className="mt-3 space-y-3">
                                  {message.visualizations.map((viz, index) => (
                                    <div key={index}>
                                      {viz.type === 'table' ? (
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                          <div className="flex items-center gap-2 mb-2">
                                            <span className="font-medium text-xs">{viz.title}</span>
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
                              <User className="w-4 h-4 text-gray-400" />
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
                          <Bot className="w-4 h-4 text-nasa-blue" />
                        </div>
                        <div className="p-3 bg-white/5 rounded-2xl">
                          <div className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin text-nasa-blue" />
                            <span className="text-gray-400 text-sm">AI is thinking...</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Quick Actions */}
                  {messages.length === 1 && (
                    <div className="p-4 border-t border-white/10">
                      <p className="text-xs text-gray-400 mb-2">Quick actions:</p>
                      <div className="flex flex-wrap gap-1">
                        {quickActions.map((action, index) => (
                          <button
                            key={index}
                            onClick={() => setInput(action.query)}
                            className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-xs text-gray-300 hover:text-white transition-colors border border-white/10"
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Input */}
                  <div className="p-4 border-t border-white/10">
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <input
                          ref={inputRef}
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder="Ask me about NASA data..."
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-nasa-blue focus:border-transparent text-sm"
                          disabled={isLoading}
                        />
                      </div>
                      <button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        className="px-4 py-2 bg-nasa-blue hover:bg-nasa-blue/80 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center gap-2"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
