import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Bot, Loader2, Link as LinkIcon } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { Message } from '../types';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Assalomu Alaykum! I am Seyitbek's AI Assistant. Ask me about his contributions to the Digital Uzbekistan vision.",
      timestamp: new Date()
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const { text, sources } = await sendMessageToGemini(input);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: text,
        timestamp: new Date(),
        sources: sources
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center justify-center w-16 h-16 bg-gradient-to-r from-uzbek-blue to-uzbek-green rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 border-2 border-white"
        >
          <MessageSquare className="w-8 h-8 text-white animate-pulse" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-uzbek-red rounded-full border-2 border-white"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 overflow-hidden flex flex-col border border-uzbek-gold/30 animate-slide-up h-[550px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-uzbek-blue via-blue-600 to-uzbek-green p-4 flex justify-between items-center text-white relative overflow-hidden">
             {/* Decorative pattern overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
            
            <div className="flex items-center space-x-3 z-10">
              <div className="relative">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse absolute top-0 right-0"></div>
                <Bot size={24} />
              </div>
              <div>
                <h3 className="font-bold font-serif leading-none">Seyitbek AI</h3>
                <span className="text-[10px] text-blue-100 uppercase tracking-widest">Digital Patriot</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-blue-100 hover:text-white transition-colors z-10"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-uzbek-blue text-white rounded-br-none' 
                    : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                }`}>
                  <p className="leading-relaxed">{msg.text}</p>
                </div>
                
                {/* Sources Display */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-2 max-w-[85%] bg-gray-100 p-2 rounded-lg border border-gray-200">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1 flex items-center">
                      <LinkIcon size={10} className="mr-1" /> Verified Sources:
                    </p>
                    <ul className="space-y-1">
                      {msg.sources.slice(0, 3).map((source, idx) => (
                        <li key={idx} className="text-xs truncate">
                          <a 
                            href={source.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-uzbek-blue hover:text-uzbek-red hover:underline flex items-center"
                          >
                            <span className="w-1.5 h-1.5 bg-uzbek-green rounded-full mr-1.5 shrink-0"></span>
                            {source.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <span className="text-[10px] text-gray-400 mt-1 px-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
            {loading && (
               <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-gray-200 shadow-sm flex items-center space-x-3">
                  <Loader2 size={18} className="animate-spin text-uzbek-blue" />
                  <span className="text-xs text-gray-500 font-medium">Consulting global knowledge...</span>
                </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-100 relative">
            <div className="flex items-center space-x-2 bg-gray-50 rounded-full px-4 py-2 border border-gray-200 focus-within:border-uzbek-blue focus-within:ring-2 focus-within:ring-blue-50 transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about my work..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-gray-700 placeholder-gray-400 outline-none"
              />
              <button
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="p-2 bg-gradient-to-r from-uzbek-blue to-uzbek-green text-white rounded-full hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
              >
                <Send size={16} />
              </button>
            </div>
            <div className="text-center mt-2 flex justify-center items-center gap-1">
               <span className="w-1 h-1 bg-uzbek-blue rounded-full"></span>
               <span className="w-1 h-1 bg-uzbek-white border border-gray-300 rounded-full"></span>
               <span className="w-1 h-1 bg-uzbek-green rounded-full"></span>
               <span className="text-[10px] text-gray-400 ml-1">Powered by Gemini AI</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;