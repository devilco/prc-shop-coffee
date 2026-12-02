import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface NotificationProps {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  onClose: (id: string) => void;
}

const icons = {
  success: <CheckCircle className="size-5 text-emerald-400" />,
  error: <XCircle className="size-5 text-rose-400" />,
  info: <Info className="size-5 text-sky-400" />,
  warning: <AlertTriangle className="size-5 text-amber-400" />,
};

const colors = {
  success: 'bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/10',
  error: 'bg-rose-500/10 border-rose-500/20 shadow-rose-500/10',
  info: 'bg-sky-500/10 border-sky-500/20 shadow-sky-500/10',
  warning: 'bg-amber-500/10 border-amber-500/20 shadow-amber-500/10',
};

export const Notification: React.FC<NotificationProps> = ({ id, type, title, message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 5000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className={cn(
        "relative overflow-hidden",
        "w-full max-w-sm p-4 rounded-2xl",
        "backdrop-blur-xl border",
        "shadow-2xl",
        colors[type]
      )}
    >
      {/* Liquid Glass Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-white/5 blur-3xl rounded-full animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-white/5 blur-3xl rounded-full animate-pulse delay-1000" />
      </div>

      <div className="relative flex items-start gap-4">
        <div className="flex-shrink-0 mt-1">
          {icons[type]}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-white tracking-tight">{title}</h3>
          <p className="text-xs text-stone-400 mt-1 leading-relaxed">{message}</p>
        </div>
        <button
          onClick={() => onClose(id)}
          className="flex-shrink-0 text-stone-500 hover:text-white transition-colors p-2 -mr-1 -mt-1 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/5"
          aria-label="Dismiss notification"
        >
          <X className="size-4" />
        </button>
      </div>
      
      {/* Progress Bar */}
      <motion.div 
        initial={{ width: "100%" }}
        animate={{ width: "0%" }}
        transition={{ duration: 5, ease: "linear" }}
        className={cn(
          "absolute bottom-0 left-0 h-0.5",
          type === 'success' && "bg-emerald-500",
          type === 'error' && "bg-rose-500",
          type === 'info' && "bg-sky-500",
          type === 'warning' && "bg-amber-500"
        )}
      />
    </motion.div>
  );
};

export const NotificationContainer: React.FC<{ 
  notifications: NotificationProps[], 
  onClose: (id: string) => void 
}> = ({ notifications, onClose }) => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-[200] flex flex-col gap-3 pointer-events-none w-[calc(100vw-2rem)] sm:w-auto max-w-sm">
      <AnimatePresence mode="popLayout">
        {notifications.map((n) => (
          <div key={n.id} className="pointer-events-auto">
            <Notification {...n} onClose={onClose} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};
