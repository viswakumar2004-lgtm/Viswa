
import React, { useState, useRef, useEffect } from 'react';
import { Gift, Send, X, Loader2, Sparkles, RefreshCw, ArrowRight } from 'lucide-react';
import { getGiftAdvice } from '../services/gemini';
import { useNavigate } from 'react-router-dom';
import { products, calculatePrice } from '../data/products';
import { useCart } from '../context';

const DEFAULT_OPTIONS = [
  "Birthday Gift 🎂",
  "Anniversary Ideas ❤️",
  "Something for Him 👨",
  "Something for Her 👩"
];

export const GiftAdvisor: React.FC = () => {
  const navigate = useNavigate();
  const { isGiftAdvisorOpen, setIsGiftAdvisorOpen } = useCart();
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Hi! I'm your Gift Genie 🧞‍♂️. Not sure what to get? Let's find the perfect gift together! Who are you shopping for today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentOptions, setCurrentOptions] = useState<string[]>(DEFAULT_OPTIONS);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isGiftAdvisorOpen]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    
    const newMessages = [...messages, { role: 'user' as const, text: text }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    setCurrentOptions([]); 

    const responseText = await getGiftAdvice(text, newMessages);
    
    let botMessageText = responseText || "I'm exploring the galaxy for ideas... Check back in a sec!";
    let newOptions: string[] = [];

    if (responseText && responseText.includes('||REPLIES||')) {
        const parts = responseText.split('||REPLIES||');
        botMessageText = parts[0].trim();
        if (parts[1]) {
            newOptions = parts[1].split('|').map(o => o.trim()).filter(o => o);
        }
    }

    setMessages(prev => [...prev, { role: 'bot', text: botMessageText }]);
    setCurrentOptions(newOptions.length > 0 ? newOptions : []);
    setLoading(false);
  };

  const handleRestart = () => {
      setMessages([{ role: 'bot', text: "Hi! I'm your Gift Genie 🧞‍♂️. Not sure what to get? Let's find the perfect gift together! Who are you shopping for today?" }]);
      setCurrentOptions(DEFAULT_OPTIONS);
  };

  const renderMessageContent = (text: string) => {
    const productLinkRegex = /\[(.*?)\]\(\/product\/(.*?)\)/g;
    const matches = [...text.matchAll(productLinkRegex)];
    
    if (matches.length > 0) {
        const parts = text.split(productLinkRegex);
        const textSegments = parts.filter((part, index) => index % 3 === 0);

        return (
            <div>
                {textSegments.map((part, i) => <span key={i}>{part}</span>)}
                <div className="flex flex-col gap-2 mt-3">
                    {matches.map((match, i) => {
                        const rawData = match[2]; // "ID|Price|Image"
                        const [pid, price, img] = rawData.split('|');
                        
                        return (
                            <div 
                                key={i} 
                                onClick={() => { navigate(`/product/${pid}`); if(window.innerWidth < 640) setIsGiftAdvisorOpen(false); }} 
                                className="flex items-center gap-3 bg-white p-2 rounded-xl border border-purple-100 shadow-sm cursor-pointer hover:shadow-md hover:border-primary transition-all group"
                            >
                                <img src={img || "https://via.placeholder.com/50"} alt="Product" className="w-12 h-12 rounded-lg object-cover bg-gray-100" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-[11px] font-bold text-gray-800 truncate group-hover:text-primary">{match[1]}</p>
                                    <p className="text-[10px] text-gray-500 font-medium">₹{price}</p>
                                </div>
                                <div className="bg-primary/10 p-1.5 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    <ArrowRight className="w-3 h-3" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }
    return <span>{text.replace(/\|\|REPLIES\|\|.*/, '')}</span>;
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 flex flex-col items-end font-sans">
      {isGiftAdvisorOpen && (
        <div className="bg-white w-72 h-96 rounded-2xl shadow-2xl flex flex-col border border-gray-100 overflow-hidden mb-3 animate-scale-up origin-bottom-right ring-1 ring-black/5">
          <div className="bg-gradient-to-r from-gray-900 to-purple-900 text-white p-3 flex justify-between items-center shadow-md shrink-0">
            <div className="flex items-center gap-2">
                <div className="bg-white/10 p-1.5 rounded-lg backdrop-blur-sm shadow-inner">
                    <Sparkles className="h-4 w-4 text-yellow-400" />
                </div>
                <div>
                    <h3 className="font-bold text-sm tracking-wide text-white">Gift Genie</h3>
                    <p className="text-[10px] text-purple-200 font-medium">AI Personal Shopper</p>
                </div>
            </div>
            <div className="flex items-center gap-1">
                <button onClick={handleRestart} title="Restart" className="hover:bg-white/10 p-1.5 rounded-full transition-colors"><RefreshCw className="h-3.5 w-3.5" /></button>
                <button onClick={() => setIsGiftAdvisorOpen(false)} className="hover:bg-white/10 p-1.5 rounded-full transition-colors"><X className="h-4 w-4" /></button>
            </div>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50/50 custom-scrollbar">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role === 'bot' && (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white text-[10px] mr-2 shrink-0 shadow-sm mt-1">
                        🧞‍♂️
                    </div>
                )}
                <div className={`max-w-[85%] p-3 rounded-2xl text-[12px] shadow-sm leading-relaxed ${
                    m.role === 'user' 
                    ? 'bg-primary text-white rounded-br-sm' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-sm'
                }`}>
                  {renderMessageContent(m.text)}
                </div>
              </div>
            ))}
            {loading && (
                <div className="flex justify-start items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px]">🧞‍♂️</div>
                    <div className="bg-white border border-gray-100 px-3 py-2 rounded-2xl rounded-tl-sm flex items-center gap-1.5 text-[10px] text-gray-500 shadow-sm">
                        <Loader2 className="animate-spin h-2.5 w-2.5 text-primary" /> Finding ideas...
                    </div>
                </div>
            )}
            
            {!loading && currentOptions.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2 justify-end animate-fade-in">
                    {currentOptions.map((opt, i) => (
                        <button 
                            key={i}
                            onClick={() => handleSend(opt)}
                            className="bg-white border border-purple-100 text-primary text-[11px] font-medium px-3 py-1.5 rounded-full hover:bg-purple-50 hover:border-primary hover:shadow-md transition-all active:scale-95"
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            )}
          </div>

          <div className="p-2.5 border-t border-gray-100 bg-white flex gap-2 items-center shrink-0">
            <input 
              className="flex-1 bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary border rounded-full px-4 py-2 text-xs focus:outline-none transition-all placeholder-gray-400"
              placeholder="Type your answer..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              autoFocus
            />
            <button 
                onClick={() => handleSend()} 
                disabled={loading || !input.trim()} 
                className="bg-primary text-white p-2 rounded-full hover:bg-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-95 shadow-md"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {!isGiftAdvisorOpen && (
        <button 
          onClick={() => setIsGiftAdvisorOpen(true)}
          className="bg-gray-900 hover:bg-black text-white p-3.5 rounded-full shadow-2xl transition-all transform hover:scale-110 hover:-translate-y-1 flex items-center justify-center group relative ring-4 ring-white/50"
        >
          <Gift className="h-6 w-6 text-yellow-400 animate-bounce-slow" />
          <span className="absolute right-0 top-0 -mt-1 -mr-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-white"></span>
          </span>
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 text-white text-[11px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg border border-gray-700">
            Need Gift Ideas?
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-gray-900 transform rotate-45 border-t border-r border-gray-700"></span>
          </span>
        </button>
      )}
    </div>
  );
};
