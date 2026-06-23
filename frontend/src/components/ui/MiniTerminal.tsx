import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';

interface MiniTerminalProps {
  className?: string;
}

/**
 * Compact terminal component for hero section
 * Shows real-time system status with typing effect
 */
export default function MiniTerminal({ className = '' }: MiniTerminalProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const lines = [
    { type: 'command', text: '$ sh status.sh --prod' },
    { type: 'success', text: '✔ System Status: OPTIMAL' },
    { type: 'info', text: '└─ Response Time: 4.2ms' },
    { type: 'info', text: '└─ Uptime: 99.97%' },
    { type: 'command', text: '$ curl -s /api/health' },
    { type: 'success', text: '{"status": "healthy", "services": 12}' },
    { type: 'cursor', text: '● READY FOR INQUIRY' },
  ];

  useEffect(() => {
    if (currentLine >= lines.length) {
      setIsTyping(false);
      return;
    }

    const line = lines[currentLine];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex <= line.text.length) {
        setDisplayText(line.text.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setCurrentLine((prev) => prev + 1);
          setDisplayText('');
        }, 300);
      }
    }, 30);

    return () => clearInterval(typeInterval);
  }, [currentLine]);

  const getLineColor = (type: string) => {
    switch (type) {
      case 'command':
        return 'text-secondary';
      case 'success':
        return 'text-emerald-400';
      case 'info':
        return 'text-slate-400';
      case 'cursor':
        return 'text-green-400 animate-pulse';
      default:
        return 'text-slate-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className={`relative overflow-hidden rounded-xl bg-black/60 border border-white/10 backdrop-blur-sm ${className}`}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10 bg-white/[0.02]">
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-red-500/80" />
          <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
          <span className="w-2 h-2 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-1 text-[9px] font-mono text-outline">
          <Terminal className="w-3 h-3 text-secondary" />
          <span>status_monitor.sh</span>
        </div>
      </div>

      {/* Terminal content */}
      <div className="p-3 font-mono text-[11px] space-y-1 min-h-[100px] overflow-x-auto whitespace-nowrap">
        {lines.slice(0, currentLine).map((line, idx) => (
          <div key={idx} className={getLineColor(line.type)}>
            {line.text}
          </div>
        ))}
        {currentLine < lines.length && (
          <div className={getLineColor(lines[currentLine].type)}>
            {displayText}
            {isTyping && <span className="animate-pulse">▊</span>}
          </div>
        )}
      </div>
    </motion.div>
  );
}
