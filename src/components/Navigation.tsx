/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Calendar, 
  BookOpen, 
  Dumbbell, 
  Sparkles, 
  Share2, 
  Droplet 
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  streakCount: number;
}

export default function Navigation({ activeTab, setActiveTab, streakCount }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Morning & Daily Info', icon: Calendar },
    { id: 'cookbook', label: 'Cookbook Matrix', icon: BookOpen },
    { id: 'workout', label: 'Workout Plan', icon: Dumbbell },
    { id: 'hygiene', label: 'Daily Hygiene', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/50 backdrop-blur-md border-b border-clay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-10 h-10 bg-sage rounded-full flex items-center justify-center text-white font-serif italic text-xl shadow-sm">
            P
          </div>
          <div>
            <h1 className="font-serif font-bold text-lg tracking-tight text-sage-dark leading-none">PlantPower</h1>
            <span className="text-[9px] font-sans uppercase tracking-widest text-[#2d2a26]/60 font-semibold">ESTABLISHED 2026</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-2 text-sm font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav_tab_${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center space-x-2 ${
                  isActive 
                    ? 'text-sage-dark bg-sand' 
                    : 'text-stone-500 hover:text-stone-850 hover:bg-stone-100/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sage' : 'text-stone-400'}`} />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="desktop-active-indicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-sage rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Streaks Counter */}
        <div className="flex items-center space-x-2 bg-sand border border-clay px-3.5 py-1.5 rounded-full shadow-sm">
          <span className="text-amber-700 text-xs shrink-0">🌿</span>
          <span className="text-stone-700 font-mono text-xs font-bold leading-none">
            {streakCount} Day Streak
          </span>
        </div>
      </div>

      {/* Mobile Sticky Tab bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#faf9f6]/95 backdrop-blur-md border-t border-clay pb-safe shadow-md">
        <div className="grid grid-cols-4 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile_nav_${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center justify-center space-y-1"
              >
                <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-sand text-sage' : 'text-stone-400'}`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <span className={`text-[9px] font-semibold uppercase tracking-wider ${isActive ? 'text-sage-dark font-bold' : 'text-stone-450'}`}>
                  {item.label.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
