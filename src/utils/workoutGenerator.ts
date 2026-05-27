/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Exercise, WorkoutDay, WorkoutPlan } from '../types';
import { EXERCISES } from '../data/exercises';

/**
 * Filter exercises appropriate for the user's available equipment.
 * 'bodyweight' user -> can only do bodyweight exercises.
 * 'dumbbells' user -> can do dumbbells + bodyweight.
 * 'full_gym' user -> can do anything (full_gym + dumbbells + bodyweight).
 */
export function getFilteredExercises(equipment: 'bodyweight' | 'dumbbells' | 'full_gym'): Exercise[] {
  return EXERCISES.filter((ex) => {
    if (equipment === 'bodyweight') {
      return ex.equipmentNeeded === 'bodyweight';
    } else if (equipment === 'dumbbells') {
      return ex.equipmentNeeded === 'bodyweight' || ex.equipmentNeeded === 'dumbbells';
    } else {
      return true; // full gym has access to all
    }
  });
}

/**
 * Generates a complete, tailored 7-day fitness split.
 */
export function generateWorkoutPlan(
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced',
  equipment: 'bodyweight' | 'dumbbells' | 'full_gym',
  restDays: string[] = ['Wednesday', 'Sunday'],
  customDailyMuscles?: Record<string, string[]>
): WorkoutPlan {
  const allowed = getFilteredExercises(equipment);
  const days: WorkoutDay[] = [];

  // Determine weekdays
  const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // Identify active days of the week in chronological order
  const activeDays = weekdays.filter((d) => !restDays.includes(d));
  const activeCount = activeDays.length;

  // Distribute focuses across active days
  let focuses: string[] = [];
  if (activeCount === 1) {
    focuses = ['Full Body Strength & Cardio Endurance'];
  } else if (activeCount === 2) {
    focuses = ['Upper Body Strength & Cardio', 'Lower Body Strength & Core'];
  } else if (activeCount === 3) {
    focuses = ['Push & Upper Body', 'Legs & Core Strength', 'Pull & Aerobic Conditioning'];
  } else if (activeCount === 4) {
    focuses = [
      'Push Focus (Chest/Triceps)',
      'Legs & Core Strength',
      'Pull Focus (Back/Biceps)',
      'Aerobic Cardio Endurance'
    ];
  } else if (activeCount === 5) {
    focuses = [
      'Push Focus (Chest/Triceps)',
      'Legs & Core Strength',
      'Pull Focus (Back/Biceps)',
      'Shoulders, Arms & Conditioning',
      'Outdoor Cardio Endurance'
    ];
  } else if (activeCount === 6) {
    focuses = [
      'Push Focus (Chest/Triceps)',
      'Legs & Core Strength',
      'Pull Focus (Back/Biceps)',
      'Shoulders, Arms Focus',
      'Cardio Fit Endurance',
      'Core & Cardio Balance'
    ];
  } else if (activeCount === 7) {
    focuses = [
      'Push Focus (Chest/Triceps)',
      'Legs Strength Volume',
      'Pull Focus (Back/Biceps)',
      'Arms & Shoulders',
      'Cardio Fit Endurance',
      'Legs & Core Strength',
      'Active Full Body Core'
    ];
  }

  // Map each day to its focus
  const dayFocusMap: Record<string, string> = {};
  weekdays.forEach((day) => {
    if (restDays.includes(day)) {
      dayFocusMap[day] = 'Rest & Recover';
    } else {
      const idx = activeDays.indexOf(day);
      dayFocusMap[day] = focuses[idx] || 'Active Conditioning';
    }
  });

  // Sets multiplier and reps modifier
  let setsMultiplier = fitnessLevel === 'beginner' ? 2 : fitnessLevel === 'intermediate' ? 3 : 4;
  const repsFactor = fitnessLevel === 'beginner' ? 0.9 : fitnessLevel === 'intermediate' ? 1.0 : 1.15;

  weekdays.forEach((dayName) => {
    let focus = dayFocusMap[dayName];
    const customMusclesList = customDailyMuscles?.[dayName];
    if (customMusclesList && customMusclesList.length > 0 && !restDays.includes(dayName)) {
      focus = `${customMusclesList.map(m => m.charAt(0).toUpperCase() + m.slice(1)).join(' & ')} Focus`;
    }
    const dayExs: { exerciseId: string; sets: number; reps: number }[] = [];

    if (focus !== 'Rest & Recover') {
      if (customMusclesList && customMusclesList.length > 0) {
        // Build customized exercises list
        customMusclesList.forEach((muscle) => {
          const matches = allowed.filter((e) => e.primaryMuscle === muscle.toLowerCase() || (muscle.toLowerCase() === 'cardio' && e.isAerobic));
          if (matches.length > 0) {
            // Add first match
            dayExs.push({
              exerciseId: matches[0].id,
              sets: setsMultiplier,
              reps: Math.round(matches[0].defaultReps * repsFactor)
            });
            // Multi-exercise expansion if they selected few muscles on active day
            if (customMusclesList.length === 1 && matches.length > 1) {
              dayExs.push({
                exerciseId: matches[1].id,
                sets: setsMultiplier,
                reps: Math.round(matches[1].defaultReps * repsFactor)
              });
              if (matches.length > 2) {
                dayExs.push({
                  exerciseId: matches[2].id,
                  sets: Math.max(2, setsMultiplier - 1),
                  reps: Math.round(matches[2].defaultReps * repsFactor)
                });
              }
            } else if (customMusclesList.length === 2 && matches.length > 1) {
              dayExs.push({
                exerciseId: matches[1].id,
                sets: Math.max(2, setsMultiplier - 1),
                reps: Math.round(matches[1].defaultReps * repsFactor)
              });
            }
          }
        });
      } else {
        // Fallback to standard focuses
        const chestEx = allowed.find((e) => e.primaryMuscle === 'chest') || allowed[0];
        const backEx = allowed.find((e) => e.primaryMuscle === 'back') || allowed[1];
        const legEx = allowed.find((e) => e.primaryMuscle === 'legs') || allowed[2];
        const shoulderEx = allowed.find((e) => e.primaryMuscle === 'shoulders') || allowed[0];
        const armEx = allowed.find((e) => e.primaryMuscle === 'arms') || allowed[1];
        const coreEx = allowed.find((e) => e.primaryMuscle === 'core') || allowed[2];
        const cardioEx = allowed.find((e) => e.primaryMuscle === 'cardio' || e.isAerobic) || allowed[3];

        if (focus.includes('Push') || focus.includes('Upper Body')) {
          if (chestEx) dayExs.push({ exerciseId: chestEx.id, sets: setsMultiplier, reps: Math.round(chestEx.defaultReps * repsFactor) });
          if (shoulderEx) dayExs.push({ exerciseId: shoulderEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(shoulderEx.defaultReps * repsFactor) });
          if ((focus.includes('Triceps') || focus.includes('Arms')) && armEx) {
            dayExs.push({ exerciseId: armEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(armEx.defaultReps * repsFactor) });
          }
        } else if (focus.includes('Pull')) {
          if (backEx) dayExs.push({ exerciseId: backEx.id, sets: setsMultiplier, reps: Math.round(backEx.defaultReps * repsFactor) });
          if (coreEx) dayExs.push({ exerciseId: coreEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(coreEx.defaultReps * repsFactor) });
          if ((focus.includes('Biceps') || focus.includes('Arms')) && armEx) {
            dayExs.push({ exerciseId: armEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(armEx.defaultReps * repsFactor) });
          }
        } else if (focus.includes('Legs')) {
          if (legEx) dayExs.push({ exerciseId: legEx.id, sets: setsMultiplier, reps: Math.round(legEx.defaultReps * repsFactor) });
          if (coreEx) dayExs.push({ exerciseId: coreEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(coreEx.defaultReps * repsFactor) });
        } else if (focus.includes('Cardio') || focus.includes('Aerobic') || focus.includes('Conditioning')) {
          if (cardioEx) dayExs.push({ exerciseId: cardioEx.id, sets: 1, reps: cardioEx.defaultReps });
          if (coreEx) dayExs.push({ exerciseId: coreEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(coreEx.defaultReps * repsFactor) });
        } else if (focus.includes('Arms') || focus.includes('Shoulders')) {
          if (shoulderEx) dayExs.push({ exerciseId: shoulderEx.id, sets: setsMultiplier, reps: Math.round(shoulderEx.defaultReps * repsFactor) });
          if (armEx) dayExs.push({ exerciseId: armEx.id, sets: setsMultiplier, reps: Math.round(armEx.defaultReps * repsFactor) });
        } else if (focus.includes('Full Body')) {
          if (chestEx) dayExs.push({ exerciseId: chestEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(chestEx.defaultReps * repsFactor) });
          if (backEx) dayExs.push({ exerciseId: backEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(backEx.defaultReps * repsFactor) });
          if (legEx) dayExs.push({ exerciseId: legEx.id, sets: Math.max(2, setsMultiplier - 1), reps: Math.round(legEx.defaultReps * repsFactor) });
        } else {
          if (coreEx) dayExs.push({ exerciseId: coreEx.id, sets: setsMultiplier, reps: Math.round(coreEx.defaultReps * repsFactor) });
          if (cardioEx) dayExs.push({ exerciseId: cardioEx.id, sets: 1, reps: cardioEx.defaultReps });
        }
      }
    }

    days.push({
      dayOfWeek: dayName,
      focus: dayExs.length > 0 ? focus : 'Rest & Recover',
      exercises: dayExs,
      completed: false
    });
  });

  // Ensure AT LEAST one active day has a cardio exercise to pass validator
  let hasCardioFlag = false;
  days.forEach((day) => {
    day.exercises.forEach((ex) => {
      const actual = allowed.find((e) => e.id === ex.exerciseId);
      if (actual && (actual.isAerobic || actual.primaryMuscle === 'cardio')) {
        hasCardioFlag = true;
      }
    });
  });

  if (!hasCardioFlag) {
    const firstActiveDay = days.find((d) => d.exercises.length > 0);
    if (firstActiveDay) {
      const cardioEx = allowed.find((e) => e.primaryMuscle === 'cardio' || e.isAerobic) || allowed[0];
      if (cardioEx) {
        firstActiveDay.exercises.push({ exerciseId: cardioEx.id, sets: 1, reps: cardioEx.defaultReps });
      }
    }
  }

  // To prevent Chest vs Back pull imbalance
  let chestSetsCount = 0;
  let backSetsCount = 0;
  days.forEach((day) => {
    day.exercises.forEach((ex) => {
      const actual = allowed.find((e) => e.id === ex.exerciseId);
      if (actual?.primaryMuscle === 'chest') chestSetsCount += ex.sets;
      if (actual?.primaryMuscle === 'back') backSetsCount += ex.sets;
    });
  });

  if (chestSetsCount >= 12 && backSetsCount < 4) {
    days.forEach((day) => {
      if (day.exercises.length > 0 && (day.focus.includes('Pull') || day.focus.includes('Full Body'))) {
        const backEx = allowed.find((e) => e.primaryMuscle === 'back');
        if (backEx) {
          const exItem = day.exercises.find((e) => e.exerciseId === backEx.id);
          if (exItem) {
            exItem.sets = Math.max(exItem.sets, 4);
          } else {
            day.exercises.push({ exerciseId: backEx.id, sets: 4, reps: backEx.defaultReps });
          }
        }
      }
    });
  }

  return {
    id: `plan_${Date.now()}`,
    generatedDate: new Date().toISOString().split('T')[0],
    days,
    userFitnessLevel: fitnessLevel,
    userEquipment: equipment,
    restDays
  };
}

