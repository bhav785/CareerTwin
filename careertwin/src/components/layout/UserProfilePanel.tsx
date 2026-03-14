import { motion } from 'motion/react';
import { X, LogOut, Settings, Award, CheckCircle2, CircleDashed } from 'lucide-react';
import { Link } from 'react-router-dom';

export function UserProfilePanel({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="fixed top-20 right-6 md:right-12 w-80 bg-zinc-900/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden"
    >
      <div className="p-5 border-b border-white/10 flex justify-between items-start">
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 rounded-full bg-[#0055FF] flex items-center justify-center text-xl font-bold">
            JD
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg leading-tight">John Doe</h3>
            <p className="text-sm text-white/50">john.doe@example.com</p>
          </div>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="p-5 space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-white/70">Readiness Level</span>
            <span className="text-xs font-bold px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
              Practicing
            </span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '65%' }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-full bg-[#0055FF] rounded-full"
            />
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider">Progress Metrics</h4>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-white/80">
              <CheckCircle2 size={16} className="text-green-400" />
              <span>OA Practice</span>
            </div>
            <span className="font-mono text-white/60">12/50</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-white/80">
              <CheckCircle2 size={16} className="text-green-400" />
              <span>Resume Completeness</span>
            </div>
            <span className="font-mono text-white/60">85%</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-white/80">
              <CircleDashed size={16} className="text-yellow-400" />
              <span>Interview Readiness</span>
            </div>
            <span className="font-mono text-white/60">40%</span>
          </div>
        </div>
      </div>

      <div className="p-3 bg-black/40 border-t border-white/10 flex flex-col gap-1">
        <Link to="/settings" onClick={onClose} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-white/80 transition-colors">
          <Settings size={16} />
          Account Settings
        </Link>
        <button onClick={onClose} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-500/10 text-sm text-red-400 transition-colors w-full text-left">
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </motion.div>
  );
}
