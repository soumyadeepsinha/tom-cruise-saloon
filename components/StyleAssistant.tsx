
import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, Loader2, RefreshCw } from 'lucide-react';
import { getStyleAdviceStream } from '../services/geminiService';

const StyleAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isStreaming) return;

    setResponse('');
    setHasStarted(true);
    setIsStreaming(true);

    try {
      const stream = getStyleAdviceStream(query);
      for await (const chunk of stream) {
        setResponse(prev => prev + chunk);
      }
    } catch (error) {
      setResponse("My connection dropped! Could you try asking that again?");
    } finally {
      setIsStreaming(false);
    }
  };

  const resetForm = () => {
    setHasStarted(false);
    setResponse('');
    setQuery('');
  };

  return (
    <section className="py-24 relative overflow-hidden dark:bg-[#0a0a0a] bg-gray-50 transition-colors duration-300">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-[#DAA520]/15 to-transparent blur-[140px] rounded-full animate-float"
          style={{ animationDuration: '8s' }}
        ></div>
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-gradient-to-tl from-[#DAA520]/10 to-transparent blur-[120px] rounded-full animate-float"
          style={{ animationDuration: '10s', animationDelay: '-4s' }}
        ></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="glass p-10 md:p-16 rounded-[40px] dark:border-[#DAA520]/20 border-black/5 shadow-2xl transition-all duration-500">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-[#DAA520] rounded-2xl flex items-center justify-center text-black shadow-lg">
              <Sparkles size={32} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-bold dark:text-white text-gray-900">Style Chat</h2>
                <span className="px-2 py-0.5 bg-[#DAA520] text-black text-[10px] font-bold rounded uppercase tracking-tighter">Fast AI</span>
              </div>
              <p className="dark:text-gray-400 text-gray-500 text-sm mt-1">Talk to our expert stylist for quick tips and advice.</p>
            </div>
          </div>

          {!hasStarted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <textarea 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e as any);
                    }
                  }}
                  placeholder="Ask anything... 'What haircut suits an oval face?'"
                  className="w-full dark:bg-white/5 bg-black/5 border dark:border-white/10 border-black/10 rounded-2xl p-6 min-h-[120px] focus:outline-none focus:border-[#DAA520]/50 transition-colors resize-none text-lg dark:text-white text-gray-900 placeholder-gray-500 shadow-inner"
                />
                <div className="absolute bottom-4 right-6 text-[10px] text-gray-500 font-medium uppercase tracking-widest hidden md:block">
                  Press Enter to send
                </div>
              </div>
              <button 
                type="submit"
                disabled={isStreaming}
                className="w-full py-4 dark:bg-white bg-black dark:text-black text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-[#DAA520] transition-all disabled:opacity-50 shadow-xl active:scale-[0.98]"
              >
                {isStreaming ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    ASK STYLIST <Send size={20} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">You</span>
                </div>
                <div className="dark:bg-white/10 bg-[#DAA520] p-4 rounded-2xl rounded-tr-none border dark:border-white/10 border-transparent dark:text-gray-100 text-black font-medium shadow-sm max-w-[85%]">
                  {query}
                </div>
              </div>

              <div className="flex flex-col items-start gap-2">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-6 h-6 rounded-full bg-[#DAA520] flex items-center justify-center text-black">
                    <Bot size={14} />
                  </div>
                  <span className="text-[10px] font-bold text-[#DAA520] uppercase tracking-widest">Stylist</span>
                </div>
                <div className="dark:bg-[#DAA520]/10 bg-white p-6 rounded-3xl rounded-tl-none border dark:border-[#DAA520]/20 border-gray-200 dark:text-gray-200 text-gray-800 shadow-lg max-w-[90%] leading-relaxed">
                  <div className="text-lg">
                    {response ? (
                      response.split('\n').map((line, i) => (
                        <p key={i} className={i !== 0 ? 'mt-3' : ''}>{line}</p>
                      ))
                    ) : (
                      <div className="flex items-center gap-2 text-gray-500 italic text-sm">
                        <Loader2 className="animate-spin" size={16} />
                        Typing...
                      </div>
                    )}
                    {isStreaming && (
                      <span className="inline-block w-2 h-5 bg-[#DAA520] ml-1 animate-pulse align-middle rounded-full"></span>
                    )}
                  </div>
                  
                  {!isStreaming && (
                    <button 
                      onClick={resetForm}
                      className="mt-6 flex items-center gap-2 text-[#DAA520] font-bold text-xs uppercase tracking-widest hover:opacity-80 transition-opacity"
                    >
                      <RefreshCw size={14} />
                      Ask something else
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StyleAssistant;