/**
 * Validates a modified workout plan, providing warning alerts and health counseling.
 */
export function validateWorkoutPlan(plan: WorkoutPlan): {
  isValid: boolean;
  warnings: { id: string; category: string; message: string; severity: 'warning' | 'info' | 'critical' }[];
  muscleVolume: { [key: string]: number }; // total sets targeting muscles
} {
  const warnings: { id: string; category: string; message: string; severity: 'warning' | 'info' | 'critical' }[] = [];
  const muscleVolume: { [key: string]: number } = {
    chest: 0,
    back: 0,
    legs: 0,
    shoulders: 0,
    arms: 0,
    core: 0,
    'full-body': 0,
    cardio: 0
  };

  let hasCardioDay = false;
  let totalSets = 0;

  // Track muscle group sets
  plan.days.forEach((day, index) => {
    day.exercises.forEach((exItem) => {
      const actualEx = EXERCISES.find((e) => e.id === exItem.exerciseId);
      if (!actualEx) return;

      const muscle = actualEx.primaryMuscle;
      muscleVolume[muscle] = (muscleVolume[muscle] || 0) + exItem.sets;
      totalSets += exItem.sets;

      if (actualEx.isAerobic || actualEx.primaryMuscle === 'cardio') {
        hasCardioDay = true;
      }
    });

    // Check Back-to-Back Legs
    if (index < plan.days.length - 1) {
      const nextDay = plan.days[index + 1];

      const targetsLegsToday = day.exercises.some((item) => {
        const ax = EXERCISES.find((e) => e.id === item.exerciseId);
        return ax?.primaryMuscle === 'legs';
      });

      const targetsLegsTomorrow = nextDay.exercises.some((item) => {
        const ax = EXERCISES.find((e) => e.id === item.exerciseId);
        return ax?.primaryMuscle === 'legs';
      });

      if (targetsLegsToday && targetsLegsTomorrow) {
        warnings.push({
          id: `b2b_legs_${index}`,
          category: 'Recovery',
          message: `Back-to-back Leg Days detected on ${day.dayOfWeek} and ${nextDay.dayOfWeek}! High-tension leg work requires 48 hours to fully synthesise proteins and avoid tendon micro-tears. Consider swapping.`,
          severity: 'warning'
        });
      }
    }
  });

  // Check cardio
  if (!hasCardioDay || (muscleVolume['cardio'] || 0) === 0) {
    warnings.push({
      id: 'no_cardio',
      category: 'Heart Health',
      message: 'Warning: No aerobic workouts are currently scheduled. Cardiorespiratory health is vital for plant-powered athletes to sustain capillary growth and nutrient transport to active muscles.',
      severity: 'warning'
    });
  }

  // Volume Symmetries checks: High Chest vs Low Back
  const chestSets = muscleVolume['chest'] || 0;
  const backSets = muscleVolume['back'] || 0;
  if (chestSets >= 12 && backSets < 4) {
    warnings.push({
      id: 'chest_back_imbalance',
      category: 'Biomechanics',
      message: `Your training split has high chest volume (${chestSets} sets) but low back volume (${backSets} sets). This imbalance pulling on the scapula can lead to internal humeral rotation and poor chest-forward posture. Add Deadhang Pull-ups or Dumbbell Rows!`,
      severity: 'warning'
    });
  }

  // Extreme Low volume
  if (totalSets > 0 && totalSets < 4) {
    warnings.push({
      id: 'low_volume',
      category: 'Stimulus',
      message: 'Extremely Low Volume: Your entire weekly split has less than 4 active sets. This is insufficient to stimulate vegan muscle synthesis or maintain standard bone mineral density.',
      severity: 'info'
    });
  }

  // Overtraining Volume check for beginner level
  if (plan.userFitnessLevel === 'beginner' && totalSets > 35) {
    warnings.push({
      id: 'beginner_overtraining',
      category: 'Overtraining',
      message: `Warning: You have scheduled ${totalSets} total sets, which is extremely high for Beginner level. To prevent systemic neural fatigue and muscle breakdown, aim for 15-25 sets maximum per week.`,
      severity: 'critical'
    });
  }

  return {
    isValid: warnings.length === 0,
    warnings,
    muscleVolume
  };
}
