/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  ChevronDown, 
  ChevronUp, 
  Droplet, 
  Clock, 
  AlertTriangle, 
  Bell, 
  Award, 
  X, 
  Utensils, 
  CheckCircle2, 
  BookOpen,
  Plus, 
  CalendarDays, 
  Settings2,
  Moon,
  Trash2,
  Edit2,
  Check,
  Calendar,
  Sparkles,
  Flame,
  ArrowRight,
  GripVertical,
  SlidersHorizontal
} from 'lucide-react';
import { UserProfile, ScheduleEvent, AppNotification, Recipe, WorkoutPlan, WorkoutDay } from '../types';
import { INGREDIENTS } from '../data/ingredients';
import ElegantTimePicker from './TimePicker';

interface DashboardProps {
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
  timelineEvents: ScheduleEvent[];
  setTimelineEvents: React.Dispatch<React.SetStateAction<ScheduleEvent[]>>;
  notifications: AppNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
  recipes: Recipe[];
  hasGeneratedWorkoutForToday: boolean;
  todayWorkoutLabel: string;
  workoutPlan: WorkoutPlan | null;
  setActiveTab?: (tab: string) => void;
  setDirectWorkoutDay?: (d: WorkoutDay | null) => void;
}

export default function Dashboard({
  profile,
  setProfile,
  timelineEvents,
  setTimelineEvents,
  notifications,
  setNotifications,
  recipes,
  hasGeneratedWorkoutForToday,
  todayWorkoutLabel,
  workoutPlan,
  setActiveTab,
  setDirectWorkoutDay
}: DashboardProps) {
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = daysOfWeek[new Date().getDay()];

  // Active view tab state (Monday to Sunday, or Weekly board)
  const [selectedDayTab, setSelectedDayTab] = useState<string>(todayName);

  // Profile Form States
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [profileForm, setProfileForm] = useState<UserProfile>({ ...profile });

  // Custom Event Customiser States
  const [customEventName, setCustomEventName] = useState('');
  const [customEventTime, setCustomEventTime] = useState('12:00');
  const [customEventType, setCustomEventType] = useState<'meal' | 'workout' | 'hygiene' | 'hydration'>('meal');
  const [selectedMealRecipeId, setSelectedMealRecipeId] = useState('');
  const [customEventDay, setCustomEventDay] = useState<string>(() => {
    return todayName === 'Weekly' ? 'Monday' : todayName;
  });

  // Inline Editing States
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [editingEventTime, setEditingEventTime] = useState<string>('');

  // Edit/Reorder Mode states
  const [isEditMode, setIsEditMode] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // Define reordering helper keeping times sequence consistent but transferring order
  const handleReorder = (dragIdx: number, targetIdx: number) => {
    if (dragIdx === targetIdx || dragIdx < 0 || targetIdx < 0 || targetIdx >= activeEvents.length) return;
    
    const reorderedActive = [...activeEvents];
    const [draggedItem] = reorderedActive.splice(dragIdx, 1);
    reorderedActive.splice(targetIdx, 0, draggedItem);

    // Swap chronological times down the order list index-by-index
    const timesInOrder = [...activeEvents].map(e => e.time).sort((a, b) => a.localeCompare(b));
    const updatedActive = reorderedActive.map((e, idx) => ({
      ...e,
      time: timesInOrder[idx] || e.time
    }));

    // Update global list
    setTimelineEvents((prev) => {
      const otherDays = prev.filter((e) => e.dayOfWeek !== selectedDayTab);
      return [...otherDays, ...updatedActive].sort((a, b) => a.time.localeCompare(b.time));
    });
  };

  const handleSwapMealRecipe = (eventId: string, recipeId: string) => {
    const rec = recipes.find(r => r.id === recipeId);
    if (!rec) return;
    setTimelineEvents((prev) =>
      prev.map((e) => {
        if (e.id === eventId) {
          return {
            ...e,
            label: `Meal: ${rec.name}`,
            relatedId: rec.id
          };
        }
        return e;
      })
    );
    pushNotification('nutrition', 'Recipe Swapped', `Swapped meal slot to "${rec.name}".`);
  };

  // Keep target custom day synced to selected tab if user is on a standard day tab
  useEffect(() => {
    if (selectedDayTab !== 'Weekly') {
      setCustomEventDay(selectedDayTab);
    }
  }, [selectedDayTab]);

  // Automatically initialize waterGoalOz when height and weight are both set and waterGoalOz is not set
  useEffect(() => {
    if (
      profileForm.heightCm &&
      profileForm.weightLbs &&
      profileForm.heightCm > 0 &&
      profileForm.weightLbs > 0 &&
      (!profileForm.waterGoalOz || profileForm.waterGoalOz === 0)
    ) {
      const recommended = Math.max(32, Math.min(Math.round(profileForm.weightLbs * 0.6), 200));
      setProfileForm((prev) => ({ ...prev, waterGoalOz: recommended }));
    }
  }, [profileForm.heightCm, profileForm.weightLbs, profileForm.waterGoalOz]);

  // Settle profile changes
  const saveProfile = () => {
    setProfile({ ...profileForm });
    setShowProfileEdit(false);
    pushNotification('info', 'Profile Updated', 'Your biological targets and relative timings have been committed successfully.');
  };

  const pushNotification = (type: 'info' | 'reminder' | 'hygiene' | 'nutrition', title: string, message: string) => {
    const newNotif: AppNotification = {
      id: `${Date.now()}`,
      type,
      title,
      message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      timestamp: Date.now()
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const addWater = (amount: number) => {
    const hasGoal = profile.waterGoalOz > 0;
    const nextOz = hasGoal 
      ? Math.min(profile.waterGoalOz, profile.waterIntakeOz + amount)
      : profile.waterIntakeOz + amount;

    if (hasGoal && nextOz >= profile.waterGoalOz && profile.waterIntakeOz < profile.waterGoalOz) {
      setProfile({ ...profile, waterIntakeOz: nextOz, streakDays: profile.streakDays + 1 });
      const targetStr = profile.unitPreference === 'metric' 
        ? `${Math.round(profile.waterGoalOz * 30)} ml` 
        : `${profile.waterGoalOz} oz`;
      pushNotification('nutrition', 'Hydration Target Reached!', `Congratulations! You achieved your water filtration goal of ${targetStr}!`);
    } else {
      setProfile({ ...profile, waterIntakeOz: nextOz });
      const addedStr = profile.unitPreference === 'metric' ? `${Math.round(amount * 30)} ml` : `${amount} oz`;
      const totalStr = profile.unitPreference === 'metric' ? `${Math.round(nextOz * 30)} ml` : `${nextOz} oz`;
      pushNotification('info', 'Hydrated!', `You logged +${addedStr}. Total: ${totalStr}`);
    }

    const activeDayEvents = timelineEvents.filter((e) => e.dayOfWeek === selectedDayTab || (selectedDayTab === 'Weekly' && e.dayOfWeek === todayName));
    const hydEvent = activeDayEvents.find((e) => e.type === 'hydration' && !e.completed);
    if (hydEvent) {
      setTimelineEvents((prev) =>
        prev.map((e) => (e.id === hydEvent.id ? { ...e, completed: true } : e))
      );
    }
  };

  const resetWater = () => {
    setProfile({ ...profile, waterIntakeOz: 0 });
    const uStr = profile.unitPreference === 'metric' ? '0 ml' : '0 oz';
    pushNotification('info', 'Hydration Reset', `Water meter counters have been set to ${uStr}.`);
  };

  const handleToggleEvent = (id: string) => {
    setTimelineEvents((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          const toggledState = !e.completed;
          if (toggledState) {
            if (e.type === 'meal') {
              pushNotification('nutrition', 'Meal Registered!', `Excellent food log: "${e.label}". Enjoy slow, conscious digestion.`);
              
              // Bio-acidic detection
              let matchesAcidic = false;
              if (e.relatedId) {
                const linkedRec = recipes.find((r) => r.id === e.relatedId);
                if (linkedRec) {
                  linkedRec.ingredients.forEach((ri) => {
                    const matchedDb = INGREDIENTS.find((ing) => ing.id === ri.ingredientId);
                    if (matchedDb?.isAcidic) matchesAcidic = true;
                  });
                }
              } else if (e.label.toLowerCase().includes('citrus') || e.label.toLowerCase().includes('orange') || e.label.toLowerCase().includes('lemon') || e.label.toLowerCase().includes('snack')) {
                matchesAcidic = true;
              }

              if (matchesAcidic) {
                setTimeout(() => {
                  pushNotification(
                    'hygiene',
                    '✨ Post-Acidic Water Swish!',
                    'You logged a meal containing potential citric/acidic compounds. Swish pure water now to flush residual acid and protect teeth enamel.'
                  );
                }, 3000); // represents 15-minute delay
              }
            } else if (e.type === 'workout') {
              pushNotification('info', 'Training Checked!', `Movement completed: ${e.label}. Perfect time for raw glycogen reloads.`);
            } else if (e.type === 'hygiene') {
              pushNotification('hygiene', 'Dental Defense Active', 'Morning scraping, flossing, or brushing confirmed.');
            }
          }
          return { ...e, completed: toggledState };
        }
        return e;
      })
    );
  };

  const handleAddCustomEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEventName) return;

    let displayLabel = customEventName;
    let linkId: string | undefined = undefined;

    if (customEventType === 'meal' && selectedMealRecipeId) {
      const rec = recipes.find((r) => r.id === selectedMealRecipeId);
      if (rec) {
        displayLabel = `Meal: ${rec.name}`;
        linkId = rec.id;
      }
    }

    const newEvent: ScheduleEvent = {
      id: `evt_${Date.now()}`,
      type: customEventType,
      label: displayLabel,
      time: customEventTime,
      completed: false,
      relatedId: linkId,
      autoGenerated: false,
      dayOfWeek: customEventDay
    };

    setTimelineEvents((prev) => [...prev, newEvent].sort((a, b) => a.time.localeCompare(b.time)));
    pushNotification('info', 'Event Slated', `Added "${displayLabel}" for ${customEventDay} at ${customEventTime}.`);
    
    setCustomEventName('');
    setSelectedMealRecipeId('');
  };

  const handleDeleteEvent = (id: string) => {
    setTimelineEvents((prev) => prev.filter((e) => e.id !== id));
  };

  // Inline time changes
  const handleSaveEventTime = (id: string, newTime: string) => {
    setTimelineEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, time: newTime } : e)).sort((a, b) => a.time.localeCompare(b.time))
    );
    setEditingEventId(null);
    pushNotification('info', 'Schedule Updated', 'The event time has been successfully rescheduled.');
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const waterProgressPercent = Math.min(100, Math.round((profile.waterIntakeOz / profile.waterGoalOz) * 100)) || 0;

  // Filter events display
  const activeEvents = timelineEvents.filter((e) => e.dayOfWeek === selectedDayTab);
  const activeDayWorkout = workoutPlan?.days.find(d => d.dayOfWeek === selectedDayTab);
  const activeWorkoutLabelText = activeDayWorkout && activeDayWorkout.focus && activeDayWorkout.focus.toLowerCase() !== 'rest'
    ? `🏋️ ${activeDayWorkout.focus}`
    : '🧘 Rest & Recover';

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-24 text-[#2d2a26] pt-4">
      {/* Main Grid: Control panel (left) & Weekly/Daily planners (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: Bio settings & Hydration gauges */}
        <div className="space-y-8 lg:col-span-1">
          {/* Bio Settings Card */}
          <div className="bg-white border border-clay rounded-[28px] p-6 shadow-xs relative">
            <div className="flex items-center justify-between pb-4 border-b border-b-stone-100">
              <div className="flex items-center space-x-3">
                <Settings2 className="w-5 h-5 text-sage" />
                <h3 className="font-serif font-black text-lg">Bio Targets</h3>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  id="edit_settings_btn"
                  onClick={() => {
                    setProfileForm({ ...profile });
                    setShowProfileEdit(!showProfileEdit);
                  }}
                  className="text-stone-400 hover:text-sage transition p-1.5 rounded-lg hover:bg-stone-50"
                >
                  {showProfileEdit ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {!showProfileEdit ? (
              <div className="mt-4 space-y-4">
                <div className="bg-[#faf9f6] p-4 rounded-2xl text-center border border-clay/30">
                  <p className="text-[10px] text-stone-400 font-black uppercase tracking-wider font-mono">Profile Persona</p>
                  <p className="text-base font-serif font-bold text-sage-dark mt-0.5">{profile.name}</p>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex justify-between items-center text-xs py-1.5 border-b border-dashed border-stone-100">
                    <span className="text-stone-500 font-bold">💤 Sleep Interval:</span>
                    <span className="font-mono text-stone-750 font-black">{profile.wakeupTime} - {profile.bedTime}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs py-1.5 border-b border-dashed border-stone-100">
                    <span className="text-stone-500 font-bold">🏋️ Preferred Workout:</span>
                    <span className="font-mono text-stone-750 font-black">{profile.preferredWorkoutTime || '17:00'}</span>
                  </div>
                  <div className="flex items-start justify-between text-xs py-1.5 border-b border-dashed border-stone-100">
                    <span className="text-stone-500 font-bold">🍽️ Preferred Meals:</span>
                    <div className="flex flex-wrap gap-1 justify-end max-w-[170px]">
                      {profile.preferredMealTimes && profile.preferredMealTimes.length > 0 ? (
                        profile.preferredMealTimes.map((t, idx) => (
                          <span key={idx} className="bg-sand border border-clay/30 px-1.5 py-0.5 rounded text-[10px] font-mono font-black text-stone-750">
                            {t}
                          </span>
                        ))
                      ) : (
                        <span className="text-stone-400 italic font-medium">None</span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs py-1.5 border-b border-dashed border-stone-100">
                    <span className="text-stone-500 font-bold">💧 Hydration Target:</span>
                    <span className="font-mono text-stone-750 font-black">
                      {profile.waterGoalOz > 0 ? (
                        profile.unitPreference === 'metric' 
                          ? `${Math.round(profile.waterGoalOz * 30)} ml / day`
                          : `${profile.waterGoalOz} oz / day`
                      ) : 'Not set yet'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs py-1.5">
                    <span className="text-stone-500 font-bold">📏 Height & Weight:</span>
                    <span className="font-mono text-stone-750 font-black">
                      {profile.heightCm ? (
                        profile.unitPreference === 'metric'
                          ? `${profile.heightCm} cm`
                          : `${Math.round(profile.heightCm / 2.54)} in`
                      ) : '--'}{' '}
                      /{' '}
                      {profile.weightLbs ? (
                        profile.unitPreference === 'metric'
                          ? `${Math.round(profile.weightLbs / 2.20462)} kg`
                          : `${profile.weightLbs} lbs`
                      ) : '--'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {/* Unit Preference Selector */}
                <div>
                  <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide mb-1.5 font-mono">Preferred Unit System</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setProfileForm({ ...profileForm, unitPreference: 'imperial' })}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        profileForm.unitPreference === 'imperial'
                          ? 'bg-sage border-sage text-white shadow-xs'
                          : 'bg-stone-50 border-clay text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      🇺🇸 Imperial (lbs, in, oz)
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfileForm({ ...profileForm, unitPreference: 'metric' })}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        profileForm.unitPreference === 'metric'
                          ? 'bg-sage border-sage text-white shadow-xs'
                          : 'bg-stone-50 border-clay text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      🇨🇭 Metric (kg, cm, ml)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide mb-1.5">Athletes Full Name</label>
                  <input
                    id="profile_name_input"
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full bg-stone-50 border border-clay rounded-xl px-3.5 py-2.5 text-xs text-[#2d2a26] font-medium focus:ring-1 focus:ring-sage outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 pb-0.5">
                  <div>
                    <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide mb-1.5">Wake Time</label>
                    <ElegantTimePicker
                      id="profile_wake_input"
                      value={profileForm.wakeupTime}
                      onChange={(newTime) => setProfileForm({ ...profileForm, wakeupTime: newTime })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide mb-1.5">Sleep Time</label>
                    <ElegantTimePicker
                      id="profile_sleep_input"
                      value={profileForm.bedTime}
                      onChange={(newTime) => setProfileForm({ ...profileForm, bedTime: newTime })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide mb-1.5">Preferred Workout Time</label>
                  <ElegantTimePicker
                    id="profile_workout_time_input"
                    value={profileForm.preferredWorkoutTime || '17:00'}
                    onChange={(newTime) => setProfileForm({ ...profileForm, preferredWorkoutTime: newTime })}
                  />
                  <p className="text-[9px] text-stone-400 font-mono mt-1">Pre/post meals will auto-map surrounding this slot</p>
                </div>

                {/* Preferred meal times list editor */}
                <div>
                  <div className="flex justify-between items-center mb-1.5 font-sans">
                    <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide">Preferred Meal Times</label>
                    <button
                      type="button"
                      onClick={() => {
                        const currentMeals = profileForm.preferredMealTimes || [];
                        setProfileForm({
                          ...profileForm,
                          preferredMealTimes: [...currentMeals, '12:00']
                        });
                      }}
                      className="text-[9px] font-black uppercase text-sage hover:text-sage-dark flex items-center gap-0.5 cursor-pointer"
                    >
                      <Plus className="w-3 h-3 inline-block" /> Add Meal Time
                    </button>
                  </div>
                  {profileForm.preferredMealTimes && profileForm.preferredMealTimes.length > 0 ? (
                    <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                      {profileForm.preferredMealTimes.map((mealTime, idx) => (
                        <div key={idx} className="flex items-center space-x-2 bg-[#faf9f6] hover:bg-[#efebe3]/30 border border-clay/35 rounded-xl p-2 justify-between">
                          <div className="flex-1 max-w-[120px]">
                            <ElegantTimePicker
                              id={`profile_meal_time_${idx}`}
                              value={mealTime}
                              onChange={(newTime) => {
                                const list = [...(profileForm.preferredMealTimes || [])];
                                list[idx] = newTime;
                                setProfileForm({ ...profileForm, preferredMealTimes: list });
                              }}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const list = (profileForm.preferredMealTimes || []).filter((_, i) => i !== idx);
                              setProfileForm({ ...profileForm, preferredMealTimes: list });
                            }}
                            className="px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-stone-400 hover:text-red-500 rounded bg-stone-100 font-mono cursor-pointer transition"
                            title="Remove this meal profile slot"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[10px] mt-1 text-stone-400 italic">No meal times set yet.</p>
                  )}
                  <p className="text-[9px] text-stone-400 font-mono mt-1">Pre-meal recipes will slot intelligently into these points</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 pb-0.5">
                  <div>
                    <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide mb-1.5">
                      {profileForm.unitPreference === 'metric' ? 'Height (cm)' : 'Height (in)'}
                    </label>
                    <input
                      id="profile_height_input"
                      type="number"
                      placeholder={profileForm.unitPreference === 'metric' ? 'e.g. 175' : 'e.g. 69'}
                      value={
                        profileForm.heightCm
                          ? profileForm.unitPreference === 'metric'
                            ? profileForm.heightCm
                            : Math.round(profileForm.heightCm / 2.54)
                          : ''
                      }
                      onChange={(e) => {
                        const val = e.target.value ? Number(e.target.value) : undefined;
                        setProfileForm({
                          ...profileForm,
                          heightCm: val
                            ? profileForm.unitPreference === 'metric'
                              ? val
                              : Math.round(val * 2.54)
                            : undefined
                        });
                      }}
                      className="w-full bg-stone-50 border border-clay rounded-xl px-3.5 py-2.5 text-xs text-[#2d2a26] font-medium focus:ring-1 focus:ring-sage outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide mb-1.5">
                      {profileForm.unitPreference === 'metric' ? 'Weight (kg)' : 'Weight (lbs)'}
                    </label>
                    <input
                      id="profile_weight_input"
                      type="number"
                      placeholder={profileForm.unitPreference === 'metric' ? 'e.g. 70' : 'e.g. 150'}
                      value={
                        profileForm.weightLbs
                          ? profileForm.unitPreference === 'metric'
                            ? Math.round(profileForm.weightLbs / 2.20462)
                            : profileForm.weightLbs
                          : ''
                      }
                      onChange={(e) => {
                        const val = e.target.value ? Number(e.target.value) : undefined;
                        setProfileForm({
                          ...profileForm,
                          weightLbs: val
                            ? profileForm.unitPreference === 'metric'
                              ? Math.round(val * 2.20462)
                              : val
                            : undefined
                        });
                      }}
                      className="w-full bg-stone-50 border border-clay rounded-xl px-3.5 py-2.5 text-xs text-[#2d2a26] font-medium focus:ring-1 focus:ring-sage outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5 flex-wrap gap-1">
                    <label className="block text-[10px] font-black text-stone-500 uppercase tracking-wide">
                      {profileForm.unitPreference === 'metric' ? 'Daily Water Target (ml)' : 'Daily Water Target (oz)'}
                    </label>
                    {profileForm.weightLbs && profileForm.weightLbs > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (profileForm.unitPreference === 'metric') {
                            const weightKg = Number(profileForm.weightLbs / 2.20462);
                            const recommendedMl = Math.round(weightKg * 40); // 40ml per kg
                            const calcGoalOz = Math.round(recommendedMl / 30);
                            setProfileForm({ ...profileForm, waterGoalOz: calcGoalOz });
                          } else {
                            const recommendedOz = Math.max(32, Math.min(Math.round(Number(profileForm.weightLbs) * 0.6), 200));
                            setProfileForm({ ...profileForm, waterGoalOz: recommendedOz });
                          }
                        }}
                        className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/50 rounded px-2 py-0.5 cursor-pointer transition select-none"
                      >
                        {profileForm.unitPreference === 'metric' ? 'Auto-Calc Goal (40 ml/kg)' : 'Auto-Calc Goal (0.6 oz/lb)'}
                      </button>
                    ) : null}
                  </div>
                  <input
                    id="profile_water_goal_input"
                    type="number"
                    placeholder={profileForm.unitPreference === 'metric' ? 'e.g. 3000' : 'e.g. 100'}
                    value={
                      profileForm.waterGoalOz
                        ? profileForm.unitPreference === 'metric'
                          ? Math.round(profileForm.waterGoalOz * 30)
                          : profileForm.waterGoalOz
                        : ''
                    }
                    onChange={(e) => {
                      const val = e.target.value ? Number(e.target.value) : undefined;
                      setProfileForm({
                        ...profileForm,
                        waterGoalOz: val
                          ? profileForm.unitPreference === 'metric'
                            ? Math.round(val / 30)
                            : val
                          : undefined
                      });
                    }}
                    className="w-full bg-stone-50 border border-clay rounded-xl px-3.5 py-2.5 text-xs text-[#2d2a26] font-medium focus:ring-1 focus:ring-sage outline-none"
                  />
                  <p className="text-[9px] text-stone-400 font-mono mt-1">
                    {profileForm.unitPreference === 'metric'
                      ? 'Recommended daily hydration baseline is roughly 40ml per kilogram of body weight.'
                      : 'Recommended daily hydration baseline is roughly 0.6 ounces per pound of body weight.'}
                  </p>
                </div>

                <button
                  id="save_profile_btn"
                  onClick={saveProfile}
                  className="w-full bg-sage hover:bg-sage-dark text-white font-black text-xs uppercase tracking-wider py-3 rounded-xl transition shadow-xs cursor-pointer"
                >
                  Save Biomarker Targets
                </button>
              </div>
            )}
          </div>

          {/* Hydration Gauges */}
          <div className="bg-gradient-to-br from-[#f2ede4]/40 via-white to-stone-50 border border-clay rounded-[28px] p-6 shadow-xs relative">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-sand rounded-xl">
                <Droplet className="w-5 h-5 text-sage" />
              </div>
              <div>
                <h3 className="font-serif font-black text-lg">Cellular Hydration</h3>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Metabolism Driver</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="relative w-16 h-24 bg-stone-50 rounded-2xl border border-clay/60 p-0.5 overflow-hidden flex flex-col justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${waterProgressPercent}%` }}
                  className="w-full bg-gradient-to-t from-sage to-emerald-600 rounded-xl flex items-center justify-center font-mono text-white text-[9px] font-bold"
                  transition={{ duration: 0.8 }}
                >
                  {waterProgressPercent >= 20 && `${waterProgressPercent}%`}
                </motion.div>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  {waterProgressPercent < 20 && (
                    <span className="text-[10px] font-mono font-bold text-stone-500">{waterProgressPercent}%</span>
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <p className="text-xs font-semibold text-[#525e52]">
                  Consuming pure water triggers active flushing of systemic acids.
                </p>
                <div className="text-lg font-mono font-extrabold">
                  {profile.unitPreference === 'metric' ? `${Math.round(profile.waterIntakeOz * 30)} ml` : `${profile.waterIntakeOz} oz`}{' '}
                  <span className="text-xs text-stone-500">
                    / {profile.waterGoalOz > 0 
                        ? (profile.unitPreference === 'metric' ? `${Math.round(profile.waterGoalOz * 30)} ml` : `${profile.waterGoalOz} oz`) 
                        : (profile.unitPreference === 'metric' ? '-- ml' : '-- oz')}
                  </span>
                </div>
                <div className="flex space-x-1.5 flex-wrap gap-y-1.5">
                  <button
                    id="add_8oz_water_btn"
                    onClick={() => addWater(profile.unitPreference === 'metric' ? 250 / 30 : 8)}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-850 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition cursor-pointer"
                  >
                    {profile.unitPreference === 'metric' ? '+250 ml' : '+8 oz'}
                  </button>
                  <button
                    id="add_16oz_water_btn"
                    onClick={() => addWater(profile.unitPreference === 'metric' ? 500 / 30 : 16)}
                    className="bg-sage text-white hover:bg-sage-dark px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition cursor-pointer"
                  >
                    {profile.unitPreference === 'metric' ? '+500 ml' : '+16 oz'}
                  </button>
                  <button
                    id="reset_water_btn"
                    onClick={resetWater}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-400 hover:text-stone-700 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Local Notifications Feed */}
          <div className="bg-white border border-clay rounded-[28px] p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-4">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-sage" />
                <h4 className="font-serif font-black text-sm">System Bioalerts</h4>
              </div>
              {notifications.length > 0 && (
                <button
                  id="clear_notifs_btn"
                  onClick={clearNotifications}
                  className="text-[9px] font-black uppercase tracking-wider text-stone-400 hover:text-red-500 transition cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="max-h-[220px] overflow-y-auto space-y-3 pr-1">
              <AnimatePresence initial={false}>
                {notifications.length === 0 ? (
                  <div className="text-center py-6 text-stone-400 text-xs font-semibold">
                    No active notifications. Securely stored offline.
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="p-3 bg-stone-50/80 border border-clay/35 rounded-xl text-xs space-y-1 relative"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-[#2d2a26] pr-2">{notif.title}</span>
                        <span className="text-[8px] font-mono font-bold text-stone-400 shrink-0">{notif.time}</span>
                      </div>
                      <p className="text-stone-500 text-[11px] leading-relaxed font-medium">{notif.message}</p>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* MIDDLE & RIGHT PANEL (2 columns span): Master Weekly Scheduler */}
        <div className="lg:col-span-2 space-y-8">
          {/* Day of Week Navigation selector tabs */}
          <div className="bg-[#efebe3] rounded-[24px] p-1.5 flex flex-wrap gap-1 md:flex-nowrap overflow-x-auto shadow-xs border border-clay/60">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Weekly'].map((day) => {
              const representsToday = day === todayName;
              const isSelected = selectedDayTab === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => {
                    setSelectedDayTab(day);
                    setEditingEventId(null);
                  }}
                  className={`flex-1 min-w-[70px] text-center py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all outline-none cursor-pointer ${
                    isSelected
                      ? 'bg-white text-sage-dark shadow-sm scale-100 font-extrabold'
                      : 'text-stone-500 hover:text-stone-850 hover:bg-white/30'
                  }`}
                >
                  <span className="flex items-center justify-center gap-1">
                    {day.slice(0, 3)}
                    {representsToday && <Sparkles className="w-2.5 h-2.5 text-sage fill-sage-light" />}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedDayTab === 'Weekly' ? (
            /* WEEKLY SUMMARY GRID BOARD OVERVIEW */
            <div className="bg-white border border-clay rounded-[28px] p-6 md:p-8 shadow-xs space-y-8">
              <div>
                <h3 className="font-serif font-black text-2xl flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-sage" />
                  Weekly Rhythms Overview
                </h3>
                <p className="text-xs text-stone-400 font-semibold mt-0.5">
                  Synchronous multi-day display pulling splits directly from your Active Workout Planner.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => {
                  const dayEvents = timelineEvents.filter(e => e.dayOfWeek === day);
                  const completionRate = dayEvents.length 
                    ? Math.round((dayEvents.filter(e => e.completed).length / dayEvents.length) * 100)
                    : 0;
                  const dayWorkout = workoutPlan?.days.find(d => d.dayOfWeek === day);
                  const isCurToday = day === todayName;

                  return (
                    <div 
                      key={day} 
                      onClick={() => setSelectedDayTab(day)}
                      style={{ contentVisibility: 'auto' }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer text-left hover:scale-[1.01] hover:border-sage relative flex flex-col justify-between h-[200px] ${
                        isCurToday 
                          ? 'border-sage/80 bg-sand/30 hover:bg-sand/40 ring-1 ring-sage/20' 
                          : 'border-clay bg-stone-50/40 hover:bg-stone-50/80 hover:shadow-xs'
                      }`}
                    >
                      {isCurToday && (
                        <span className="absolute top-3 right-3 text-[8px] bg-sage text-white font-mono uppercase tracking-wider px-1.5 py-0.5 rounded font-black">
                          TODAY
                        </span>
                      )}
                      
                      <div>
                        <div className="font-serif font-black text-sm text-[#2d2a26] flex items-center gap-1.5">
                          {day}
                        </div>
                        
                        {/* Workout Split focused label */}
                        <div className="text-[10px] font-mono py-1 rounded-md text-stone-600 font-bold mt-1 max-w-full truncate">
                          Split: <span className="text-sage-dark font-extrabold">{dayWorkout && dayWorkout.focus && dayWorkout.focus.toLowerCase() !== 'rest' ? `🏋️ ${dayWorkout.focus}` : '🧘 Rest'}</span>
                        </div>

                        {/* Sample core list */}
                        <div className="mt-2 space-y-1 overflow-hidden h-[90px] text-ellipsis">
                          {dayEvents.slice(0, 4).map(e => (
                            <div key={e.id} className="text-[9px] flex items-center gap-1 text-stone-500 font-semibold truncate leading-none">
                              <span className={e.completed ? 'line-through text-stone-400' : ''}>• {e.time} {e.label}</span>
                            </div>
                          ))}
                          {dayEvents.length > 4 && (
                            <div className="text-[8px] text-stone-400 font-bold italic">
                              + {dayEvents.length - 4} more slots...
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Day Stats Footer */}
                      <div className="border-t border-stone-200/50 pt-2 flex items-center justify-between mt-2">
                        <div className="text-[8px] font-mono font-bold text-stone-400">
                          COMPLETED: {dayEvents.filter(e => e.completed).length}/{dayEvents.length}
                        </div>
                        <span className="text-[9px] font-black text-sage flex items-center gap-0.5">
                          Jump Day <ArrowRight className="w-2.5 h-2.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ACTIVE DAY CHRONOLOGICAL TIMELINE EVENTS FILTERED ROUTINE */
            <div className="bg-white border border-clay rounded-[28px] p-6 md:p-8 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-clay/50 mb-6">
                <div>
                  <h3 className="font-serif font-black text-xl tracking-tight flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-sage" />
                    {selectedDayTab}'s Holistic Schedule
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 mt-1 text-xs text-stone-400 font-bold uppercase tracking-wider font-mono">
                    <span>Routine: <span className="text-sage-dark underline">{activeWorkoutLabelText}</span></span>
                    <span className="hidden md:inline text-stone-200">•</span>
                    <span>Ticked: {activeEvents.filter((e) => e.completed).length} / {activeEvents.length} items</span>
                  </div>
                </div>

                {/* Checklist Mode vs Edit Mode segmented controls */}
                <div className="bg-stone-50 rounded-xl p-1 flex items-center border border-clay/55 self-start sm:self-auto shrink-0 select-none">
                  <button
                    id="checkbox_mode_tab"
                    type="button"
                    onClick={() => {
                      setIsEditMode(false);
                      setEditingEventId(null);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer outline-none ${
                      !isEditMode
                        ? 'bg-white text-sage-dark shadow-xs border border-clay/40 font-extrabold'
                        : 'text-stone-500 hover:text-stone-850'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
                    Checklist
                  </button>
                  <button
                    id="edit_mode_tab"
                    type="button"
                    onClick={() => setIsEditMode(true)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer outline-none ${
                      isEditMode
                        ? 'bg-white text-sage-dark shadow-xs border border-clay/40 font-extrabold'
                        : 'text-stone-500 hover:text-stone-850'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-sage" />
                    Edit & Reorder
                  </button>
                </div>
              </div>

              {/* Day Timeline progress line tree */}
              {activeEvents.length === 0 ? (
                <div className="text-center py-12 bg-stone-50/50 rounded-2xl border border-dashed border-clay">
                  <p className="text-stone-400 text-xs font-semibold">No slated items mapped for this day. Fill the builder below!</p>
                </div>
              ) : (
                <div className={isEditMode ? "relative border-l border-clay ml-4 pl-6 space-y-4 py-2" : "grid grid-cols-1 gap-2.5 py-1"}>
                  <AnimatePresence initial={false}>
                    {activeEvents.map((event, index) => {
                      let badgeColor = 'bg-stone-50 text-stone-500';
                      let icon = '🥗';
                      if (event.type === 'sleep') {
                        badgeColor = 'bg-[#efebe3] text-stone-850 border-clay/60';
                        icon = '🌙';
                      } else if (event.type === 'hydration') {
                        badgeColor = 'bg-emerald-50 text-emerald-800 border-emerald-100';
                        icon = '💧';
                      } else if (event.type === 'workout') {
                        badgeColor = 'bg-amber-50 text-amber-800 border-amber-100';
                        icon = '🏋️';
                      } else if (event.type === 'hygiene') {
                        badgeColor = 'bg-sky-50 text-sky-800 border-sky-100';
                        icon = '✨';
                      }

                      const isEditing = editingEventId === event.id;
                      const isDraggedOver = dragOverIndex === index;

                      if (isEditMode) {
                        /* EDIT & REORDER MODE MODULE RENDERS */
                        return (
                          <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            draggable={!isEditing}
                            onDragStart={(e) => {
                              setDraggedIndex(index);
                              e.dataTransfer.effectAllowed = "move";
                            }}
                            onDragOver={(e) => {
                              e.preventDefault();
                              if (dragOverIndex !== index) setDragOverIndex(index);
                            }}
                            onDragEnd={() => {
                              setDraggedIndex(null);
                              setDragOverIndex(null);
                            }}
                            onDrop={(e) => {
                              e.preventDefault();
                              if (draggedIndex !== null && draggedIndex !== index) {
                                handleReorder(draggedIndex, index);
                              }
                              setDraggedIndex(null);
                              setDragOverIndex(null);
                            }}
                            className={`relative flex flex-col md:flex-row md:items-center justify-between p-4 rounded-2xl border font-medium transition-all duration-300 ${
                              isDraggedOver ? 'border-sage border-2 bg-sage/5 scale-[1.01]' : 'bg-white border-clay hover:border-sage'
                            } ${draggedIndex === index ? 'opacity-40 bg-stone-150' : ''}`}
                          >
                            {/* Vertical Progress node dots */}
                            <div className="absolute -left-[31px] top-6 w-4 h-4 rounded-full border-2 bg-white border-clay ring-2 ring-sand" />

                            <div className="flex items-start md:items-center space-x-3.5 flex-1 min-w-0 pr-2">
                              {/* Grab handles gripper */}
                              <div className="text-stone-300 hover:text-stone-600 cursor-grab active:cursor-grabbing p-1 shrink-0 select-none">
                                <GripVertical className="w-4 h-4" />
                              </div>

                              {/* Icon block badge */}
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base border shadow-xs shrink-0 ${badgeColor}`}>
                                <span>{icon}</span>
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {isEditing ? (
                                    /* Inline Time Editor Picker with AM/PM Support */
                                    <div className="flex items-center gap-1.5 bg-stone-50 p-1 border border-clay rounded-2xl scale-[0.9] origin-left z-20">
                                      <ElegantTimePicker
                                        value={editingEventTime}
                                        onChange={(nt) => setEditingEventTime(nt)}
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleSaveEventTime(event.id, editingEventTime)}
                                        className="p-1 px-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition cursor-pointer"
                                      >
                                        ✓ Save
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setEditingEventId(null)}
                                        className="p-1 px-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-[10px] font-black uppercase tracking-wider transition cursor-pointer"
                                      >
                                        ✗ Cancel
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingEventId(event.id);
                                        setEditingEventTime(event.time);
                                      }}
                                      className={`text-[10px] sm:text-[11px] font-mono leading-none px-2 py-0.5 rounded font-black border border-clay/40 transition hover:bg-stone-100 flex items-center gap-1 cursor-pointer ${badgeColor}`}
                                      title="Edit slot time"
                                    >
                                      <span>{event.time}</span>
                                      <Edit2 className="w-2.5 h-2.5 opacity-40 hover:opacity-100 text-stone-400" />
                                    </button>
                                  )}
                                  <span className="text-[9px] text-stone-400 font-black font-mono uppercase bg-stone-100/60 border border-stone-200/20 px-1 rounded">
                                    {event.type}
                                  </span>
                                </div>
                                
                                <p className="text-xs sm:text-sm text-[#2d2a26] mt-1 pr-2 leading-relaxed font-semibold">
                                  {event.label}
                                </p>

                                {/* Swap recipe inline for meals block */}
                                {event.type === 'meal' && (
                                  <div className="mt-2.5 flex items-center gap-1.5">
                                    <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wide">Swap recipe:</span>
                                    <select
                                      id={`inline_meal_swap_${event.id}`}
                                      value={event.relatedId || ''}
                                      onChange={(e) => handleSwapMealRecipe(event.id, e.target.value)}
                                      className="bg-stone-50 border border-clay rounded-xl px-2.5 py-1 text-[11px] text-[#2d2a26] font-medium outline-none max-w-xs cursor-pointer focus:ring-1 focus:ring-sage"
                                    >
                                      <option value="">-- Swap Recipe --</option>
                                      {recipes.map((r) => (
                                        <option key={r.id} value={r.id}>
                                          {r.name}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Action Controllers */}
                            <div className="flex items-center space-x-2 mt-3 md:mt-0 self-end md:self-auto uppercase font-black tracking-wide text-[9px]">
                              {/* Quick Move Arrows */}
                              <div className="flex gap-1 mr-1">
                                <button
                                  type="button"
                                  onClick={() => handleReorder(index, index - 1)}
                                  disabled={index === 0}
                                  className="p-1 border border-clay bg-white hover:bg-stone-50 disabled:opacity-30 rounded-lg text-stone-500 cursor-pointer"
                                  title="Move Up"
                                >
                                  <ChevronUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleReorder(index, index + 1)}
                                  disabled={index === activeEvents.length - 1}
                                  className="p-1 border border-clay bg-white hover:bg-stone-50 disabled:opacity-30 rounded-lg text-stone-500 cursor-pointer"
                                  title="Move Down"
                                >
                                  <ChevronDown className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <button
                                id={`delete_event_btn_${event.id}`}
                                type="button"
                                onClick={() => handleDeleteEvent(event.id)}
                                className="p-1.5 rounded-lg border border-clay hover:border-red-300 text-stone-400 hover:text-red-500 transition cursor-pointer"
                                title="Delete timeline event"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </motion.div>
                        );
                      } else {
                        /* COMPACT SHRUNK CHECKLIST VIEW */
                        const isWorkoutType = event.type === 'workout';
                        return (
                          <motion.div
                            key={event.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => {
                              if (isWorkoutType) {
                                // Find corresponding workout day for this event's day
                                const targetDayName = event.dayOfWeek || selectedDayTab;
                                const matchDayPlan = workoutPlan?.days.find(d => d.dayOfWeek === targetDayName);
                                if (matchDayPlan && matchDayPlan.exercises && matchDayPlan.exercises.length > 0) {
                                  if (setDirectWorkoutDay) setDirectWorkoutDay(matchDayPlan);
                                  if (setActiveTab) setActiveTab('workout');
                                } else {
                                  if (setActiveTab) setActiveTab('workout');
                                }
                              } else {
                                handleToggleEvent(event.id);
                              }
                            }}
                            className={`flex items-center justify-between py-2.5 px-3.5 rounded-xl border font-medium cursor-pointer transition-all duration-200 select-none ${
                              isWorkoutType
                                ? 'bg-emerald-50/20 hover:bg-emerald-50/50 border-emerald-200/60 hover:border-emerald-600/50 hover:shadow-2xs text-[#1e3d22]'
                                : event.completed
                                ? 'bg-stone-50/40 border-stone-150/40 opacity-45'
                                : 'bg-[#faf9f6]/40 hover:bg-[#efebe3]/30 border-clay/60 hover:border-sage/40 hover:shadow-2xs'
                            }`}
                          >
                            <div className="flex items-center space-x-3.5 flex-1 min-w-0">
                              {/* Simulated circle checkbox indicator */}
                              <button
                                id={`checklist_toggle_${event.id}`}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation(); // Avoid triggering parent block navigation click!
                                  handleToggleEvent(event.id);
                                }}
                                className="focus:outline-none shrink-0"
                              >
                                {event.completed ? (
                                  <div className="w-5 h-5 rounded-full bg-sage flex items-center justify-center text-white mr-0.5 shadow-2xs">
                                    <Check className="w-3 h-3 stroke-[3]" />
                                  </div>
                                ) : (
                                  <div className="w-5 h-5 rounded-full border border-clay hover:border-sage bg-white mr-0.5 shadow-2xs" />
                                )}
                              </button>

                              {/* Event Chronological Time Display */}
                              <span className="font-mono text-xs font-black text-stone-500 shrink-0 select-none bg-stone-100/70 border border-stone-200/10 px-1.5 py-0.5 rounded">
                                {event.time}
                              </span>

                              {/* Tiny Icon */}
                              <span className="text-sm shrink-0 select-none leading-none mr-0.5">{icon}</span>

                              {/* Compact descriptive label string */}
                              <p className={`text-xs text-[#2d2a26] truncate leading-none ${
                                event.completed ? 'line-through text-stone-400 font-medium' : 'font-semibold text-[#423f3a]'
                              }`}>
                                {event.label}
                              </p>

                              {/* Dynamic visual badge indicating workout portal access */}
                              {isWorkoutType && (
                                <span className="text-[9px] font-black tracking-wider text-emerald-800 bg-emerald-100/60 border border-emerald-200 px-1.5 py-0.5 rounded-lg flex items-center gap-1 shrink-0 animate-pulse select-none">
                                  <span>ROOM</span>
                                  <ArrowRight className="w-2.5 h-2.5" />
                                </span>
                              )}
                            </div>

                            {/* Event Type small badge */}
                            <div className="shrink-0 flex items-center pr-1 select-none">
                              <span className={`text-[8px] font-mono font-bold uppercase py-0.5 px-1.5 rounded-md border ${
                                event.completed 
                                  ? 'bg-stone-50 border-stone-200 text-stone-400' 
                                  : badgeColor
                              }`}>
                                {event.type}
                              </span>
                            </div>
                          </motion.div>
                        );
                      }
                    })}
                  </AnimatePresence>
                </div>
              )}

              {/* Block builder Form (Only accessible in Edit & Reorder mode) */}
              {isEditMode && (
                <form onSubmit={handleAddCustomEvent} className="mt-8 pt-6 border-t border-clay/50 space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-wider text-sage flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Fast Slated Schedule Add
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    {/* Event Type */}
                    <div>
                      <label className="block text-[9px] uppercase font-black text-stone-400 mb-1">Block Type</label>
                      <select
                        id="new_event_type_select"
                        value={customEventType}
                        onChange={(e) => setCustomEventType(e.target.value as any)}
                        className="w-full bg-stone-50 border border-clay rounded-xl px-2 py-2 text-xs text-[#2d2a26] font-medium focus:ring-1 focus:ring-sage outline-none"
                      >
                        <option value="meal">🥗 Vegan Meal</option>
                        <option value="workout">🏋️ Fitness Workout</option>
                        <option value="hygiene">✨ Enamel swish/brush</option>
                        <option value="hydration">💧 Hydrate cue</option>
                      </select>
                    </div>

                    {/* Target Day */}
                    <div>
                      <label className="block text-[9px] uppercase font-black text-stone-400 mb-1">Target Day</label>
                      <select
                        id="new_event_day_select"
                        value={customEventDay}
                        onChange={(e) => setCustomEventDay(e.target.value)}
                        className="w-full bg-stone-50 border border-clay rounded-xl px-2 py-2 text-xs text-[#2d2a26] font-medium focus:ring-1 focus:ring-sage outline-none"
                      >
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>

                    {/* Time */}
                    <div>
                      <label className="block text-[9px] uppercase font-black text-stone-400 mb-1 flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" /> Time Block
                      </label>
                      <ElegantTimePicker
                        id="new_event_time_input"
                        value={customEventTime}
                        onChange={(newTime) => setCustomEventTime(newTime)}
                      />
                    </div>

                    {/* Title or Recipe */}
                    <div>
                      <label className="block text-[9px] uppercase font-black text-stone-400 mb-1">
                        {customEventType === 'meal' ? 'Cookbook Recipe link' : 'Block Detail Title'}
                      </label>

                      {customEventType === 'meal' ? (
                        <select
                          id="new_event_recipe_select"
                          value={selectedMealRecipeId}
                          onChange={(e) => {
                            setSelectedMealRecipeId(e.target.value);
                            const matched = recipes.find((r) => r.id === e.target.value);
                            setCustomEventName(matched ? `Meal: ${matched.name}` : '');
                          }}
                          className="w-full bg-stone-50 border border-clay rounded-xl px-2 py-2 text-xs text-stone-700 focus:ring-1 focus:ring-sage outline-none"
                        >
                          <option value="">-- Choose Recipe --</option>
                          {recipes.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.name} {r.name === 'Iron Multiplier Citrus Salad' ? '🍋 (Citric!)' : ''}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id="new_event_title_input"
                          type="text"
                          placeholder="e.g. Chest Workout, Scrape Tongue, etc."
                          value={customEventName}
                          onChange={(e) => setCustomEventName(e.target.value)}
                          className="w-full bg-stone-50 border border-clay rounded-xl px-3 py-2 text-xs text-stone-850 focus:ring-1 focus:ring-sage outline-none font-medium"
                        />
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      id="add_event_submit_btn"
                      type="submit"
                      disabled={customEventType !== 'meal' && !customEventName}
                      className="bg-sage hover:bg-sage-dark disabled:opacity-50 text-white text-xs font-black uppercase tracking-wider py-2.5 px-6 rounded-xl transition shadow-xs w-full md:w-auto cursor-pointer"
                    >
                      Schedule Block
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
