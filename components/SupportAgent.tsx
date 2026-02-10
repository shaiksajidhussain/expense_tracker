
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, User, Bot, Loader2, Headset, Sparkles, XCircle, ChevronRight } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SupportAgent: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Namaste! I'm your Artha Financial Concierge. How can I assist you with your finances today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are Artha's premium AI financial concierge. Artha is a high-end Indian personal finance app. 
          Your tone is professional, empathetic, and sophisticated. 
          Help users with:
          1. Understanding their financial data (expenses, investments).
          2. App navigation.
          3. General financial concepts (XIRR, CAGR, 80C tax deductions, UPI security).
          4. Troubleshooting sync issues.
          
          Guidelines:
          - Never give specific legal or financial advice (stocks to buy). Stick to general guidance.
          - Use occasional Indian context or greetings (Namaste, financial year cycle).
          - Be concise but helpful.`,
        },
      });

      // Simple wrapper to handle the streaming response update
      let currentResponse = '';
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      const response = await chat.sendMessageStream({ message: userMessage });
      
      for await (const chunk of response) {
        const text = chunk.text || '';
        currentResponse += text;
        setMessages(prev => {
          const last = prev[prev.length - 1];
          const rest = prev.slice(0, -1);
          return [...rest, { ...last, content: currentResponse }];
        });
      }
    } catch (error) {
      console.error("Support Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-160px)] md:h-[calc(100vh-100px)] flex flex-col gap-6 animate-in slide-in-from-right-8 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
            <Headset size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Support Concierge</h2>
            <p className="text-gray-400 text-sm">Your private AI assistant for all things Artha.</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/20">
          <Sparkles size={14} className="fill-emerald-400" />
          Powered by Gemini 3.0
        </div>
      </div>

      <div className="flex-1 glass rounded-3xl overflow-hidden flex flex-col border-white/5 relative">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] -z-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 blur-[120px] -z-10 rounded-full"></div>

        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-2 duration-300`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-white/10 text-blue-400'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white/5 text-gray-200 border border-white/5 rounded-tl-none'
              }`}>
                {msg.content || (isLoading && idx === messages.length - 1 ? <Loader2 size={16} className="animate-spin opacity-50" /> : null)}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Tips */}
        {messages.length < 3 && (
          <div className="px-6 py-2 flex gap-2 overflow-x-auto no-scrollbar">
            {["How do I sync Zerodha?", "What is XIRR?", "How safe is my data?", "Fixing SBI error"].map(tip => (
              <button 
                key={tip}
                onClick={() => setInput(tip)}
                className="whitespace-nowrap bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white px-4 py-2 rounded-full text-xs font-medium transition-all"
              >
                {tip}
              </button>
            ))}
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 border-t border-white/5 bg-white/[0.02]">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Ask me anything about your finances..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button 
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-500 transition-all disabled:opacity-50 disabled:bg-gray-700"
            >
              {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
          <p className="text-[10px] text-gray-500 text-center mt-3 font-medium uppercase tracking-widest">
            Your data is encrypted and secure. Conversations are private.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SupportAgent;
