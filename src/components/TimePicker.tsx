/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, ChevronDown, Check, Plus, Minus, Keyboard } from 'lucide-react';

interface ElegantTimePickerProps {
  id?: string;
  value: string; // "HH:MM" (24h format)
  onChange: (value: string) => void;
  label?: string;
}

export default function ElegantTimePicker({
  id,
  value,
  onChange,
  label
}: ElegantTimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isManualMode, setIsManualMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parse 24h string "HH:MM" to internal state
  const parseTime = (timeStr: string) => {
    const parts = (timeStr || "08:00").split(':');
    let h24 = parseInt(parts[0], 10);
    h24 = isNaN(h24) ? 8 : h24;
    let m = parseInt(parts[1], 10);
    m = isNaN(m) ? 0 : m;

    let period: 'AM' | 'PM' = h24 >= 12 ? 'PM' : 'AM';
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;

    return { h12, m, period };
  };

  const { h12, m, period } = parseTime(value);

  // Keep manual input text synchronized
  const getManualString = () => {
    const mStr = m.toString().padStart(2, '0');
    return `${h12}:${mStr} ${period}`;
  };
  const [manualInput, setManualInput] = useState(getManualString());

  useEffect(() => {
    if (!isOpen) {
      setManualInput(getManualString());
    }
  }, [value, isOpen]);

  // Apply changes back to parent
  const updateTime = (newH12: number, newM: number, newPeriod: 'AM' | 'PM') => {
    let sanitizedH12 = newH12;
    if (sanitizedH12 > 12) sanitizedH12 = 12;
    if (sanitizedH12 < 1) sanitizedH12 = 1;

    let sanitizedM = newM;
    if (sanitizedM > 59) sanitizedM = 0;
    if (sanitizedM < 0) sanitizedM = 59;

    let h24 = sanitizedH12 % 12;
    if (newPeriod === 'PM') {
      h24 += 12;
    }
    const finalH = h24.toString().padStart(2, '0');
    const finalM = sanitizedM.toString().padStart(2, '0');
    onChange(`${finalH}:${finalM}`);
  };

  // Close popover when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsManualMode(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const displayFormattedTime = () => {
    const minStr = m.toString().padStart(2, '0');
    return `${h12}:${minStr} ${period}`;
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const cleaned = manualInput.trim().toUpperCase();
      const match = cleaned.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);
      if (match) {
        let parsedH = parseInt(match[1], 10);
        const parsedM = parseInt(match[2], 10);
        let parsedPeriod: 'AM' | 'PM' = (match[3] as 'AM' | 'PM') || 'AM';

        if (parsedH > 12 && !match[3]) {
          parsedPeriod = parsedH >= 12 ? 'PM' : 'AM';
          parsedH = parsedH % 12;
          if (parsedH === 0) parsedH = 12;
        }

        if (parsedH >= 1 && parsedH <= 12 && parsedM >= 0 && parsedM <= 59) {
          updateTime(parsedH, parsedM, parsedPeriod);
          setIsManualMode(false);
        }
      }
    } catch (err) {
      // no-op
    }
  };

  return (
    <div className="relative font-sans text-[#2d2a26]" ref={containerRef} id={id}>
      {label && (
        <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">
          {label}
        </span>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-stone-50 border border-clay rounded-2xl px-3.5 py-2.5 text-xs flex justify-between items-center transition-all cursor-pointer outline-none hover:bg-[#efebe3] ${
          isOpen ? 'ring-2 ring-sage border-sage shadow-md bg-white' : 'shadow-xs'
        }`}
      >
        <span className="flex items-center gap-2 text-stone-750 font-mono font-bold tracking-wide">
          <Clock className="w-3.5 h-3.5 text-sage" />
          {displayFormattedTime()}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-sage' : ''}`} />
      </button>

      {/* Elegant Standard Alarm Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute z-50 mt-2 left-1/2 -translate-x-1/2 w-[275px] bg-white border border-clay rounded-3xl p-4 shadow-xl select-none"
          >
            {/* Popover Header */}
            <div className="flex justify-between items-center pb-2.5 border-b border-[#efebe3] mb-4">
              <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400 leading-none">Assemble Time</span>
              <button
                type="button"
                onClick={() => setIsManualMode(!isManualMode)}
                className="p-1 text-stone-400 hover:text-sage hover:bg-stone-50 rounded-lg transition"
                title={isManualMode ? "Switch to dial picker" : "Switch to manual mode"}
              >
                <Keyboard className="w-3.5 h-3.5" />
              </button>
            </div>

            {isManualMode ? (
              /* Manual Text Entry Form */
              <form onSubmit={handleManualSubmit} className="space-y-3 p-1">
                <div className="space-y-1">
                  <label className="block text-[9px] font-bold text-stone-400 uppercase tracking-wide">
                    Type Time (e.g. 8:30 AM)
                  </label>
                  <input
                    type="text"
                    value={manualInput}
                    onChange={(e) => setManualInput(e.target.value)}
                    placeholder="HH:MM AM/PM"
                    className="w-full bg-stone-50 border border-clay rounded-xl px-3 py-2 text-sm text-stone-750 font-mono focus:ring-1 focus:ring-sage outline-none text-center"
                    autoFocus
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-sage hover:bg-sage-dark text-white font-extrabold text-[10px] uppercase tracking-wider py-2 rounded-xl transition shadow-xs cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsManualMode(false)}
                    className="px-3 bg-stone-100 hover:bg-stone-200 text-stone-600 font-extrabold text-[10px] uppercase tracking-wider py-2 rounded-xl transition cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              /* Classic digital alarm clock setup */
              <div className="space-y-4">
                {/* Visual Digital Display with stepper actions */}
                <div className="bg-stone-50 border border-clay rounded-2xl p-3 flex items-center justify-around">
                  {/* Hours Block */}
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => updateTime(h12 === 12 ? 1 : h12 + 1, m, period)}
                      className="p-1 hover:bg-stone-100 rounded-lg transition-transform active:scale-95 text-stone-500"
                    >
                      <Plus className="w-4 h-4 cursor-pointer" />
                    </button>
                    <span className="text-2xl font-mono font-black text-stone-850 px-2 my-0.5 select-none w-12 text-center leading-none">
                      {h12.toString().padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateTime(h12 === 1 ? 12 : h12 - 1, m, period)}
                      className="p-1 hover:bg-stone-100 rounded-lg transition-transform active:scale-95 text-stone-500"
                    >
                      <Minus className="w-4 h-4 cursor-pointer" />
                    </button>
                  </div>

                  {/* Divider Colon */}
                  <span className="text-xl font-bold text-stone-400 font-mono h-full self-center pb-5">:</span>

                  {/* Minutes Block */}
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => updateTime(h12, m === 59 ? 0 : m + 1, period)}
                      className="p-1 hover:bg-stone-100 rounded-lg transition-transform active:scale-95 text-stone-500"
                    >
                      <Plus className="w-4 h-4 cursor-pointer" />
                    </button>
                    <span className="text-2xl font-mono font-black text-stone-850 px-2 my-0.5 select-none w-12 text-center leading-none">
                      {m.toString().padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateTime(h12, m === 0 ? 59 : m - 1, period)}
                      className="p-1 hover:bg-stone-100 rounded-lg transition-transform active:scale-95 text-stone-500"
                    >
                      <Minus className="w-4 h-4 cursor-pointer" />
                    </button>
                  </div>

                  {/* Meridian AM/PM Selector */}
                  <div className="flex flex-col gap-1.5 ml-2">
                    <button
                      type="button"
                      onClick={() => updateTime(h12, m, 'AM')}
                      className={`px-2.5 py-1 text-[10px] font-black rounded-lg transition border cursor-pointer ${
                        period === 'AM'
                          ? 'bg-sage border-sage text-white font-black shadow-xs'
                          : 'bg-white border-clay text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      AM
                    </button>
                    <button
                      type="button"
                      onClick={() => updateTime(h12, m, 'PM')}
                      className={`px-2.5 py-1 text-[10px] font-black rounded-lg transition border cursor-pointer ${
                        period === 'PM'
                          ? 'bg-sage border-sage text-white font-black shadow-xs'
                          : 'bg-white border-clay text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      PM
                    </button>
                  </div>
                </div>

                {/* Instant alignment capsules */}
                <div>
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-stone-400 mb-1.5 text-center">
                    Quick Minute Align
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[0, 15, 30, 45].map((min) => {
                      const isCurrentlyActive = m === min;
                      return (
                        <button
                          key={min}
                          type="button"
                          onClick={() => updateTime(h12, min, period)}
                          className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer outline-none ${
                            isCurrentlyActive
                              ? 'bg-stone-800 text-white shadow-xs'
                              : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                          }`}
                        >
                          :{min.toString().padStart(2, '0')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Confirm Footer */}
                <div className="pt-2 border-t border-[#efebe3] flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-2 bg-sage hover:bg-sage-dark text-[#faf9f6] text-[10px] font-black uppercase tracking-wider rounded-xl shadow-xs transition cursor-pointer outline-none"
                  >
                    Set Time
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
