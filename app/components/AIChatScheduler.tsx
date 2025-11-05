'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Bot, User, Loader2, X, Maximize2, Minimize2 } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIChatSchedulerProps {
  onScheduleCreated?: (schedule: any) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function AIChatScheduler({ onScheduleCreated, isOpen, onClose }: AIChatSchedulerProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your AI scheduling assistant. Tell me what assignments you have and when they're due, and I'll create an optimal study schedule for you! 🚀",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Call your AI scheduling API
      const response = await fetch('/api/generate-schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: input,
          currentDate: new Date().toISOString(),
          targetDate: new Date().toISOString(),
          assignments: [], // In production, fetch from database
          dockingStations: [],
          timePatterns: [],
          preferences: {
            orbitalPreference: 'dawn',
            maxSessionLength: 120,
            minBreakLength: 15,
            avoidFridays: false,
          },
        }),
      });

      const data = await response.json();

      // Create AI response
      let aiResponse = '';
      if (data.sessions && data.sessions.length > 0) {
        aiResponse = `✅ I've created an optimized schedule for you!\n\n`;
        aiResponse += `📅 ${data.sessions.length} work sessions scheduled\n`;
        aiResponse += `⏱️ Total: ${data.totalScheduledHours?.toFixed(1) || 0} hours\n`;
        aiResponse += `🎯 Average confidence: ${data.averageConfidence || 0}%\n\n`;

        if (data.sessions.length > 0) {
          aiResponse += `**Today's Sessions:**\n`;
          data.sessions.slice(0, 3).forEach((session: any, i: number) => {
            aiResponse += `${i + 1}. ${session.startTime} - ${session.endTime}: ${session.assignmentName}\n`;
          });
        }

        if (data.insights && data.insights.length > 0) {
          aiResponse += `\n💡 **Insights:**\n${data.insights.join('\n')}`;
        }

        // Notify parent component
        if (onScheduleCreated) {
          onScheduleCreated(data);
        }
      } else {
        aiResponse = `I understand you want to schedule: "${input}"\n\nTo create a schedule, please tell me:\n1. What assignments do you have?\n2. When are they due?\n3. How long do you estimate each will take?\n\nExample: "I have a math exam on Friday, a CS project due next Monday (6 hours), and reading for history due Wednesday (2 hours)"`;
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error calling AI:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please try again! 🛸",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ai-chat-scheduler"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className={`glass-panel rounded-2xl shadow-2xl overflow-hidden transition-all ${
            isExpanded ? 'w-full h-full max-w-full' : 'w-full max-w-2xl h-[600px]'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#06B6D4] to-[#6B46C1] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">AI Scheduling Assistant</h3>
                <p className="text-white/80 text-xs">Ask me to create your study schedule</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-8 h-8 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                {isExpanded ? (
                  <Minimize2 className="w-4 h-4 text-white" />
                ) : (
                  <Maximize2 className="w-4 h-4 text-white" />
                )}
              </button>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#0A0E1A]/50" style={{ height: 'calc(100% - 140px)' }}>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'user'
                      ? 'bg-[#06B6D4]'
                      : 'bg-gradient-to-br from-[#8B5CF6] to-[#10B981]'
                  }`}
                >
                  {message.role === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>
                <div
                  className={`flex-1 max-w-[70%] ${
                    message.role === 'user' ? 'text-right' : 'text-left'
                  }`}
                >
                  <div
                    className={`inline-block rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-[#06B6D4] text-white'
                        : 'bg-white/10 text-white border border-white/10'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                  <p className="text-xs text-white/40 mt-1 px-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </motion.div>
            ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#10B981] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white/10 rounded-2xl px-4 py-3 border border-white/10">
                  <Loader2 className="w-5 h-5 text-[#06B6D4] animate-spin" />
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-[#0A0E1A]/80 border-t border-white/10">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message... (e.g., 'I have 3 assignments due this week')"
                className="flex-1 bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="px-6 py-3 rounded-xl font-semibold text-white flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 100%)',
                }}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-white/40 mt-2 text-center">
              💡 Tip: Tell me about your assignments and I'll create an optimal schedule
            </p>
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}

