/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  Sparkles, 
  RotateCcw, 
  ChevronRight, 
  Play, 
  Timer, 
  CheckCircle, 
  Plus, 
  Trash2, 
  ShieldAlert, 
  Flame, 
  Heart,
  Undo,
  Share2,
  Copy,
  Check,
  X,
  GripVertical,
  SlidersHorizontal
} from 'lucide-react';
import { WorkoutDay, WorkoutPlan, Exercise, UserProfile } from '../types';
import { EXERCISES } from '../data/exercises';
import { generateWorkoutPlan, validateWorkoutPlan, getFilteredExercises } from '../utils/workoutGenerator';
import { serializePayload, deserializePayload } from '../utils/sharing';

const SPREAD_PRESETS = [
  {
    id: 'ppl',
    name: 'Push / Pull / Legs (PPL)',
    description: 'Structure built on movement vectors. Maximum growth path.',
    restDays: ['Thursday', 'Sunday'],
    muscles: {
      Monday: ['chest', 'shoulders', 'arms'],
      Tuesday: ['back', 'arms', 'core'],
      Wednesday: ['legs', 'core'],
      Thursday: [],
      Friday: ['chest', 'shoulders', 'arms'],
      Saturday: ['back', 'cardio'],
      Sunday: []
    }
  },
  {
    id: 'upper_lower',
    name: 'Upper / Lower Split',
    description: '4-day power & hypertrophy cycle. Balanced muscular preservation.',
    restDays: ['Wednesday', 'Saturday', 'Sunday'],
    muscles: {
      Monday: ['chest', 'back', 'shoulders'],
      Tuesday: ['legs', 'core'],
      Wednesday: [],
      Thursday: ['chest', 'back', 'arms'],
      Friday: ['legs', 'cardio', 'core'],
      Saturday: [],
      Sunday: []
    }
  },
  {
    id: 'full_body',
    name: 'Full Body Conditioning',
    description: '3-day high frequency cycle. Excellent metabolic fitness.',
    restDays: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'],
    muscles: {
      Monday: ['chest', 'back', 'legs', 'core'],
      Tuesday: [],
      Wednesday: ['shoulders', 'arms', 'cardio', 'core'],
      Thursday: [],
      Friday: ['chest', 'back', 'legs', 'cardio'],
      Saturday: [],
      Sunday: []
    }
  },
  {
    id: 'cardio_core',
    name: 'Cardio & Core Endurance',
    description: '5-day high-octane cardiovascular & deep core program.',
    restDays: ['Wednesday', 'Sunday'],
    muscles: {
      Monday: ['cardio', 'core'],
      Tuesday: ['legs', 'chest', 'core'],
      Wednesday: [],
      Thursday: ['cardio', 'core'],
      Friday: ['back', 'arms', 'shoulders'],
      Saturday: ['cardio', 'legs'],
      Sunday: []
    }
  }
];

interface WorkoutProps {
  workoutPlan: WorkoutPlan | null;
  setWorkoutPlan: (p: WorkoutPlan) => void;
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
  directWorkoutDay?: WorkoutDay | null;
  setDirectWorkoutDay?: (d: WorkoutDay | null) => void;
}

