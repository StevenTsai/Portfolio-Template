import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Command, RefreshCw, MessageSquare, Terminal, HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useI18n } from '../hooks/useI18n';
import { ChatMessage } from '../types';

interface AICopilotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export default function AICopilot({ isOpen, onClose, onOpen }: AICopilotProps) {
  const { t } = useTranslation(['aiCopilot']);
  const { formatTime } = useI18n();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const welcomeMessage: ChatMessage = {
    id: 'welcome',
    role: 'model',
    content: t('aiCopilot:welcome'),
    timestamp: formatTime(new Date()),
  };

  useEffect(() => {
    // Populate welcome messages if empty
    if (messages.length === 0) {
      setMessages([welcomeMessage]);
    }
  }, []);

  useEffect(() => {
    // Scroll to bottom whenever messages list is altered
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const quickPrompts = [
    t('aiCopilot:quickPrompts.project'),
    t('aiCopilot:quickPrompts.hire'),
    t('aiCopilot:quickPrompts.ai'),
    t('aiCopilot:quickPrompts.contact'),
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      content: text,
      timestamp: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    try {
      // Gather last 8 historical context messages to feed to server
      const chatHistory = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-8)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text,
          history: chatHistory,
        }),
      });

      if (!res.ok) {
        throw new Error(t('aiCopilot:errors.networkHandshakeFailed'));
      }

      const contentType = res.headers.get('content-type') || '';

      // Handle JSON fallback response (offline mode)
      if (contentType.includes('application/json')) {
        const data = await res.json();
        const fallbackMsg: ChatMessage = {
          id: Math.random().toString(),
          role: 'model',
          content: data.reply || data.content || 'No response',
          timestamp: formatTime(new Date()),
        };
        setMessages((prev) => [...prev, fallbackMsg]);
        setLoading(false);
        return;
      }

      // Handle SSE streaming response
      const messageId = Math.random().toString();
      const placeholderMsg: ChatMessage = {
        id: messageId,
        role: 'model',
        content: '',
        timestamp: formatTime(new Date()),
      };

      setMessages((prev) => [...prev, placeholderMsg]);

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let accumulatedContent = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') break;

              try {
                const parsed = JSON.parse(data);
                if (parsed.content) {
                  accumulatedContent += parsed.content;
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === messageId ? { ...m, content: accumulatedContent } : m
                    )
                  );
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
      }
    } catch (err: any) {
      console.error(err);
      // Fallback if server also fails
      const fallbackMsg: ChatMessage = {
        id: Math.random().toString(),
        role: 'model',
        content: t('aiCopilot:fallback.default'),
        timestamp: formatTime(new Date()),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([welcomeMessage]);
  };

  // Convert simple markdown-like elements (**bold**, Bullet items) to raw elements
  const renderMessageContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      // Bullet items
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const rawText = line.trim().substring(2);
        return (
          <li key={idx} className="ml-4 list-disc text-xs text-on-surface-variant leading-relaxed">
            {parseBold(rawText)}
          </li>
        );
      }
      return (
        <p key={idx} className="text-xs text-on-surface leading-relaxed mb-2.5 last:mb-0">
          {parseBold(line)}
        </p>
      );
    });
  };

  const parseBold = (text: string) => {
    const regex = /\*\*(.*?)\*\*/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }
      parts.push(
        <strong key={match.index} className="text-secondary font-bold">
          {match[1]}
        </strong>
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  return (
    <>
      {/* Floating Entry Bubble Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={onOpen}
            className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-surface shadow-[0_6px_24px_rgba(128,131,255,0.4)] hover:shadow-[0_8px_30px_rgba(128,131,255,0.6)] cursor-pointer hover:scale-105 active:scale-95 transition-all group"
            title={t('aiCopilot:ariaLabels.openAssistant')}
            aria-label={t('aiCopilot:ariaLabels.openAssistant')}
          >
            {/* Pulsing ring */}
            <span className="absolute inset-x-0 inset-y-0 rounded-full border border-primary/40 animate-ping opacity-60" />
            <Bot className="w-6 h-6 text-slate-900 group-hover:rotate-12 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Slide-Up Professional Console Drawer Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[440px] h-[600px] rounded-3xl bg-[#161622] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col text-left overflow-hidden"
          >
            {/* Header Title Bar */}
            <div className="flex items-center justify-between p-4 bg-[#1b1b26] border-b border-white/5 select-none shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    {t('aiCopilot:title')}
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  </h3>
                  <div className="text-[9px] font-mono text-outline uppercase tracking-widest mt-0.5">
                    Powering by MiMo V2.5 Pro
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* Reset dialogue */}
                <button
                  onClick={handleClearHistory}
                  className="w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center text-outline hover:text-white transition-colors cursor-pointer"
                  title="Clear history chat logs"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                {/* Close panel */}
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center text-outline hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Core Messages panel */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-[#13131b]/60">
              {messages.map((msg) => {
                const isModel = msg.role === 'model';
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 ${isModel ? 'justify-start' : 'justify-end'} text-left`}
                  >
                    {isModel && (
                      <div className="w-7 h-7 rounded-md bg-white/5 border border-white/5 flex items-center justify-center text-primary shrink-0 select-none">
                        <Terminal className="w-3.5 h-3.5" />
                      </div>
                    )}
                    
                    <div className="max-w-[85%] space-y-0.5">
                      <div
                        className={`p-3.5 rounded-2xl text-[11px] font-sans ${
                          isModel
                            ? 'bg-[#1b1b26] text-on-surface-variant border border-white/5 rounded-tl-none'
                            : 'bg-primary text-slate-900 font-medium rounded-tr-none shadow-[0_3px_10px_rgba(192,193,255,0.2)]'
                        }`}
                      >
                        {renderMessageContent(msg.content)}
                      </div>
                      <div className={`text-[8px] font-mono text-outline px-1 ${!isModel ? 'text-right' : ''}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Loader indicator while requesting */}
              {loading && (
                <div className="flex gap-2.5 justify-start text-left select-none">
                  <div className="w-7 h-7 rounded-md bg-white/5 border border-white/5 flex items-center justify-center text-primary shrink-0">
                    <Terminal className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="p-3 bg-[#1b1b26] rounded-2xl rounded-tl-none border border-white/5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Suggestion Bubble items (only displayed if we have only welcome & first dialogue setup) */}
            {messages.length <= 2 && !loading && (
              <div className="p-3 bg-[#1b1b26]/40 border-t border-white/5 space-y-2 select-none shrink-0">
                <div className="flex items-center gap-1 text-[9px] font-mono text-outline uppercase">
                  <Command className="w-3 h-3 text-secondary" />
                  {t('aiCopilot:quickSuggestionsLabel')}
                </div>
                <div className="flex flex-col gap-1.5">
                  {quickPrompts.map((prompt, pIdx) => (
                    <button
                      key={pIdx}
                      onClick={() => handleSendMessage(prompt)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] text-on-surface-variant hover:text-white border border-white/5 hover:border-white/10 transition-colors truncate cursor-pointer font-sans font-light"
                    >
                      ➢ {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Footer Panel */}
            <div className="p-3 bg-[#1b1b26] border-t border-white/5 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={t('aiCopilot:inputPlaceholder')}
                  className="flex-grow px-3.5 py-2.5 rounded-xl bg-white/5 text-xs text-white border border-white/10 focus:border-secondary outline-none transition-colors font-sans font-light"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || loading}
                  className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-secondary text-surface flex items-center justify-center hover:opacity-95 active:scale-95 transition-transform shrink-0 disabled:opacity-40 cursor-pointer"
                  aria-label={t('aiCopilot:ariaLabels.sendQuery')}
                >
                  <Send className="w-3.5 h-3.5 text-slate-900" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
