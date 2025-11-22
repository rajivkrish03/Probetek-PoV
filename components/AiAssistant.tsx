import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { ChatMessage, LoadingState } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello! I am the Probetek Product Assistant. How can I help you with our research equipment today?', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loadingState === LoadingState.LOADING) return;

    const userText = input.trim();
    setInput('');
    setLoadingState(LoadingState.LOADING);

    // Add user message
    const updatedMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', text: userText, timestamp: Date.now() }
    ];
    setMessages(updatedMessages);

    try {
      // Format history for Gemini
      // Exclude the last message as it will be sent as the new message
      const historyForGemini = updatedMessages.slice(0, -1).map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await sendMessageToGemini(historyForGemini, userText);

      setMessages(prev => [
        ...prev,
        { role: 'model', text: responseText, timestamp: Date.now() }
      ]);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { role: 'model', text: "I'm having trouble connecting to the server. Please try again later.", timestamp: Date.now() }
      ]);
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[90vw] sm:w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300">
          {/* Header */}
          <div className="bg-slate-900 p-4 flex justify-between items-center">
            <div className="flex items-center text-white">
                <div className="p-2 bg-probetek-teal rounded-full mr-3">
                    <Sparkles size={16} className="text-white" />
                </div>
                <div>
                    <h3 className="font-bold text-sm">Probetek AI Assistant</h3>
                    <p className="text-xs text-slate-400">Powered by Gemini</p>
                </div>
            </div>
            <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-probetek-teal text-white rounded-br-none' 
                    : 'bg-white text-slate-800 border border-gray-200 shadow-sm rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loadingState === LoadingState.LOADING && (
                <div className="flex justify-start">
                    <div className="bg-white text-slate-800 border border-gray-200 shadow-sm rounded-2xl rounded-bl-none px-4 py-3 flex items-center">
                        <Loader2 className="animate-spin h-4 w-4 mr-2 text-probetek-teal" />
                        <span className="text-xs text-slate-500">Thinking...</span>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about our products..."
                className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-probetek-teal focus:ring-1 focus:ring-probetek-teal bg-gray-50"
              />
              <button
                onClick={handleSend}
                disabled={loadingState === LoadingState.LOADING || !input.trim()}
                className="p-2 bg-probetek-teal text-white rounded-full hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${isOpen ? 'bg-slate-800' : 'bg-gradient-to-r from-probetek-teal to-emerald-600'} text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 group`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} className="group-hover:animate-pulse" />}
        {!isOpen && <span className="font-medium pr-2 hidden sm:block">Ask AI Expert</span>}
      </button>
    </div>
  );
};

export default AiAssistant;