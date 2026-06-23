import { motion } from 'motion/react';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  return (
    <motion.div
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-on-surface-variant"
    >
      <Globe className="w-3.5 h-3.5" />
      <span>EN</span>
    </motion.div>
  );
}