export default function Workout({ 
  workoutPlan, 
  setWorkoutPlan, 
  profile, 
  setProfile,
  directWorkoutDay,
  setDirectWorkoutDay
}: WorkoutProps) {
  // Config state
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [editingPlan, setEditingPlan] = useState(false);

  // Active workout tracker states
  const [activeWorkoutDay, setActiveWorkoutDay] = useState<WorkoutDay | null>(null);
  const [activeExerciseIdx, setActiveExerciseIdx] = useState(0);
  const [activeSetIdx, setActiveSetIdx] = useState(0);
  const [completedSetsMatrix, setCompletedSetsMatrix] = useState<boolean[][]>([]); // matrix of [exIdx][setIdx]
  
  // Immersive Rest Timer states
  const [restTimerSecs, setRestTimerSecs] = useState<number | null>(null);
  const [initialRestDuration, setInitialRestDuration] = useState(45); // default 45 seconds

  // Custom Edit exercise states
  const [showAddExDropdown, setShowAddExDropdown] = useState(false);
  const [selectedExIdToAdd, setSelectedExIdToAdd] = useState(EXERCISES[0].id);

  // Sharing & import states
  const [copiedPlan, setCopiedPlan] = useState(false);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');

  // Selected configuration day (for merged rest & muscles custom settings)
  const [configActiveDay, setConfigActiveDay] = useState<string>('Monday');

  // Custom daily target muscles state
  const [customDailyMuscles, setCustomDailyMuscles] = useState<Record<string, string[]>>({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: []
  });

  // Rest days configuration state
  const [selectedRestDays, setSelectedRestDays] = useState<string[]>(
    workoutPlan?.restDays || ['Wednesday', 'Sunday']
  );

  // Detailed Exercise overlay state
  const [selectedDetailedEx, setSelectedDetailedEx] = useState<Exercise | null>(null);

  // Active Preset Routine state
  const [activePresetId, setActivePresetId] = useState<string>('ppl');

  // Drag and drop states for exercises inside currently active day:
  const [draggedExIdx, setDraggedExIdx] = useState<number | null>(null);
  const [dragOverExIdx, setDragOverExIdx] = useState<number | null>(null);
  const [libraryFilter, setLibraryFilter] = useState<string>('all');

  // Sync state when workoutPlan changes
  useEffect(() => {
    if (workoutPlan) {
      if (workoutPlan.restDays) {
        setSelectedRestDays(workoutPlan.restDays);
      }
      
      if (workoutPlan.days) {
        const parsed: Record<string, string[]> = {
          Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [], Saturday: [], Sunday: []
        };
        workoutPlan.days.forEach(day => {
          if (day.focus === 'Rest & Recover' || day.focus === 'Rest' || !day.exercises || day.exercises.length === 0) {
            parsed[day.dayOfWeek] = [];
          } else {
            const muscles: string[] = [];
            day.exercises.forEach(item => {
              const actual = EXERCISES.find(e => e.id === item.exerciseId);
              if (actual && actual.primaryMuscle) {
                const mName = actual.primaryMuscle.toLowerCase();
                if (!muscles.includes(mName)) {
                  muscles.push(mName);
                }
              }
            });
            parsed[day.dayOfWeek] = muscles;
          }
        });
        setCustomDailyMuscles(parsed);

        // Try to match with any of the presets
        let matchedPresetId = 'custom';
        for (const p of SPREAD_PRESETS) {
          // Check rest days matches
          const restDaysMatch = p.restDays.length === (workoutPlan.restDays || []).length &&
            p.restDays.every(d => (workoutPlan.restDays || []).includes(d));
          
          if (restDaysMatch) {
            // Check muscles match roughly
            let musclesMatch = true;
            for (const dayOfWeek of Object.keys(p.muscles)) {
              const pMus = p.muscles[dayOfWeek as keyof typeof p.muscles];
              const curMus = parsed[dayOfWeek] || [];
              if (pMus.length !== curMus.length || !pMus.every(m => curMus.includes(m))) {
                musclesMatch = false;
                break;
              }
            }
            if (musclesMatch) {
              matchedPresetId = p.id;
              break;
            }
          }
        }
        setActivePresetId(matchedPresetId);
      }
    }
  }, [workoutPlan]);

  // Handle Preset selections
  const handleSelectPreset = (preset: typeof SPREAD_PRESETS[0]) => {
    setActivePresetId(preset.id);
    setSelectedRestDays(preset.restDays);
    setCustomDailyMuscles(preset.muscles);
    
    const fresh = generateWorkoutPlan(profile.fitnessLevel, profile.equipmentAvailable, preset.restDays, preset.muscles);
    setWorkoutPlan(fresh);
    if (fresh.days && fresh.days[activeDayIdx]) {
      resetActiveSetStates(fresh.days[activeDayIdx]);
    }
  };

  const handleManualTweak = (newRestDays: string[], newMuscles: Record<string, string[]>) => {
    setActivePresetId('custom');
    setSelectedRestDays(newRestDays);
    setCustomDailyMuscles(newMuscles);
    
    const fresh = generateWorkoutPlan(profile.fitnessLevel, profile.equipmentAvailable, newRestDays, newMuscles);
    setWorkoutPlan(fresh);
    if (fresh.days && fresh.days[activeDayIdx]) {
      resetActiveSetStates(fresh.days[activeDayIdx]);
    }
  };

  const handleGearOrLevelChange = (newLevel?: 'beginner' | 'intermediate' | 'advanced', newEquip?: 'bodyweight' | 'dumbbells' | 'full_gym') => {
    const level = newLevel || profile.fitnessLevel;
    const equip = newEquip || profile.equipmentAvailable;
    
    setProfile({
      ...profile,
      fitnessLevel: level,
      equipmentAvailable: equip
    });

    const fresh = generateWorkoutPlan(level, equip, selectedRestDays, customDailyMuscles);
    setWorkoutPlan(fresh);
    if (fresh.days && fresh.days[activeDayIdx]) {
      resetActiveSetStates(fresh.days[activeDayIdx]);
    }
  };

  // Auto generate plan if null
  const handleGenerateDefaultPlan = () => {
    const fresh = generateWorkoutPlan(profile.fitnessLevel, profile.equipmentAvailable, selectedRestDays, customDailyMuscles);
    setWorkoutPlan(fresh);
    // Push defaults completed sets tracking
    resetActiveSetStates(fresh.days[0]);
  };

  const resetActiveSetStates = (day: WorkoutDay) => {
    const matrix = day.exercises.map((ex) => Array(ex.sets).fill(false));
    setCompletedSetsMatrix(matrix);
    setActiveExerciseIdx(0);
    setActiveSetIdx(0);
  };

  // Switch to the direct-boot session received from Dashboard
  useEffect(() => {
    if (directWorkoutDay) {
      setActiveWorkoutDay(directWorkoutDay);
      resetActiveSetStates(directWorkoutDay);
      if (setDirectWorkoutDay) {
        setDirectWorkoutDay(null);
      }
    }
  }, [directWorkoutDay, setDirectWorkoutDay]);

  // Rest Timer ticking mechanism
  useEffect(() => {
    if (restTimerSecs === null) return;
    if (restTimerSecs <= 0) {
      setRestTimerSecs(null);
      // Play high-pitch simulation beep or trigger feedback alert
      return;
    }

    const interval = setInterval(() => {
      setRestTimerSecs((prev) => (prev !== null && prev > 0 ? prev - 1 : null));
    }, 1000);

    return () => clearInterval(interval);
  }, [restTimerSecs]);

  // Start rest timer
  const triggerRestSecs = () => {
    setRestTimerSecs(initialRestDuration);
  };

  // Complete a active set
  const handleToggleSetComplete = (exIdx: number, setIdx: number) => {
    const nextMatrix = [...completedSetsMatrix];
    if (!nextMatrix[exIdx]) return;
    const currentState = !nextMatrix[exIdx][setIdx];
    nextMatrix[exIdx][setIdx] = currentState;
    setCompletedSetsMatrix(nextMatrix);

    // If ticking as complete -> trigger rest timer!
    if (currentState) {
      triggerRestSecs();
    }
  };

  // Workout validator
  const validation = workoutPlan ? validateWorkoutPlan(workoutPlan) : null;

  // Swap / Edit Plan actions
  const handleDeleteExerciseFromDay = (dayIdx: number, exId: string) => {
    if (!workoutPlan) return;
    const updatedDays = workoutPlan.days.map((day, dIdx) => {
      if (dIdx === dayIdx) {
        return {
          ...day,
          exercises: day.exercises.filter((item) => item.exerciseId !== exId)
        };
      }
      return day;
    });

    setWorkoutPlan({ ...workoutPlan, days: updatedDays });
  };

  const handleAddExerciseToDay = (dayIdx: number) => {
    if (!workoutPlan || !selectedExIdToAdd) return;
    const matchedEx = EXERCISES.find((e) => e.id === selectedExIdToAdd);
    if (!matchedEx) return;

    const updatedDays = workoutPlan.days.map((day, dIdx) => {
      if (dIdx === dayIdx) {
        // Stop duplicates on same day
        if (day.exercises.some((item) => item.exerciseId === selectedExIdToAdd)) return day;
        return {
          ...day,
          exercises: [
            ...day.exercises,
            { exerciseId: selectedExIdToAdd, sets: matchedEx.defaultSets, reps: matchedEx.defaultReps }
          ]
        };
      }
      return day;
    });

    setWorkoutPlan({ ...workoutPlan, days: updatedDays });
    setShowAddExDropdown(false);
  };

  // Adjust sets or reps directly
  const handleAdjustVolume = (dayIdx: number, exerciseId: string, diffSets: number, diffReps: number) => {
    if (!workoutPlan) return;
    const updatedDays = workoutPlan.days.map((day, dIdx) => {
      if (dIdx === dayIdx) {
        return {
          ...day,
          exercises: day.exercises.map((item) => {
            if (item.exerciseId === exerciseId) {
              const nextSets = Math.max(1, Math.min(10, item.sets + diffSets));
              const nextReps = Math.max(1, Math.min(100, item.reps + diffReps));
              return { ...item, sets: nextSets, reps: nextReps };
            }
            return item;
          })
        };
      }
      return day;
    });

    setWorkoutPlan({ ...workoutPlan, days: updatedDays });
  };

  // Drag and drop drop handler
  const handleDropOnDayList = (e: React.DragEvent, targetIdx: number | 'end') => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    if (!data || !workoutPlan) return;

    const curDay = workoutPlan.days[activeDayIdx];
    const curExercises = [...curDay.exercises];

    if (data.startsWith('library:')) {
      const exId = data.split(':')[1];
      // Avoid duplication on same day
      if (curExercises.some((item) => item.exerciseId === exId)) {
        return;
      }
      const matchedEx = EXERCISES.find((ex) => ex.id === exId);
      if (!matchedEx) return;

      const newItem = {
        exerciseId: exId,
        sets: matchedEx.defaultSets || 3,
        reps: matchedEx.defaultReps || 10
      };

      if (targetIdx === 'end') {
        curExercises.push(newItem);
      } else {
        curExercises.splice(targetIdx, 0, newItem);
      }
    } else if (data.startsWith('reorder:')) {
      const sourceIdx = parseInt(data.split(':')[1], 10);
      if (isNaN(sourceIdx) || sourceIdx < 0 || sourceIdx >= curExercises.length) return;
      
      const itemToMove = curExercises[sourceIdx];
      curExercises.splice(sourceIdx, 1);
      
      const destinationIdx = targetIdx === 'end' ? curExercises.length : targetIdx;
      curExercises.splice(destinationIdx, 0, itemToMove);
    }

    const updatedDays = workoutPlan.days.map((day, dIdx) => {
      if (dIdx === activeDayIdx) {
        return {
          ...day,
          exercises: curExercises
        };
      }
      return day;
    });

    setWorkoutPlan({ ...workoutPlan, days: updatedDays });
    setDraggedExIdx(null);
    setDragOverExIdx(null);
  };

  // Add exercise directly by clicking library "+"
  const handleAddFromLibraryClick = (exId: string) => {
    if (!workoutPlan) return;
    const curDay = workoutPlan.days[activeDayIdx];
    const curExercises = [...curDay.exercises];

    if (curExercises.some((item) => item.exerciseId === exId)) {
      return;
    }
    const matchedEx = EXERCISES.find((ex) => ex.id === exId);
    if (!matchedEx) return;

    const newItem = {
      exerciseId: exId,
      sets: matchedEx.defaultSets || 3,
      reps: matchedEx.defaultReps || 10
    };

    const updatedDays = workoutPlan.days.map((day, dIdx) => {
      if (dIdx === activeDayIdx) {
        return {
          ...day,
          exercises: [...curExercises, newItem]
        };
      }
      return day;
    });

    setWorkoutPlan({ ...workoutPlan, days: updatedDays });
  };

  // Toggles the day between rest and active
  const handleToggleDayRestState = (dayOfWeek: string, makeRest: boolean) => {
    const nextRestDays = makeRest
      ? (selectedRestDays.includes(dayOfWeek) ? selectedRestDays : [...selectedRestDays, dayOfWeek])
      : selectedRestDays.filter(d => d !== dayOfWeek);
    
    const nextMuscles = { ...customDailyMuscles };
    if (makeRest) {
      nextMuscles[dayOfWeek] = [];
    } else if ((nextMuscles[dayOfWeek] || []).length === 0) {
      // Pick a logical default muscle group for this weekday
      let defaultM = ['chest'];
      if (dayOfWeek === 'Tuesday') defaultM = ['back'];
      if (dayOfWeek === 'Wednesday') defaultM = ['cardio'];
      if (dayOfWeek === 'Thursday') defaultM = ['legs'];
      if (dayOfWeek === 'Friday') defaultM = ['shoulders'];
      if (dayOfWeek === 'Saturday') defaultM = ['arms', 'core'];
      nextMuscles[dayOfWeek] = defaultM;
    }

    handleManualTweak(nextRestDays, nextMuscles);
  };

  // Toggles a specific targeted muscle in the day split configuration
  const handleToggleDayMuscle = (dayOfWeek: string, muscle: string) => {
    const currentForDay = customDailyMuscles[dayOfWeek] || [];
    let nextForDay: string[];
    if (currentForDay.includes(muscle)) {
      nextForDay = currentForDay.filter(m => m !== muscle);
    } else {
      nextForDay = [...currentForDay, muscle];
    }

    const nextMuscles = {
      ...customDailyMuscles,
      [dayOfWeek]: nextForDay
    };

    let nextRestDays = [...selectedRestDays];
    if (nextForDay.length === 0) {
      if (!nextRestDays.includes(dayOfWeek)) {
        nextRestDays.push(dayOfWeek);
      }
    } else {
      nextRestDays = nextRestDays.filter(d => d !== dayOfWeek);
    }

    handleManualTweak(nextRestDays, nextMuscles);
  };

  // Active workout Room initialization
  const startActiveWorkoutRoom = (day: WorkoutDay) => {
    setActiveWorkoutDay(day);
    resetActiveSetStates(day);
  };

  const exitWorkoutRoom = () => {
    setActiveWorkoutDay(null);
    setRestTimerSecs(null);
  };

  const renderPresetSelectorSettings = () => {
    return (
      <div className="space-y-3.5 pt-4 border-t border-clay/35">
        <div>
          <span className="block text-[10.5px] font-black uppercase tracking-wider text-[#8c7453] mb-1">
            Weekly Split Preset
          </span>
          <p className="text-[10px] text-stone-400 font-medium leading-relaxed">
            Select a routine preset. Custom edits to target muscles or rest days inside daily plans will automatically shift your status to Custom.
          </p>
        </div>

        <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
          {SPREAD_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                id={`preset_select_btn_${preset.id}`}
                onClick={() => handleSelectPreset(preset)}
                className={`w-full text-left p-3 rounded-2xl border transition duration-150 flex flex-col gap-0.5 cursor-pointer outline-none relative overflow-hidden group ${
                  isActive
                    ? 'bg-sage text-white border-transparent shadow-md'
                    : 'bg-[#faf9f6]/90 text-stone-700 border-clay hover:bg-sand/40 hover:border-clay'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[11px] font-black font-sans leading-none">{preset.name}</span>
                  {isActive && (
                    <span className="text-[8.5px] uppercase font-black tracking-widest bg-white/25 px-1.5 py-0.5 rounded text-white leading-none animate-fade-in">
                      ACTIVE
                    </span>
                  )}
                </div>
                <p className={`${isActive ? 'text-stone-100/90' : 'text-stone-400'} text-[9px] leading-relaxed pt-1`}>
                  {preset.description}
                </p>
              </button>
            );
          })}
          
          <div className={`p-3 rounded-2xl border flex flex-col gap-0.5 ${
            activePresetId === 'custom'
              ? 'bg-amber-50 border-amber-250 text-amber-900 shadow-sm'
              : 'bg-stone-50/60 text-stone-400 border-stone-200/40'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold font-sans leading-none">Custom Muscle Settings</span>
              {activePresetId === 'custom' && (
                <span className="text-[8.5px] uppercase font-black tracking-widest bg-[#8c7453]/20 px-1.5 py-0.5 rounded text-amber-900 leading-none">
                  ACTIVE
                </span>
              )}
            </div>
            <p className="text-[9px] leading-relaxed pt-1 opacity-80">
              Assigned muscles and rest/active days configured manually inside each day's layout panels.
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Immersive Active Workout Modal Overlay */}
      <AnimatePresence>
        {activeWorkoutDay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-[28px] max-w-lg w-full max-h-[85vh] shadow-2xl relative border border-clay flex flex-col overflow-hidden text-[#2d2a26]"
            >
              <button
                id="workout_room_close_btn"
                onClick={exitWorkoutRoom}
                className="absolute top-4 right-4 p-2 text-stone-450 hover:text-[#2d2a26] hover:bg-clay/40 bg-[#efebe3] rounded-full border border-clay transition cursor-pointer z-50 shadow-md"
                title="Exit Workout Room"
              >
                <Undo className="w-5 h-5" />
              </button>

              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-sage">
                    Active Workout Room
                  </span>
                  <h3 className="font-serif font-bold text-[#2d2a26] text-xl tracking-tight mt-0.5">
                    {activeWorkoutDay.focus}
                  </h3>
                </div>

                {activeWorkoutDay.exercises.length === 0 ? (
                  <div className="py-8 text-center text-stone-400 text-sm">
                    No exercises assigned to this training flow.
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Active exercise indicator card */}
                    {(() => {
                      const curExItem = activeWorkoutDay.exercises[activeExerciseIdx];
                      const curExDetails = curExItem ? EXERCISES.find((e) => e.id === curExItem.exerciseId) : null;
                      if (!curExDetails) return null;

                      return (
                        <div className="space-y-4">
                          <div className="bg-sand border border-clay p-5 rounded-2xl relative overflow-hidden animate-fade-in">
                            <span className="text-[9px] font-mono tracking-widest font-bold uppercase bg-white border border-clay px-2 py-0.5 rounded text-sage shadow-sm">
                              Exercise {activeExerciseIdx + 1} of {activeWorkoutDay.exercises.length}
                            </span>
                            <h4 className="font-serif font-bold text-[#2d2a26] text-lg mt-2 tracking-tight">
                              {curExDetails.name}
                            </h4>
                            <p className="text-[11px] leading-relaxed text-[#525e52]/90 mt-1">
                              {curExDetails.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-3 text-[10.5px] font-mono font-bold text-[#2d2a26]">
                              <span className="bg-white border border-clay/60 px-2.5 py-1 rounded shadow-xs">
                                Targets: <span className="text-sage uppercase">{curExDetails.primaryMuscle}</span>
                              </span>
                              <span className="bg-white border border-clay/60 px-2.5 py-1 rounded shadow-xs">
                                Type: <span className="text-amber-800 uppercase">{curExDetails.exerciseType || 'Bodyweight'}</span>
                              </span>
                              <span className="bg-white border border-clay/60 px-2.5 py-1 rounded shadow-xs">
                                Gear: <span className="text-stone-700 uppercase">{curExDetails.equipmentRequired || 'None'}</span>
                              </span>
                              <span className="bg-white border border-clay/60 px-2.5 py-1 rounded shadow-xs">
                                Vol: {curExItem.sets}x{curExItem.reps}
                              </span>
                            </div>

                            <button
                              type="button"
                              id="active_workout_view_technique_btn"
                              onClick={() => setSelectedDetailedEx(curExDetails)}
                              className="w-full mt-4 bg-white/75 hover:bg-white border border-clay/80 text-[11px] font-bold py-2 px-4 rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer text-[#8c7453]"
                            >
                              <span>ℹ️ View Technique & Muscle Details</span>
                            </button>
                          </div>

                          {/* Sets ticking lists */}
                          <div className="space-y-2">
                            <h5 className="text-[11px] font-bold uppercase text-stone-400 font-mono tracking-wider">
                              Confirm Sets Completion:
                            </h5>
                            <div className="grid grid-cols-2 gap-2">
                              {Array.from({ length: curExItem.sets }).map((_, setIdx) => {
                                const isDone = completedSetsMatrix[activeExerciseIdx]?.[setIdx];
                                return (
                                  <button
                                    key={setIdx}
                                    id={`active_set_check_btn_${setIdx}`}
                                    onClick={() => handleToggleSetComplete(activeExerciseIdx, setIdx)}
                                    className={`p-3 rounded-xl border flex items-center justify-between text-xs font-mono font-bold transition-all cursor-pointer ${
                                      isDone
                                        ? 'bg-sage border-sage text-white'
                                        : 'bg-white border-clay text-stone-550 hover:border-sage hover:bg-[#faf9f6]'
                                    }`}
                                  >
                                    <span>SET {setIdx + 1}</span>
                                    {isDone ? (
                                      <CheckCircle className="w-4.5 h-4.5 text-white animate-pulse" />
                                    ) : (
                                      <span className="text-[10px] text-stone-400 font-medium">Tick</span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Rest Timer radial/countdown displays */}
                          {restTimerSecs !== null && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="bg-sand border border-clay p-4 rounded-2xl flex items-center justify-between shadow-inner"
                            >
                              <div className="flex items-center space-x-3 text-xs font-bold text-sage-dark">
                                <Timer className="w-6 h-6 text-sage" />
                                <div>
                                  <p className="font-sans uppercase text-[10px] tracking-widest text-[#525e52]/70 leading-none">
                                    Enamel / Muscle Rest Timer
                                  </p>
                                  <p className="mt-1">Flow quiet breathing; digest nutrients</p>
                                </div>
                              </div>
                              <div className="text-2xl font-mono font-extrabold text-stone-750 bg-white border border-clay w-12 h-12 rounded-full flex items-center justify-center shadow-sm">
                                {restTimerSecs}s
                              </div>
                            </motion.div>
                          )}

                          {/* Navigation buttons inside modal */}
                          <div className="flex justify-between items-center pt-4 border-t border-[#efebe3]">
                            <button
                              id="workout_prev_ex_btn"
                              onClick={() => {
                                if (activeExerciseIdx > 0) {
                                  setActiveExerciseIdx(activeExerciseIdx - 1);
                                  setRestTimerSecs(null);
                                }
                              }}
                              disabled={activeExerciseIdx === 0}
                              className="px-4 py-2 text-xs font-bold text-stone-400 disabled:opacity-30 transition cursor-pointer"
                            >
                              ← Back
                            </button>

                            {activeExerciseIdx < activeWorkoutDay.exercises.length - 1 ? (
                              <button
                                id="workout_next_ex_btn"
                                onClick={() => {
                                  setActiveExerciseIdx(activeExerciseIdx + 1);
                                  setRestTimerSecs(null);
                                }}
                                className="bg-[#423f3a] hover:bg-stone-850 text-white text-xs font-bold py-2 px-5 rounded-xl transition flex items-center gap-1 shadow-sm cursor-pointer"
                              >
                                <span>Next Exercise</span>
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                id="workout_finish_day_btn"
                                onClick={() => {
                                  // Log complete, update status, exit room
                                  exitWorkoutRoom();
                                  alert('Fantastic job! You completely smashed original workout plan metrics. Drink water and nourish muscle cells!');
                                }}
                                className="bg-sage hover:bg-sage-dark text-white text-xs font-bold py-2.5 px-6 rounded-xl transition animate-pulse cursor-pointer"
                              >
                                🎉 Complete Training
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIEW PANEL: WORKOUT STRINGS DISPLAY */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-clay pb-2 gap-4">
        <div className="flex items-center space-x-3 text-sage">
          <Dumbbell className="w-6 h-6 animate-spin-slow text-sage" />
          <div>
            <h2 className="font-serif font-bold text-2xl text-[#2d2a26] tracking-tight">Vegan Workout Planner</h2>
            <p className="text-xs text-stone-400 font-medium">Automatic 7-day splits adjusted for available equipment.</p>
          </div>
        </div>

        {workoutPlan && (
          <div className="flex space-x-2 animate-fade-in">
            <button
              id="edit_workout_plan_toggle"
              onClick={() => {
                setEditingPlan(!editingPlan);
                setShowAddExDropdown(false);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                editingPlan
                  ? 'bg-[#423f3a] border-[#423f3a] text-white'
                  : 'bg-white border-clay text-[#423f3a] hover:bg-sand'
              }`}
            >
              {editingPlan ? 'Finished Modifying' : 'Modify Weekly Exercises'}
            </button>
          </div>
        )}
      </div>

      {!workoutPlan ? (
        <div className="bg-[#faf9f6]/95 border text-center border-clay rounded-[28px] p-8 md:p-12 space-y-5 max-w-xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-sand text-sage border border-clay flex items-center justify-center mx-auto shadow-sm leading-none">
            <Sparkles className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-[#2d2a26] text-lg">No Weekly Plan Slated</h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto mt-1 leading-relaxed">
              Generate a scientific, cardiological muscle-preserving 7-day training routine built uniquely around your physical targets: <strong>{profile.fitnessLevel}</strong> level, using <strong>{profile.equipmentAvailable.replace('_', ' ')}</strong>.
            </p>
          </div>

          <div className="bg-[#efebe3]/40 border border-clay/60 rounded-2xl p-4 text-left space-y-3 max-w-sm mx-auto my-2">
            <h4 className="text-[10px] font-black uppercase tracking-wider text-sage mb-1 flex items-center gap-1">
              ⚙️ Workout Target & Gear Configuration
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#8c7453] mb-1">Athletic Level</label>
                <select
                  id="workout_page_fitness_select"
                  value={profile.fitnessLevel}
                  onChange={(e) => handleGearOrLevelChange(e.target.value as any, undefined)}
                  className="w-full bg-white border border-clay rounded-xl px-2.5 py-1.5 text-xs text-[#2d2a26] font-semibold focus:ring-1 focus:ring-sage outline-none cursor-pointer"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#8c7453] mb-1">Equipment</label>
                <select
                  id="workout_page_equipment_select"
                  value={profile.equipmentAvailable}
                  onChange={(e) => handleGearOrLevelChange(undefined, e.target.value as any)}
                  className="w-full bg-white border border-clay rounded-xl px-2.5 py-1.5 text-xs text-[#2d2a26] font-semibold focus:ring-1 focus:ring-sage outline-none cursor-pointer"
                >
                  <option value="bodyweight">Bodyweight Only</option>
                  <option value="dumbbells">Dumbbells Only</option>
                  <option value="full_gym">Full Gym Access</option>
                </select>
              </div>
            </div>

            {/* Presets Split Cycle Selection */}
            {renderPresetSelectorSettings()}
          </div>

          <button
            id="initial_generate_plan_btn"
            onClick={handleGenerateDefaultPlan}
            className="bg-sage hover:bg-sage-dark text-white font-bold py-2.5 px-6 rounded-xl text-xs transition shadow-sm w-full sm:w-auto cursor-pointer"
          >
            Generate My Balanced 7-Day Split
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT 1-COL: Symmetrical warning panel, details, stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Live split configuration edit panel */}
            <div className="bg-white border border-clay rounded-[28px] p-6 shadow-sm space-y-4">
              <h4 className="font-serif font-bold text-[#2d2a26] text-base pb-3 border-b border-[#efebe3] flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-sage" />
                Target & Gear Settings
              </h4>
              
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Athletic Level</label>
                    <select
                      id="workout_page_fitness_select_active"
                      value={profile.fitnessLevel}
                      onChange={(e) => handleGearOrLevelChange(e.target.value as any, undefined)}
                      className="w-full bg-[#faf9f6]/80 border border-clay rounded-xl px-2 py-1.5 text-xs text-[#2d2a26] font-semibold focus:ring-1 focus:ring-sage outline-none cursor-pointer"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Equipment</label>
                    <select
                      id="workout_page_equipment_select_active"
                      value={profile.equipmentAvailable}
                      onChange={(e) => handleGearOrLevelChange(undefined, e.target.value as any)}
                      className="w-full bg-[#faf9f6]/80 border border-clay rounded-xl px-2 py-1.5 text-xs text-[#2d2a26] font-semibold focus:ring-1 focus:ring-sage outline-none cursor-pointer"
                    >
                      <option value="bodyweight">Bodyweight Only</option>
                      <option value="dumbbells">Dumbbells Only</option>
                      <option value="full_gym">Full Gym Access</option>
                    </select>
                  </div>
                </div>

                {/* Presets Split Cycle Selection */}
                {renderPresetSelectorSettings()}

                <div className="p-2.5 bg-[#faf9f6] border border-clay/60 text-stone-500 text-[10px] font-bold rounded-xl text-center">
                  ✓ Weekly routine perfectly synced to settings.
                </div>
              </div>
            </div>

            {/* Live validation biometrics indicators */}
            <div className="bg-white border border-clay rounded-[28px] p-6 shadow-sm">
              <h4 className="font-serif font-bold text-[#2d2a26] text-base pb-3 border-b border-[#efebe3] flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-sage" />
                Live Split Validator
              </h4>

              {validation && (
                <div className="space-y-4 pt-3">
                  {validation.warnings.length === 0 ? (
                    <div className="bg-sand border border-clay text-sage-dark text-xs rounded-xl p-4 flex gap-2 font-semibold animate-fade-in">
                      <CheckCircle className="w-5 h-5 text-[#5e775e] shrink-0" />
                      <span>Perfect! Your 7-day split exhibits immaculate muscular volume ratios and cardiovascular safety.</span>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                      {validation.warnings.map((warn) => (
                        <div
                          key={warn.id}
                          className={`p-3 rounded-2xl border flex gap-3 text-xs leading-relaxed font-semibold transition ${
                            warn.severity === 'critical'
                              ? 'bg-red-50 border-red-100 text-red-800'
                              : warn.severity === 'warning'
                              ? 'bg-sand border-[#ccc9be] text-[#8c7453]'
                              : 'bg-[#faf9f6] border-clay text-stone-550'
                          }`}
                        >
                          <div className="flex-1">
                             <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-white border border-clay/60 block w-max shadow-sm text-stone-500 mb-1">
                              {warn.category}
                            </span>
                            <p className="text-[11.5px] leading-relaxed">{warn.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Muscle Volume Breakdown */}
                  <div className="space-y-2 pt-2">
                    <h5 className="text-[10px] uppercase font-bold tracking-wide text-sage">
                      Weekly Muscle Sets Balanced:
                    </h5>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono font-bold text-stone-600">
                      {Object.entries(validation.muscleVolume).map(([muscle, count]) => {
                        if (muscle === 'full-body' || muscle === 'arms') return null;
                        return (
                          <div key={muscle} className="bg-[#faf9f6] border border-clay/60 p-2 rounded-xl flex justify-between items-center transition">
                            <span className="capitalize">{muscle}</span>
                            <span className="bg-white border border-clay/60 rounded px-1.5 py-0.5 text-[#2d2a26] font-black">{count} sets</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Integrated Workout Share & Payload Sync */}
            <div className="bg-white border border-clay rounded-[28px] p-6 shadow-sm space-y-4">
              <h4 className="font-serif font-bold text-[#2d2a26] text-base pb-3 border-b border-[#efebe3] flex items-center gap-2">
                <Share2 className="w-5 h-5 text-sage" />
                Share & Sync Routine
              </h4>

              <div className="space-y-4 text-xs font-sans font-medium text-stone-500">
                <p className="leading-relaxed">
                  Export your active 7-day training split as an encoded payload link to share with colleagues, or paste a payload code to sync instantly.
                </p>

                {workoutPlan && (
                  <button
                    id="copy_workout_share_code"
                    type="button"
                    onClick={() => {
                      const code = serializePayload('workout', workoutPlan);
                      navigator.clipboard.writeText(code);
                      setCopiedPlan(true);
                      setTimeout(() => setCopiedPlan(false), 2000);
                    }}
                    className="w-full py-2 bg-sage hover:bg-sage-dark text-white font-extrabold text-xs rounded-xl transition cursor-pointer flex items-center justify-center gap-2 shadow-sm border-0 outline-none"
                  >
                    {copiedPlan ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied Encoded Split Payload!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Split Share Code
                      </>
                    )}
                  </button>
                )}

                <div className="pt-3.5 border-t border-[#efebe3] space-y-3">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    Import Shared Plan Code
                  </label>
                  <textarea
                    id="workout_import_textarea"
                    placeholder="Paste PLANTPOWER_WORKOUT_v1... string here"
                    rows={3}
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    className="w-full bg-[#faf9f6] border border-clay rounded-xl px-3 py-2 text-[10px] font-mono text-stone-700 outline-none resize-none"
                  />

                  {importError && (
                    <div className="p-2 bg-red-50 text-red-600 text-[10px] font-bold rounded-xl border border-red-200">
                      ⚠️ {importError}
                    </div>
                  )}
                  {importSuccess && (
                     <div className="p-2 bg-emerald-50 text-emerald-800 text-[10px] font-bold rounded-xl border border-emerald-200 animate-fade-in">
                      ✓ {importSuccess}
                    </div>
                  )}

                  <button
                    id="trigger_workout_import_btn"
                    type="button"
                    onClick={() => {
                      setImportError('');
                      setImportSuccess('');

                      if (!importText.trim()) {
                        setImportError('Please paste an encoded workout plan string.');
                        return;
                      }

                      try {
                        const unpacked = deserializePayload(importText);
                        if (unpacked.type === 'workout') {
                          const item = unpacked.data as WorkoutPlan;
                          setWorkoutPlan(item);
                          resetActiveSetStates(item.days[0]);
                          setImportSuccess('Success! Decoded 7-day routine split synchronized successfully.');
                          setImportText('');
                          setTimeout(() => setImportSuccess(''), 3000);
                        } else {
                          setImportError('Codec mismatch. Validated code appears to be a recipe, not a workout plan.');
                        }
                      } catch (err: any) {
                        setImportError('Failed to parse string. Please ensure code is complete.');
                      }
                    }}
                    className="w-full py-1.5 bg-[#2d2a26] hover:bg-[#1a1816] text-[#faf9f6]/95 font-bold text-xs rounded-xl transition cursor-pointer"
                  >
                    Sync paste payload
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 2-COLS: Days schedule grid list */}
          <div className="lg:col-span-2 space-y-6">
            {/* Days Horizontal Tabs */}
            <div className="flex bg-[#efebe3] p-1 rounded-2xl border border-clay overflow-x-auto scroller-hidden">
              {workoutPlan.days.map((day, dIdx) => (
                <button
                  key={day.dayOfWeek}
                  id={`select_day_tab_btn_${dIdx}`}
                  onClick={() => setActiveDayIdx(dIdx)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all outline-none shrink-0 cursor-pointer ${
                    activeDayIdx === dIdx
                      ? 'bg-white text-sage-dark shadow-sm border border-clay/35'
                      : 'text-stone-500 hover:text-[#2d2a26]'
                  }`}
                >
                  {day.dayOfWeek.slice(0, 3)}
                </button>
              ))}
            </div>

            {/* Currently selected Training Day view */}
            {(() => {
               const curDay = workoutPlan.days[activeDayIdx];
              const isRestDay = selectedRestDays.includes(curDay.dayOfWeek);

              return (
                <div className="bg-white border border-clay rounded-[28px] p-6 md:p-8 shadow-sm space-y-6">
                  {/* Title Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#efebe3] pb-4 gap-2">
                    <div>
                      <span className="text-xs text-stone-400 font-bold uppercase tracking-widest">{curDay.dayOfWeek} Focus</span>
                      <h4 className="font-serif font-bold text-[#2d2a26] text-xl tracking-tight mt-0.5">
                        {isRestDay ? "Active Rest & Recovery Cycle" : curDay.focus}
                      </h4>
                    </div>

                    {!isRestDay && (
                      <button
                        id={`start_active_workout_room_btn_${activeDayIdx}`}
                        onClick={() => startActiveWorkoutRoom(curDay)}
                        className="bg-sage hover:bg-sage-dark text-white font-bold py-2 px-5 rounded-xl text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer border-0 outline-none"
                      >
                        <Play className="w-4 h-4 fill-white shrink-0" />
                        <span>Begin Workout Session</span>
                      </button>
                    )}
                  </div>

                  {/* Day Configuration Panel (Rest vs Training & Target Muscles) */}
                  <div className="bg-[#faf9f6]/95 border border-clay/60 rounded-2xl p-4.5 space-y-3.5 shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-clay/20">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono font-black uppercase tracking-widest text-sage block leading-none">
                          Day Schedule Setup
                        </span>
                        <p className="text-[10px] text-stone-400 font-medium">
                          Toggle whether {curDay.dayOfWeek} is planned for rest or muscle stress training.
                        </p>
                      </div>
                      
                      <div className="flex bg-[#efebe3] p-0.5 rounded-lg border border-clay shrink-0">
                        <button
                          type="button"
                          id={`day_set_rest_btn_${activeDayIdx}`}
                          onClick={() => handleToggleDayRestState(curDay.dayOfWeek, true)}
                          className={`px-3 py-1 rounded text-[10px] font-black uppercase transition-all duration-150 cursor-pointer ${
                            isRestDay
                              ? 'bg-amber-100/90 text-amber-900 shadow-xs border border-amber-200'
                              : 'text-stone-500 hover:text-stone-850'
                          }`}
                        >
                          🧘 Rest Day
                        </button>
                        <button
                          type="button"
                          id={`day_set_train_btn_${activeDayIdx}`}
                          onClick={() => handleToggleDayRestState(curDay.dayOfWeek, false)}
                          className={`px-3 py-1 rounded text-[10px] font-black uppercase transition-all duration-150 cursor-pointer ${
                            !isRestDay
                              ? 'bg-sage text-white shadow-xs'
                              : 'text-stone-500 hover:text-stone-850'
                          }`}
                        >
                          ⚡ Training Day
                        </button>
                      </div>
                    </div>

                    {!isRestDay ? (
                      <div className="space-y-2 duration-150 animate-fade-in">
                        <label className="block text-[10px] font-black uppercase tracking-wider text-[#8c7453] font-mono leading-none">
                          Target Muscles on {curDay.dayOfWeek}
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {['chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio'].map((m) => {
                            const isSelected = (customDailyMuscles[curDay.dayOfWeek] || []).includes(m);
                            
                            let labelEmoji = 'Chest 🦍';
                            if (m === 'back') labelEmoji = 'Back 📐';
                            if (m === 'legs') labelEmoji = 'Legs 🍗';
                            if (m === 'shoulders') labelEmoji = 'Shoulders 🦅';
                            if (m === 'arms') labelEmoji = 'Arms 💪';
                            if (m === 'core') labelEmoji = 'Core 🧱';
                            if (m === 'cardio') labelEmoji = 'Cardio 🫁';

                            return (
                              <button
                                key={m}
                                type="button"
                                id={`day_muscle_toggle_${curDay.dayOfWeek}_${m}`}
                                onClick={() => handleToggleDayMuscle(curDay.dayOfWeek, m)}
                                className={`text-[10px] px-2.5 py-1 rounded-xl font-bold border transition duration-150 cursor-pointer relative ${
                                  isSelected
                                    ? 'bg-[#423f3a] text-white border-transparent shadow-xs'
                                    : 'bg-white hover:bg-[#efebe3] text-stone-600 border-clay/70 hover:border-clay'
                                }`}
                              >
                                {labelEmoji}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="py-2 px-3 text-center text-[10.5px] text-amber-800 font-extrabold bg-amber-50/20 rounded-xl border border-amber-100/40 flex items-center justify-center gap-1.5 font-sans leading-relaxed">
                        <span>🧘 Rest & recover scheduled. Highly critical for myofibrillar repair and plant protein digestion.</span>
                      </div>
                    )}
                  </div>

                  {/* Split views: Editing workspace vs Normal Routine List view */}
                  {!editingPlan ? (
                    /* NORMAL STATIC VIEW */
                    isRestDay || curDay.exercises.length === 0 ? (
                      <div className="py-12 border border-dashed border-clay rounded-2xl text-center text-xs text-stone-400 font-medium bg-[#faf9f6]/45 animate-fade-in">
                        Rest Block planned. Let your muscle proteins rebuild.
                      </div>
                    ) : (
                      <div className="space-y-4 animate-fade-in">
                        {curDay.exercises.map((item) => {
                          const actualEx = EXERCISES.find((e) => e.id === item.exerciseId);
                          if (!actualEx) return null;

                          return (
                            <div
                              key={item.exerciseId}
                              className="bg-[#faf9f6]/95 hover:bg-sand/35 border border-clay rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-4 transition duration-200"
                            >
                              <div 
                                onClick={() => setSelectedDetailedEx(actualEx)}
                                className="space-y-1.5 cursor-pointer flex-1 group/item pr-2"
                                title="Click to view technique guide & targets"
                              >
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-white text-sage border border-clay shadow-sm font-mono">
                                    {actualEx.primaryMuscle}
                                  </span>
                                  <span className="text-[9.5px] uppercase font-bold px-1.5 py-0.5 rounded bg-sand/80 text-[#8c7453] border border-clay/50 shadow-xs font-mono">
                                    {actualEx.exerciseType || 'Bodyweight'}
                                  </span>
                                  <span className="text-[10px] text-stone-400 font-bold group-hover/item:text-sage transition-colors select-none font-sans flex items-center gap-0.5">
                                    • view techniques ℹ️
                                  </span>
                                </div>
                                <h5 className="font-serif font-bold text-[#2d2a26] text-base pt-0.5 tracking-tight group-hover/item:text-sage transition-colors leading-tight">
                                  {actualEx.name}
                                </h5>
                                <p className="text-stone-500 text-[11px] font-medium leading-relaxed max-w-lg">
                                  {actualEx.description}
                                </p>
                              </div>

                              <div className="flex items-center justify-between sm:justify-end sm:space-x-4 shrink-0 mt-3 sm:mt-0 pt-2.5 sm:pt-0 border-t border-dashed border-clay/35 sm:border-0">
                                <div className="text-left sm:text-right">
                                  <span className="text-xs font-mono font-bold text-stone-700 block select-none">
                                    {item.sets} Sets x {item.reps} Reps
                                  </span>
                                  <span className="text-[9px] font-mono text-amber-800 block font-bold mt-0.5">
                                    Gear: {actualEx.equipmentRequired || 'None'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )
                  ) : (
                    /* EDIT MODE WITH DRAG-AND-DROP WORKSPACE */
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fade-in">
                      {/* Left Side: Daily Exercises Checklist Droppable Dropzone (Col-7) */}
                      <div className="md:col-span-7 space-y-4">
                        <div className="flex items-center justify-between pb-1 border-b border-[#efebe3]">
                          <span className="text-[10.5px] font-black uppercase font-mono tracking-wider text-[#8c7453]">
                            Today's Training Routine List
                          </span>
                          <span className="text-[9px] text-stone-400 font-medium font-sans">
                            Drag handle to reorder, click +/- to adjust
                          </span>
                        </div>

                        {isRestDay || curDay.exercises.length === 0 ? (
                          <div 
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => handleDropOnDayList(e, 'end')}
                            className="py-14 border border-dashed border-clay/80 rounded-2xl text-center text-xs text-stone-400 font-medium bg-[#faf9f6]/35 flex flex-col items-center justify-center gap-1.5 transition duration-150 hover:bg-sand/20 hover:border-sage"
                          >
                            <SlidersHorizontal className="w-7 h-7 text-stone-350 shrink-0" />
                            <span>Routine empty. Drop exercise cards here from the right gallery shelf!</span>
                          </div>
                        ) : (
                          <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                            {curDay.exercises.map((item, index) => {
                              const actualEx = EXERCISES.find((e) => e.id === item.exerciseId);
                              if (!actualEx) return null;

                              const isBeingDragged = draggedExIdx === index;
                              const isDragOver = dragOverExIdx === index;

                              return (
                                <div
                                  key={item.exerciseId}
                                  draggable
                                  onDragStart={(e) => {
                                    setDraggedExIdx(index);
                                    e.dataTransfer.setData('text/plain', `reorder:${index}`);
                                    e.dataTransfer.effectAllowed = 'move';
                                  }}
                                  onDragOver={(e) => {
                                    e.preventDefault();
                                    setDragOverExIdx(index);
                                  }}
                                  onDragEnd={() => {
                                    setDraggedExIdx(null);
                                    setDragOverExIdx(null);
                                  }}
                                  onDrop={(e) => handleDropOnDayList(e, index)}
                                  className={`bg-[#faf9f6]/95 border rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition duration-150 ${
                                    isBeingDragged ? 'opacity-40 border-dashed border-sage bg-sand/30' : 'border-clay/80'
                                  } ${isDragOver ? 'border-sage border-2 shadow-sm scale-[0.99]' : ''}`}
                                >
                                  {/* Grip handle and info */}
                                  <div className="flex items-center gap-2 flex-1 min-w-0">
                                    <div className="text-stone-400 hover:text-stone-600 cursor-grab active:cursor-grabbing p-1">
                                      <GripVertical className="w-4.5 h-4.5 shrink-0" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                      <h5 className="font-serif font-black text-[#2d2a26] text-xs leading-tight truncate">
                                        {actualEx.name}
                                      </h5>
                                      <span className="text-[8.5px] uppercase font-bold text-sage block mt-0.5 font-mono">
                                        {actualEx.primaryMuscle}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Sets/Reps controllers & Remove button */}
                                  <div className="flex items-center gap-3 shrink-0">
                                    {/* Action Controllers */}
                                    <div className="flex items-center gap-2 bg-white border border-clay/60 rounded-lg p-1.5 h-8">
                                      <div className="flex items-center gap-1.5 border-r border-clay/35 pr-2">
                                        <span className="text-[9px] font-mono font-bold text-stone-500 whitespace-nowrap">
                                          Sets: <strong className="text-stone-850 font-black">{item.sets}</strong>
                                        </span>
                                        <div className="flex flex-col select-none leading-none scale-75 origin-center gap-0.5">
                                          <button 
                                            type="button" 
                                            onClick={() => handleAdjustVolume(activeDayIdx, item.exerciseId, 1, 0)}
                                            className="hover:text-sage text-[10px] font-black focus:outline-none"
                                          >
                                            ▲
                                          </button>
                                          <button 
                                            type="button" 
                                            onClick={() => handleAdjustVolume(activeDayIdx, item.exerciseId, -1, 0)}
                                            className="hover:text-sage text-[10px] font-black focus:outline-none"
                                          >
                                            ▼
                                          </button>
                                        </div>
                                      </div>

                                      <div className="flex items-center gap-1.5 pl-0.5">
                                        <span className="text-[9px] font-mono font-bold text-stone-500 whitespace-nowrap">
                                          Reps: <strong className="text-stone-850 font-black">{item.reps}</strong>
                                        </span>
                                        <div className="flex flex-col select-none leading-none scale-75 origin-center gap-0.5">
                                          <button 
                                            type="button" 
                                            onClick={() => handleAdjustVolume(activeDayIdx, item.exerciseId, 0, 1)}
                                            className="hover:text-sage text-[10px] font-black focus:outline-none"
                                          >
                                            ▲
                                          </button>
                                          <button 
                                            type="button" 
                                            onClick={() => handleAdjustVolume(activeDayIdx, item.exerciseId, 0, -1)}
                                            className="hover:text-sage text-[10px] font-black focus:outline-none"
                                          >
                                            ▼
                                          </button>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Trash deletion */}
                                    <button
                                      type="button"
                                      id={`delete_day_ex_edit_${item.exerciseId}`}
                                      onClick={() => handleDeleteExerciseFromDay(activeDayIdx, item.exerciseId)}
                                      className="text-stone-400 hover:text-red-500 hover:bg-red-50/50 p-1.5 rounded-lg transition"
                                      title="Remove from routine"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}

                            {/* Outer Drop target at end of list */}
                            <div 
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={(e) => handleDropOnDayList(e, 'end')}
                              className="py-3 border border-dashed border-clay/60 hover:border-sage/60 rounded-xl text-center text-[10px] text-stone-400 font-medium bg-[#faf9f6]/25 hover:bg-sand/15 transition cursor-pointer"
                            >
                              Drop items here to append to list
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right Side: Exercise Library shelf box panel (Col-5) */}
                      <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-[#efebe3] pt-5 md:pt-0 md:pl-5 space-y-3 flex flex-col">
                        <div className="space-y-1">
                          <span className="text-[10.5px] font-black uppercase font-mono tracking-wider text-sage block">
                            Exercise Library Gallery
                          </span>
                          <p className="text-[9.5px] text-stone-400 font-medium">
                            Drag card to routine list or click the <strong className="text-sage">+</strong> button to append.
                          </p>
                        </div>

                        {/* Category tabs scroll pill */}
                        <div className="flex gap-1 overflow-x-auto scroller-hidden pb-1 border-b border-clay/20">
                          {['all', 'chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio'].map((cat) => {
                            const isTabActive = libraryFilter === cat;
                            return (
                              <button
                                key={cat}
                                type="button"
                                id={`lib_filter_tab_${cat}`}
                                onClick={() => setLibraryFilter(cat)}
                                className={`px-2 py-1 rounded-lg text-[9px] font-extrabold uppercase transition shrink-0 cursor-pointer ${
                                  isTabActive
                                    ? 'bg-[#423f3a] text-white shadow-xs border-transparent'
                                    : 'bg-sand hover:bg-clay text-stone-600 border-transparent'
                                }`}
                              >
                                {cat}
                              </button>
                            );
                          })}
                        </div>

                        {/* Shelf list items */}
                        <div className="space-y-1.5 overflow-y-auto max-h-[400px] pr-1 flex-1">
                          {getFilteredExercises(profile.equipmentAvailable)
                            .filter((ex) => libraryFilter === 'all' || ex.primaryMuscle?.toLowerCase() === libraryFilter)
                            .map((ex) => {
                              const alreadyInRoutine = curDay.exercises.some((item) => item.exerciseId === ex.id);

                              return (
                                <div
                                  key={ex.id}
                                  draggable={!alreadyInRoutine}
                                  onDragStart={(e) => {
                                    e.dataTransfer.setData('text/plain', `library:${ex.id}`);
                                    e.dataTransfer.effectAllowed = 'copy';
                                  }}
                                  className={`p-2 bg-white hover:bg-sand/20 border rounded-xl flex items-center justify-between gap-2 shadow-xs transition ${
                                    alreadyInRoutine ? 'opacity-50 select-none bg-stone-50' : 'cursor-grab border-clay/60 hover:border-clay'
                                  }`}
                                  title={alreadyInRoutine ? 'Already slated for today' : 'Drag or click + to add'}
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-[8px] uppercase font-bold font-mono px-1 py-0.25 rounded bg-amber-50 text-[#8c7453] border border-clay/45 truncate">
                                        {ex.primaryMuscle}
                                      </span>
                                    </div>
                                    <h6 className="font-serif font-bold text-[#2d2a26] text-xs leading-none pt-1 truncate">
                                      {ex.name}
                                    </h6>
                                    <span className="text-[8.5px] font-mono text-stone-400 block mt-0.5 truncate">
                                      Gear: {ex.equipmentRequired || 'None'}
                                    </span>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => !alreadyInRoutine && handleAddFromLibraryClick(ex.id)}
                                    disabled={alreadyInRoutine}
                                    className={`w-6 h-6 rounded-lg text-xs leading-none flex items-center justify-center font-bold border shrink-0 transition ${
                                      alreadyInRoutine
                                        ? 'bg-stone-100 text-stone-400 border-stone-200'
                                        : 'bg-white hover:bg-sage hover:text-white hover:border-transparent text-sage border-clay/75 cursor-pointer'
                                    }`}
                                  >
                                    +
                                  </button>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Exercise Detail Modal Pop-out */}
      <AnimatePresence>
        {selectedDetailedEx && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-[28px] max-w-xl w-full max-h-[85vh] shadow-xl relative border border-clay flex flex-col overflow-hidden text-[#2d2a26]"
            >
              <button
                type="button"
                id="exercise_detail_modal_close_corner"
                onClick={() => setSelectedDetailedEx(null)}
                className="absolute top-4 right-4 p-2 text-stone-600 hover:text-[#2d2a26] hover:bg-clay bg-[#efebe3] rounded-full border border-clay transition duration-200 hover:scale-110 active:scale-95 cursor-pointer z-10 shadow-sm"
                title="Close Detail Panel"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                <div>
                  <span className="text-[9.5px] font-mono font-black uppercase tracking-widest text-[#8c7453] bg-amber-100/55 px-2.5 py-1 rounded-md border border-amber-200 inline-block mb-2">
                    {selectedDetailedEx.exerciseType || 'Bodyweight'} Exercise
                  </span>
                  <h3 className="font-serif font-extrabold text-[#2d2a26] text-2xl tracking-tight leading-tight">
                    {selectedDetailedEx.name}
                  </h3>
                  <p className="text-xs text-stone-500 font-medium italic mt-1.5 font-sans">
                    {selectedDetailedEx.description}
                  </p>
                </div>

                {/* Technical Separators: Type vs Equipment Required */}
                <div className="grid grid-cols-2 gap-3.5 bg-sand/40 border border-clay/60 p-4 rounded-2xl">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-stone-400 font-mono">Exercise Category</span>
                    <span className="text-xs font-bold text-[#2d2a26] mt-0.5 block">
                      {selectedDetailedEx.exerciseType || 'Bodyweight'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-stone-400 font-mono">Equipment Required</span>
                    <span className="text-xs font-black text-amber-800 mt-0.5 block font-sans text-ellipsis overflow-hidden">
                      {selectedDetailedEx.equipmentRequired || 'None'}
                    </span>
                  </div>
                </div>

                {/* Target Muscle Fields */}
                <div className="space-y-2">
                  <h4 className="text-[10.5px] font-black uppercase tracking-wider text-sage font-mono">
                    Target Muscles & Synergies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#423f3a] text-white px-3 py-1.5 rounded-xl text-[10.5px] font-mono font-bold uppercase shadow-sm border border-stone-600">
                      Primary: {selectedDetailedEx.primaryMuscle}
                    </span>
                    {selectedDetailedEx.targetMusclesDetailed?.map((m) => (
                      <span key={m} className="bg-white text-stone-700 px-3 py-1.5 rounded-xl text-[10.5px] font-mono border border-clay hover:bg-[#efebe3] transition shadow-xs">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Suggested Techniques Section */}
                {selectedDetailedEx.suggestedTechniques && selectedDetailedEx.suggestedTechniques.length > 0 && (
                  <div className="space-y-2.5 bg-stone-50 border border-clay/40 p-4.5 rounded-2xl">
                    <h4 className="text-[10.5px] font-black uppercase tracking-wider text-amber-800 font-mono flex items-center gap-1">
                      <Flame className="w-4 h-4 text-orange-600 animate-pulse" />
                      Suggested Technique & Tempo Cues
                    </h4>
                    <ul className="space-y-1.5 text-xs text-stone-600 font-sans font-medium">
                      {selectedDetailedEx.suggestedTechniques.map((tech, idx) => (
                        <li key={idx} className="flex gap-2 items-start leading-relaxed">
                          <span className="text-orange-500 shrink-0 font-bold mt-0.5">▪</span>
                          <span>{tech}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Step By Step Instructions */}
                {selectedDetailedEx.detailedSteps && selectedDetailedEx.detailedSteps.length > 0 && (
                  <div className="space-y-2.5">
                    <h4 className="text-[10.5px] font-black uppercase tracking-wider text-sage font-mono">
                      Step-by-Step Performance Guide
                    </h4>
                    <ol className="space-y-3">
                      {selectedDetailedEx.detailedSteps.map((step, idx) => (
                        <li key={idx} className="flex gap-3 text-[11.5px] leading-relaxed text-stone-700 font-sans font-medium">
                          <span className="w-5 h-5 rounded-full bg-[#efebe3] border border-clay text-stone-600 font-bold font-mono text-xs flex items-center justify-center shrink-0 shadow-sm">
                            {idx + 1}
                          </span>
                          <span className="pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
