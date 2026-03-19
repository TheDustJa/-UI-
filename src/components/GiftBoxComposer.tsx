import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image, Smile, Paperclip, Send, Star, Heart } from 'lucide-react';

interface GiftBoxComposerProps {
  isOpen: boolean;
  onClose: () => void;
}

const YUME_SPRING = { type: "spring", stiffness: 400, damping: 30 };

export const GiftBoxComposer: React.FC<GiftBoxComposerProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isTitleFocused, setIsTitleFocused] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Ripple effect on send
  const [ripples, setRipples] = useState<{ id: number }[]>([]);

  const handleSend = () => {
    setIsSending(true);
    setRipples([{ id: Date.now() }]);
    setTimeout(() => {
      setIsSending(false);
      setRipples([]);
      onClose();
      setTitle('');
      setContent('');
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-yume-pink/20 backdrop-blur-md z-50"
          />

          {/* Composer Container */}
          <div className="fixed inset-0 flex items-end lg:items-center justify-center z-50 pointer-events-none">
            <motion.div
              initial={
                window.innerWidth < 1024 
                  ? { y: "100%" } 
                  : { scale: 0.8, opacity: 0, rotateX: -20 }
              }
              animate={
                window.innerWidth < 1024 
                  ? { y: "15%" } 
                  : { scale: 1, opacity: 1, rotateX: 0 }
              }
              exit={
                window.innerWidth < 1024 
                  ? { y: "100%" } 
                  : { scale: 0.8, opacity: 0, rotateX: 20 }
              }
              transition={YUME_SPRING}
              className={`
                pointer-events-auto
                bg-white w-full lg:max-w-2xl 
                lg:rounded-[2.5rem] rounded-t-3xl
                shadow-yume border-yume-pink/20 border-t lg:border
                flex flex-col overflow-hidden
                ${window.innerWidth < 1024 ? 'h-[85vh]' : 'max-h-[80vh]'}
              `}
            >
              {/* Header */}
              <div className="p-4 lg:p-6 border-b border-yume-pink/10 flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-yume-pink/20 flex items-center justify-center">
                    <Star className="w-4 h-4 text-yume-pink fill-yume-pink" />
                  </div>
                  <h2 className="text-lg lg:text-2xl font-bold text-yume-pink tracking-tight">
                    New Memory
                  </h2>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-yume-pink/10 rounded-full transition-colors active:scale-95"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-4 lg:p-10 space-y-6">
                {/* Title Input with Cat Ears */}
                <div className="cat-ear-container">
                  <div className={`cat-ear-focus ${isTitleFocused ? 'cat-ear-active' : ''}`} />
                  <input
                    type="text"
                    placeholder="Give it a title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onFocus={() => setIsTitleFocused(true)}
                    onBlur={() => setIsTitleFocused(false)}
                    className={`
                      w-full text-xl lg:text-4xl font-bold bg-transparent border-b-2 
                      transition-all duration-500 outline-none py-2
                      ${isTitleFocused ? 'border-yume-blue text-yume-blue' : 'border-yume-pink/20 text-slate-700'}
                    `}
                  />
                </div>

                {/* Main Textarea */}
                <textarea
                  placeholder="What's on your mind? ✨"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full h-40 lg:h-60 bg-transparent text-base lg:text-lg resize-none outline-none text-slate-600 placeholder:text-slate-300"
                />

                {/* Staggered Decoration (Desktop only) */}
                <div className="hidden lg:flex gap-4">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="w-20 h-20 rounded-2xl bg-yume-pink/5 border border-dashed border-yume-pink/20 flex items-center justify-center"
                    >
                      <Heart className="w-6 h-6 text-yume-pink/20" />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Toolbar & Footer */}
              <div className="p-4 lg:p-6 bg-slate-50/50 border-t border-yume-pink/10 flex items-center justify-between">
                <div className="flex items-center gap-1 lg:gap-4 overflow-x-auto no-scrollbar">
                  {[
                    { icon: Image, label: 'Photo' },
                    { icon: Smile, label: 'Emoji' },
                    { icon: Paperclip, label: 'Attach' },
                  ].map((item, idx) => (
                    <button 
                      key={idx}
                      className="flex items-center gap-2 p-2 lg:px-4 lg:py-2 hover:bg-white rounded-xl transition-all active:scale-95 text-slate-500 hover:text-yume-pink"
                    >
                      <item.icon className="w-5 h-5" strokeWidth={1.5} />
                      <span className="hidden lg:inline text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSend}
                  disabled={isSending || !content.trim()}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all active:scale-95
                    ${content.trim() 
                      ? 'bg-yume-pink text-white shadow-lg shadow-yume' 
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'}
                  `}
                >
                  {isSending ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    >
                      <Star className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <>
                      <span className="text-sm lg:text-base">Post</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Ripple Effect */}
          {ripples.map(ripple => (
            <motion.div
              key={ripple.id}
              initial={{ opacity: 0.5, scale: 0.8, border: "2px solid #ff85a1" }}
              animate={{ opacity: 0, scale: 1.2, border: "0px solid #ff85a1" }}
              className="fixed inset-0 pointer-events-none z-[100] rounded-full"
              transition={{ duration: 0.6 }}
            />
          ))}
        </>
      )}
    </AnimatePresence>
  );
};
