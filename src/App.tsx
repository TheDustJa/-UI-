import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Search, 
  Bell, 
  User, 
  Plus, 
  Star, 
  Heart, 
  Battery, 
  BatteryLow,
  Sparkles
} from 'lucide-react';
import { GiftBoxComposer } from './components/GiftBoxComposer';

const YUME_SPRING = { type: "spring", stiffness: 400, damping: 30 };

export default function App() {
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [isLowBattery, setIsLowBattery] = useState(false);

  // Simulate battery check
  useEffect(() => {
    const checkBattery = async () => {
      try {
        // @ts-ignore
        const battery = await navigator.getBattery();
        setBatteryLevel(Math.round(battery.level * 100));
        setIsLowBattery(battery.level < 0.2);
        
        battery.addEventListener('levelchange', () => {
          setBatteryLevel(Math.round(battery.level * 100));
          setIsLowBattery(battery.level < 0.2);
        });
      } catch (e) {
        // Fallback if battery API not supported
        console.log('Battery API not supported');
      }
    };
    checkBattery();
  }, []);

  const navItems = [
    { icon: Home, label: 'Home' },
    { icon: Search, label: 'Explore' },
    { icon: Bell, label: 'Alerts' },
    { icon: User, label: 'Profile' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${isLowBattery ? 'bg-[#fff0f3]' : 'bg-[var(--color-yume-bg)]'}`}>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-10 top-1/2 -translate-y-1/2 flex-col gap-6 z-40">
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-white/80 backdrop-blur-xl p-4 rounded-[2rem] shadow-yume border border-yume-pink/20 flex flex-col gap-4"
        >
          {navItems.map((item, idx) => (
            <motion.button
              key={idx}
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 rounded-2xl hover:bg-yume-pink/10 transition-colors group relative"
            >
              <item.icon className="w-6 h-6 text-slate-400 group-hover:text-yume-pink transition-colors" strokeWidth={1.5} />
              {/* Little Star Easter Egg */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                className="absolute -top-1 -right-1"
              >
                <Star className="w-3 h-3 text-yume-pink fill-yume-pink" />
              </motion.div>
            </motion.button>
          ))}
        </motion.div>
      </aside>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 pt-10 pb-32 lg:pb-10">
        {/* Header Section */}
        <header className="mb-12 flex items-center justify-between">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col"
          >
            <h1 className="text-4xl lg:text-7xl font-bold text-yume-pink tracking-tighter flex items-center gap-2">
              YUME <Sparkles className="w-8 h-8 lg:w-12 lg:h-12" />
            </h1>
            <p className="text-sm lg:text-lg text-slate-400 font-medium tracking-widest uppercase mt-2">
              Petite & Expressive
            </p>
          </motion.div>

          {/* Battery Status Easter Egg */}
          <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-full border border-yume-pink/10">
            {isLowBattery ? <BatteryLow className="w-4 h-4 text-orange-400" /> : <Battery className="w-4 h-4 text-emerald-400" />}
            <span className={`text-xs font-bold ${isLowBattery ? 'text-orange-400' : 'text-slate-400'}`}>
              {batteryLevel}% {isLowBattery && 'Eco Mode'}
            </span>
          </div>
        </header>

        {/* Feed Simulation */}
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white/50 backdrop-blur-sm p-6 lg:p-10 rounded-3xl lg:rounded-[2.5rem] border-[1.5px] border-yume-pink/10 hover:border-yume-pink/30 transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yume-pink to-yume-blue p-0.5">
                  <div className="w-full h-full rounded-[0.85rem] bg-white flex items-center justify-center overflow-hidden">
                    <img src={`https://picsum.photos/seed/yume${i}/100/100`} alt="avatar" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-slate-700">Yume Chan {i}</h3>
                  <p className="text-xs text-slate-400">2 hours ago</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed lg:text-lg">
                Today I found a very cute cafe! The strawberry cake was so delicious... 🍓✨
              </p>
              <div className="mt-6 flex items-center gap-6">
                <button className="flex items-center gap-2 text-slate-400 hover:text-yume-pink transition-colors">
                  <Heart className="w-5 h-5" />
                  <span className="text-xs font-bold">24</span>
                </button>
                <button className="flex items-center gap-2 text-slate-400 hover:text-yume-blue transition-colors">
                  <Star className="w-5 h-5" />
                  <span className="text-xs font-bold">12</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Dock */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-20 px-6 pb-6 z-40">
        <div className="bg-white/80 backdrop-blur-xl h-full rounded-3xl shadow-yume border border-yume-pink/20 flex items-center justify-around relative">
          {navItems.slice(0, 2).map((item, idx) => (
            <button key={idx} className="p-3 text-slate-400 active:scale-95 transition-all">
              <item.icon className="w-6 h-6" strokeWidth={1.5} />
            </button>
          ))}
          
          {/* Floating Action Button */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsComposerOpen(true)}
              className="w-16 h-16 bg-yume-pink rounded-2xl shadow-lg shadow-yume flex items-center justify-center text-white"
            >
              <Plus className="w-8 h-8" strokeWidth={2.5} />
            </motion.button>
          </div>

          {navItems.slice(2, 4).map((item, idx) => (
            <button key={idx} className="p-3 text-slate-400 active:scale-95 transition-all">
              <item.icon className="w-6 h-6" strokeWidth={1.5} />
            </button>
          ))}
        </div>
      </nav>

      {/* Desktop Floating Action Button */}
      <button
        onClick={() => setIsComposerOpen(true)}
        className="hidden lg:flex fixed bottom-10 right-10 w-20 h-20 bg-yume-pink rounded-[2rem] shadow-yume items-center justify-center text-white hover:scale-110 active:scale-95 transition-all z-40"
      >
        <Plus className="w-10 h-10" strokeWidth={3} />
      </button>

      {/* Composer Component */}
      <GiftBoxComposer 
        isOpen={isComposerOpen} 
        onClose={() => setIsComposerOpen(false)} 
      />

      {/* Global Background Particles (Desktop Only) */}
      {!isLowBattery && (
        <div className="hidden lg:block fixed inset-0 pointer-events-none overflow-hidden -z-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight,
                opacity: 0.1,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{ 
                y: [null, Math.random() * -100, Math.random() * 100],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ 
                duration: Math.random() * 10 + 10, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute"
            >
              {i % 2 === 0 ? (
                <Star className="w-4 h-4 text-yume-pink/20 fill-yume-pink/10" />
              ) : (
                <Heart className="w-4 h-4 text-yume-blue/20 fill-yume-blue/10" />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
