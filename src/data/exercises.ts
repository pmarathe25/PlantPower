/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Exercise } from '../types';

export const EXERCISES: Exercise[] = [
  {
    id: 'ex_pushups',
    name: 'Standard Push-ups',
    description: 'Place hands shoulder-width apart, keep body flat. Lower chest to floor and push up with robust core stability.',
    primaryMuscle: 'chest',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 12,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'None (Floor)',
    targetMusclesDetailed: ['Pectoralis Major', 'Anterior Deltoid', 'Triceps Brachii', 'Serratus Anterior'],
    detailedSteps: [
      'Begin in a high plank position with your hands slightly wider than shoulder-width apart.',
      'Maintain a neutral spine, bracing your glutes and core to keep your body in a straight line from head to heels.',
      'Lower your body by bending your elbows at a 45-degree angle until your chest nearly touches the floor.',
      'Push through your palms to return to the starting position, maintaining full body alignment.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower yourself slowly over a 2-3 second count to maximize mechanical tension.',
      'Concentric Phase: Push up explosively, driving away from the floor.',
      'Postural Cue: Never let your lower back sag. Keep your core locked like a hollow-body hold.'
    ]
  },
  {
    id: 'ex_pullups',
    name: 'Deadhang Pull-ups',
    description: 'Hang from a bar, pack your shoulder blades downward, and pull your upper chest to the bar with zero body swing.',
    primaryMuscle: 'back',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 8,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'Pull-up Bar',
    targetMusclesDetailed: ['Latissimus Dorsi', 'Teres Major', 'Rhomboids', 'Middle/Lower Trapezius', 'Biceps Brachii'],
    detailedSteps: [
      'Grip the pull-up bar with an overhand grip, slightly wider than shoulder-width apart.',
      'Hang with fully extended arms, entering a complete "deadhang" state.',
      'Initiate the movement by depressing and retracting your shoulder blades ("packing" the shoulders).',
      'Pull your weight upward by driving your elbows down toward your hips, bringing your upper chest to the bar.',
      'Pause briefly, then lower your body back to a deadhang with a fully controlled tempo.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Take 3 solid seconds to lower yourself back down to the deadhang. This is where back muscle fibers are heavily developed.',
      'Concentric Phase: Pull up explosively without kicking or using momentum (no "kipping").',
      'Breathing: Exhale on the way up, inhale on the controlled descent.'
    ]
  },
  {
    id: 'ex_squats',
    name: 'Bodyweight Squats',
    description: 'Stand shoulder-width apart, lower hips well below parallel while keeping your heels flat and back beautifully straight.',
    primaryMuscle: 'legs',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 4,
    defaultReps: 15,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'None',
    targetMusclesDetailed: ['Quadriceps Femoris', 'Gluteus Maximus', 'Adductor Magnus', 'Soleus / Gastrocnemius', 'Hamstrings'],
    detailedSteps: [
      'Stand with feet shoulder-width apart, toes pointed slightly outward (approx. 10-15 degrees).',
      'Brace your core and keep your head chest-high, looking forward.',
      'Hinge at your hips and bend your knees to sit back, as if descending into a chair.',
      'Go down until your thighs go below parallel to the floor, ensuring heels remain glued to the ground.',
      'Drive upwards through your mid-foot/heels to stand back up, squeezing your glutes at the top.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower your weight over a slow, deliberate 3-second cycle.',
      'Concentric Phase: Drive up with high velocity but keep knees tracking directly in line with your toes (avoid collapsing inward).',
      'Knee Cue: Actively push your knees outward against an imaginary band during both descent and ascent.'
    ]
  },
  {
    id: 'ex_plank',
    name: 'Elbow Plank',
    description: 'Support bodyweight on forearms and toes, bracing the deep core to maintain a rigid, unyielding horizontal cylinder.',
    primaryMuscle: 'core',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 60,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'None (Floor / Mat)',
    targetMusclesDetailed: ['Rectus Abdominis', 'Transverse Abdominis', 'Internal & External Obliques', 'Gluteus Medius', 'Quadriceps'],
    detailedSteps: [
      'Place forearms on the floor, elbows aligned directly under shoulders. Forearms can be parallel or hands clasped.',
      'Extend legs straight behind you, supporting weight on your toes.',
      'Create a rigid line from your earlobes to your ankles.',
      'Squeeze your glutes, quadriceps, and abdominal muscles intensely while breathing steady, shallow breaths.'
    ],
    suggestedTechniques: [
      'Isometric Hold: Keep tension absolute. Pull your elbows toward your toes and toes toward your elbows (RKC plank variation) to multiply core activation.',
      'Breathing Cue: Do not hold your breath. Focus on slow, regular abdominal breathing while keeping the abdominal wall hard.'
    ]
  },
  {
    id: 'ex_running',
    name: 'Outdoor Running / Pace Jogging',
    description: 'Continuous outdoor running focusing on steady-state nasal breathing to supercharge your aerobic capacity.',
    primaryMuscle: 'cardio',
    equipmentNeeded: 'bodyweight',
    isAerobic: true,
    defaultSets: 1,
    defaultReps: 30,
    exerciseType: 'Cardio',
    equipmentRequired: 'Running Shoes',
    targetMusclesDetailed: ['Myocardium (Heart)', 'Soleus', 'Gastrocnemius', 'Quadriceps', 'Hamstrings', 'Glutes'],
    detailedSteps: [
      'Keep your head upright, shoulders relaxed, and gaze about 10-15 feet ahead.',
      'Land lightly on your mid-foot, avoiding heavy heel-striking.',
      'Swing arms forward and backward in a relaxed, rhythmic, linear path (not crossing the body midline).',
      'Maintain a continuous, easy jogging pace.'
    ],
    suggestedTechniques: [
      'Cardio Pace: Maintain a strictly "Zone 2" speed where you can easily keep up nasal-only breathing or recite a complete sentence.',
      'Cadence Cue: Aim for a quick, light foot strike (approx. 175-180 steps per minute) to minimize heavy joint loading.'
    ]
  },
  {
    id: 'ex_burpees',
    name: 'Exploratory Burpees',
    description: 'From standing, drop into a pushup, snap your feet back under you and leap high in one continuous heart-pounding flow.',
    primaryMuscle: 'full-body',
    equipmentNeeded: 'bodyweight',
    isAerobic: true,
    defaultSets: 4,
    defaultReps: 10,
    exerciseType: 'Bodyweight & Cardio',
    equipmentRequired: 'None',
    targetMusclesDetailed: ['Cardiovascular system', 'Pectoralis Major', 'Quadriceps', 'Glutes', 'Deltoids', 'Core stabilizers'],
    detailedSteps: [
      'Stand with feet hip-width apart.',
      'Squat down and place hands on the floor in front of you.',
      'Jump or step both feet back into a full push-up position.',
      'Perform a controlled push-up, bringing chest to touch the floor.',
      'Jump feet forward towards your hands, snapping your hips.',
      'Drive upwards into an explosive vertical jump, reaching arms to the ceiling.'
    ],
    suggestedTechniques: [
      'Fluidity: Maintain a continuous slow-to-fast rhythm without awkward pausing in the bottom transition.',
      'Soft Landings: Absorb the vertical landing softly by pressing directly into the next squat repetition.',
      'Breathing: Exhale sharply on the vertical jump to unload intra-abdominal pressure.'
    ]
  },
  {
    id: 'ex_bw_dips',
    name: 'Chest & Tricep Dips',
    description: 'Elevate your torso on parallel bars, lean slightly forward to recruit chest fibers, and lower/raise yourself with shoulder care.',
    primaryMuscle: 'arms',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 10,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'Parallel Dip Bars (or sturdy chairs)',
    targetMusclesDetailed: ['Triceps Brachii', 'Pectoralis Major (sternal head)', 'Anterior Deltoid', 'Latissimus Dorsi (stabilizing)'],
    detailedSteps: [
      'Grip the parallel bars and press yourself up to lock out your elbows.',
      'Cross your ankles behind you and flex knees slightly.',
      'Lean your torso forward about 15-20 degrees to shift focus to the chest (stay upright for pure triceps isolation).',
      'Lower your body by bending elbows until your upper arms are just parallel to the floor (about 90 degrees).',
      'Press through your palms to return to the starting position with locked-out elbows.'
    ],
    suggestedTechniques: [
      'Eccentric Control: Lower your body over a slow 3-second tempo to protect anterior shoulder tendons.',
      'Concentric Power: Push back up explosively, driving through your palms.',
      'Shoulder Protection Cue: Stop descent if you feel any pinching in the front of your shoulders; do not drop below a 90-degree elbow bend.'
    ]
  },
  {
    id: 'ex_diamond_pushups',
    name: 'Diamond Push-ups',
    description: 'Bring hands close together forming a diamond with index fingers and thumbs to heavily tax the triceps and inner chest.',
    primaryMuscle: 'arms',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 10,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'None (Floor)',
    targetMusclesDetailed: ['Triceps Brachii (lateral and long heads)', 'Pectoralis Major (inner fibers)', 'Anterior Deltoid', 'Core'],
    detailedSteps: [
      'Get into a push-up position, but bring your hands together directly under your chest.',
      'Form a triangle or diamond shape using your thumbs and index fingers.',
      'Lower your chest slowly until it contacts the back of your hands.',
      'Keep your elbows tucked tightly to your ribs throughout the motion.',
      'Press up firmly, squeezing your triceps fully at the peak.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower slowly (2-3 seconds) to maintain shoulder girdle centering.',
      'Concentric Phase: Fully lock out and squeeze your triceps for a split-second.',
      'Elbow Cue: Keep elbows tucked back! Flaring them out sideways puts excess shear force on the elbow joints.'
    ]
  },
  {
    id: 'ex_lying_leg_raises',
    name: 'Lying Leg Raises',
    description: 'Lie flat on your back and raise legs perpendicularly using your lower abs, pressing your lumbar spine firmly into the floor.',
    primaryMuscle: 'core',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 15,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'None (Floor / Mat)',
    targetMusclesDetailed: ['Rectus Abdominis (lower focus)', 'Iliopsoas (Hip Flexors)', 'Tensor Fasciae Latae', 'Transverse Abdominis'],
    detailedSteps: [
      'Lie flat on your back on a mat, legs extended straight, heels hovering slightly.',
      'Place palms flat on the floor beside your hips for stability.',
      'Actively press your lower back (lumbar spine) flat against the floor—there should be no space below your back.',
      'Keeping legs as straight as possible, lift them slowly until they are vertical (90 degrees).',
      'Lower legs back down with high control until heels hover an inch off the floor, keeping spinal flat contact.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower your legs over a highly resistant 3-4 second tempo.',
      'Concentric Phase: Raise legs back up with a focused, controlled squeeze.',
      'Lumbar Health Cue: If your lower back starts arching or peeling off the floor, do not lower your legs as far. Focus on absolute spinal contact.'
    ]
  },
  {
    id: 'ex_lunges',
    name: 'Alternating Reverse Lunges',
    description: 'Step backward into a deep, biomechanically safe split squat to target glutes and quads whilst easing knee shear stress.',
    primaryMuscle: 'legs',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 12,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'None',
    targetMusclesDetailed: ['Quadriceps Femoris', 'Gluteus Maximus', 'Hamstrings', 'Adductor Magnus', 'Core stabilizers'],
    detailedSteps: [
      'Stand tall with feet hip-width apart, posture braced.',
      'Take a large, controlled step backward with your right leg.',
      'Sink your hips straight down until your rear knee is an inch off the floor and front thigh is parallel.',
      'Your front knee should track directly over your ankle, not shooting too far forward.',
      'Push hard through your front heel to return to standing, then repeat on the opposite leg.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower your rear knee slowly (2 seconds) into a soft hover.',
      'Concentric Phase: Powerfully drive forward through your front heel, using glute and quad extension.',
      'Posterior Chain Focus: Leaning slightly forward at the torso shifts more load onto the glutes and hamstrings.'
    ]
  },
  {
    id: 'ex_calf_raises',
    name: 'Single-Leg Standing Calf Raises',
    description: 'Isolate gastrocnemius muscle fibers by lifting your heel on an elevated step for maximum ankle range of motion.',
    primaryMuscle: 'legs',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 20,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'Elevated Step or Ledge',
    targetMusclesDetailed: ['Gastrocnemius', 'Soleus', 'Tibialis Posterior'],
    detailedSteps: [
      'Stand on one foot with the ball of the foot on the edge of a step, heel dangling off.',
      'Hold a wall or steady bar lightly with one finger for balance.',
      'Lower your heel below the level of the step until you feel a deep, passive calf stretch.',
      'Drive upward through the big toe until your heel is as high as possible, standing on your tiptoes.',
      'Hold the peak contraction, then lower slowly back to the stretched position.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower slowly over 3 seconds into a full 1-second deep stretch to overcome the calf tendon elastic rebound.',
      'Peak Squeeze: Hold the contraction at the very top for 2 full seconds.',
      'Ankle Safety: Rise in a straight vertical line without letting your ankle roll outwards.'
    ]
  },
  {
    id: 'ex_chinups',
    name: 'Underhand Chin-ups',
    description: 'Use a suppinated (underhand) grip to emphasize the biceps brachii while securing a deep upper-back contraction.',
    primaryMuscle: 'back',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 8,
    exerciseType: 'Bodyweight',
    equipmentRequired: 'Pull-up Bar',
    targetMusclesDetailed: ['Biceps Brachii', 'Latissimus Dorsi', 'Teres Major', 'Brachialis', 'Lower Trapezius'],
    detailedSteps: [
      'Grip the pull-up bar with an underhand grip (palms facing you) at shoulder-width apart.',
      'Hang with fully straight arms (deadhang) and squeeze your shoulders down.',
      'Pull your elbows down and back, lifting your chest to meet the bar.',
      'Squeeze your biceps and upper back tightly at the top.',
      'Lower yourself back down with complete, steady control over 3 seconds.'
    ],
    suggestedTechniques: [
      'Biceps Tension: Control the negative! The slow eccentric underhand contraction is highly anabolic for bicep growth.',
      'Range of Motion: Go all the way down to a deadhang. Do not cheat with short, half-range repetitions.'
    ]
  },
  {
    id: 'ex_hollow_hold',
    name: 'Hollow Body Hold',
    description: 'Lie down, tilt your pelvis back, and hover your limbs in a tight banana shape to build elite gymnast-level core compressive strength.',
    primaryMuscle: 'core',
    equipmentNeeded: 'bodyweight',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 30, // seconds
    exerciseType: 'Bodyweight',
    equipmentRequired: 'None (Floor / Mat)',
    targetMusclesDetailed: ['Transverse Abdominis', 'Rectus Abdominis', 'Internal & External Obliques', 'Iliopsoas'],
    detailedSteps: [
      'Lie on your back with legs straight together and arms extended straight overhead.',
      'Engage your abdominal muscles to tilt your pelvis, flattening your lower back completely against the floor.',
      'In one motion, lift your head, shoulder blades, and extended legs a few inches off the ground.',
      'Your body should resemble a shallow banana shape. Keep arms glued to your ears.',
      'Hold this position while driving your belly button into the floor.'
    ],
    suggestedTechniques: [
      'Deep Compressive Lock: The flat lower back is non-negotiable! If your lower back arches, lift your legs higher or tuck your knees to shorten the lever.',
      'Tension: Squeeze your legs together and point your toes.'
    ]
  },
  {
    id: 'ex_db_press',
    name: 'Flat Dumbbell Bench Press',
    description: 'Lie flat on a sturdy bench and push dumbbells vertically, enjoying a greater natural range of motion than a fixed barbell.',
    primaryMuscle: 'chest',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 4,
    defaultReps: 10,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbells & Flat Bench',
    targetMusclesDetailed: ['Pectoralis Major (sternal & clavicular heads)', 'Anterior Deltoid', 'Triceps Brachii', 'Serratus Anterior'],
    detailedSteps: [
      'Sit on the edge of a flat bench with a dumbbell resting on each knee.',
      'Lie back carefully, bringing the weights to the sides of your chest with hands in a pronated (neutral-to-overhand) grip.',
      'Keep feet planted firmly on the floor and slightly squeeze your shoulder blades back into the bench padding.',
      'Press the dumbbells straight up above your chest until arms are locked out but not hyperextended.',
      'Lower the weights slowly, letting the elbows drop below the level of the bench to achieve a rich chest stretch.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower the dumbbells gently over 3 seconds to access deep muscular stretch fibers safely.',
      'Concentric Phase: Squeeze the chest muscles to drive the weights upward with speed.',
      'Joint Care Cue: Do not bang the dumbbells together at the top of the motion; keep them aligned vertically.'
    ]
  },
  {
    id: 'ex_db_row',
    name: 'Single-Arm Dumbbell Row',
    description: 'Support your knee and hand on a bench while rowing a heavy dumbbell dynamically to your hip to build a thicker upper back.',
    primaryMuscle: 'back',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 12,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbell & Flat Bench',
    targetMusclesDetailed: ['Latissimus Dorsi', 'Rhomboids', 'Rear Deltoid', 'Trapezius (middle/lower)', 'Brachialis'],
    detailedSteps: [
      'Place your left knee and left hand flat on a bench, keeping your spine parallel to the floor.',
      'Hold the dumbbell in your right hand, letting it hang straight down with a neutral grip.',
      'Pull the dumbbell upward and backward toward your lower hip, leading with your elbow.',
      'Keep your elbow tucked close to your torso; do not let it flare outwards.',
      'Squeeze your shoulder blade hard at the peak, then lower the dumbbell with complete control.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Take 2-3 seconds to stretch the latissimus dorsi at the bottom.',
      'Concentric Phase: Pull explosively, thinking of your hand as a simple hook and pulling purely from the elbow.',
      'Posture Cue: Keep your back flat and neck neutral. Avoid twisting your whole spine to lift the weight.'
    ]
  },
  {
    id: 'ex_db_goblet_squat',
    name: 'Dumbbell Goblet Squats',
    description: 'Cradle a single dumbbell vertically close to your chest, standing shoulder-width to sink into a deep squat.',
    primaryMuscle: 'legs',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 4,
    defaultReps: 12,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbell',
    targetMusclesDetailed: ['Quadriceps Femoris', 'Gluteus Maximus', 'Adductor Magnus', 'Soleus', 'Core Stabilizers'],
    detailedSteps: [
      'Hold a dumbbell vertically, cradling the top head with both thumbs and palms touching, close to your sternum.',
      'Position feet shoulder-width apart, toes turned slightly out.',
      'Inhale, pull your shoulders back, brace your core, and squat down deep.',
      'Ensure your elbows track inside your knees as you descend.',
      'Go below parallel, keeping heels flat, then drive back up to full extension.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Descend over 3 controlled seconds.',
      'Concentric Phase: Drive through your midfoot to stand up explosively.',
      'Core Cue: Holding the dumbbell in front naturally serves as an excellent counterweight, allowing you to squat deeper and keep a more upright thoracic spine.'
    ]
  },
  {
    id: 'ex_db_shoulder_press',
    name: 'Seated Dumbbell Shoulder Press',
    description: 'Sit upright, brace your lower back, and press dumbbells vertically from shoulder level to build broad deltoids.',
    primaryMuscle: 'shoulders',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 10,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbells & Vertical Back Bench',
    targetMusclesDetailed: ['Anterior Deltoid', 'Lateral Deltoid', 'Triceps Brachii', 'Supraspinatus', 'Upper Trapezius'],
    detailedSteps: [
      'Sit on a bench with back support angled very close to 90 degrees.',
      'Inhale, lift dumbbells to shoulder height, elbows bent at 90 degrees, palms facing forward or angled slightly inward.',
      'Press the dumbbells straight up overhead in a smooth arc until your arms are fully extended.',
      'Lower the weights under tight control back to the sides of your ears.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Control the downward flight over 2-3 seconds.',
      'Concentric Phase: Press up with strength, avoiding excessive arching of your lower back.',
      'Shoulder Angle: Bringing elbows 15 degrees forward into the "scapular plane" reduces joint friction and tendon impingement risk.'
    ]
  },
  {
    id: 'ex_db_curls',
    name: 'Alternating Dumbbell Hammer Curls',
    description: 'Perform curls with a neutral (thumbs up) grip to construct impressive forearm thickness and isolate the brachialis and biceps.',
    primaryMuscle: 'arms',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 12,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbells',
    targetMusclesDetailed: ['Brachioradialis (forearm)', 'Brachialis', 'Biceps Brachii (outer/long head)'],
    detailedSteps: [
      'Stand upright with a dumbbell in each hand, arms hanging at your sides, palms facing each other.',
      'Keep elbows pinned closely to your ribs.',
      'Curl the right dumbbell upward while keeping your palm facing inward (neutral grip).',
      'Squeeze your bicep and forearm at the peak, then lower slowly over 3 seconds.',
      'Repeat on the opposite arm, alternating back and forth.'
    ],
    suggestedTechniques: [
      'Eccentric Control: Lower the dumbbell slowly to prevent joint swinging.',
      'Body English Cue: Keep your shoulders entirely locked. Do not swing your lower back or hips to gain momentum.'
    ]
  },
  {
    id: 'ex_db_rdl',
    name: 'Dumbbell Romanian Deadlifts',
    description: 'Hinge at the hips and lower dumbbells down your thighs to load the glute-hamstring junction and build athletic legs.',
    primaryMuscle: 'legs',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 4,
    defaultReps: 10,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbells',
    targetMusclesDetailed: ['Hamstrings (Bicep Femoris, Semitendinosus)', 'Gluteus Maximus', 'Erector Spinae (lower back)', 'Adductor Magnus'],
    detailedSteps: [
      'Stand with feet hip-width apart, holding a dumbbell in each hand in front of your thighs.',
      'Soften your knees slightly (do not bend them into a squat; maintain a soft, semi-rigid bend).',
      'Push your hips directly backward as if trying to tap a wall behind you with your glutes.',
      'Lower the dumbbells straight down, keeping them skim-close to your shins, flat back intact.',
      'Stop when you feel a maximum stretch in your hamstrings, then squeeze glutes and pull hips forward to stand.'
    ],
    suggestedTechniques: [
      'Eccentric Stretch: Take 3 slow seconds to lower the weights, actively pushing your butt back.',
      'Hinge Mechanics: Keep your shoulder blades packed together. Never let your lower spine or upper shoulder cage round forward.'
    ]
  },
  {
    id: 'ex_db_bulgarian_squat',
    name: 'Dumbbell Bulgarian Split Squats',
    description: 'Elevate one rear foot on a bench and execute deep single-leg split squats for rapid lower-body stabilization and leg growth.',
    primaryMuscle: 'legs',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 10,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbells & Flat Bench (or sturdy chair)',
    targetMusclesDetailed: ['Quadriceps Femoris', 'Gluteus Maximus', 'Gluteus Medius', 'Hamstrings', 'Adductor Magnus'],
    detailedSteps: [
      'Stand about 2 feet in front of a bench, holding a dumbbell in each hand.',
      'Reach one foot backward and place the top of your foot flat on the bench.',
      'Inhale, brace your core, and lower your hips down until your back knee almost touches the floor.',
      'Keep your front knee aligned directly above your ankle.',
      'Drive powerfully through your front heel to return to the top position.'
    ],
    suggestedTechniques: [
      'Eccentric Control: This is a high-tension movement. Lower yourself over a full 3-second cycle.',
      'Single Leg Integrity: Focus on balancing your knee; don\'t let it toggle side-to-side. Squeeze the side glute (gluteus medius) to maintain stability.'
    ]
  },
  {
    id: 'ex_db_bent_over_row',
    name: 'Dumbbell Bent-Over Row',
    description: 'Stand in a bent-over hinge and pull two dumbbells simultaneously to your lower waste to construct middle-back thickness.',
    primaryMuscle: 'back',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 10,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbells',
    targetMusclesDetailed: ['Rhomboids', 'Latissimus Dorsi', 'Middle Trapezius', 'Rear Deltoids', 'Erector Spinae'],
    detailedSteps: [
      'Stand holding a dumbbell in each hand with feet shoulder-width apart.',
      'Hinge forward at your hips about 45 degrees, keeping your lower back perfectly flat and knees softly bent.',
      'Let the dumbbells hang straight down with palms facing each other.',
      'Row both dumbbells up together, driving your elbows back behind your ribcage.',
      'Squeeze your upper and middle back hard at the top, then lower slowly.'
    ],
    suggestedTechniques: [
      'Spinal Control: Keep your lower back tightly locked. Do not let your lumbar spine round as you pull.',
      'Squeeze: Hold the contraction for a 1-second count at the top before releasing over 2 seconds.'
    ]
  },
  {
    id: 'ex_db_lateral_raise',
    name: 'Dumbbell Standing Side Raises',
    description: 'Raise dumbbells outwards in a controlled side arc to isolate the lateral head of your deltoids for broad athletic shoulders.',
    primaryMuscle: 'shoulders',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 15,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbells',
    targetMusclesDetailed: ['Lateral Deltoid (medial shoulder)', 'Anterior Deltoid', 'Supraspinatus', 'Upper Trapezius'],
    detailedSteps: [
      'Stand upright holding a light dumbbell in each hand in front of your thighs.',
      'Lean your torso forward very slightly (about 5-10 degrees).',
      'Keeping a slight bend in your elbows, raise your arms out to the sides in a wide arc.',
      'Lift until your elbows are at shoulder height with your pinky fingers slightly tilted up.',
      'Lower the weights back down under strict control.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower the weights over a slow 3-second count. Do not drop them.',
      'No Momentum: Do not shrug with your upper traps or swing your torso. Focus the burn entirely on the outer shoulder caps.'
    ]
  },
  {
    id: 'ex_db_skull_crusher',
    name: 'Flat Dumbbell Skull Crushers',
    description: 'Lie flat and hinge your elbows to bring dumbbells to either side of your forehead, blasting all three triceps heads.',
    primaryMuscle: 'arms',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 12,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbells & Flat Bench (or floor mat)',
    targetMusclesDetailed: ['Triceps Brachii (Long, Lateral, and Medial heads)'],
    detailedSteps: [
      'Lie flat on a bench or floor mat, holding dumbbells directly over your chest with palms facing each other.',
      'Tilt your entire arm back slightly (about 10 degrees towards your head) to maintain continuous tension on the triceps.',
      'Keeping your shoulders locked in place, bend ONLY at your elbows to lower the weights towards your ears.',
      'Stop when the dumbbells are beside your head, feeling a deep triceps stretch.',
      'Extend your elbows to press the weights back up to the starting angled position.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower the dumbbells gently (3 seconds) to protect the elbow tendons.',
      'Upper Arm Lock Cue: Keep your upper arms absolutely vertical and parallel to each other. Do not let elbows flare outwards.'
    ]
  },
  {
    id: 'ex_db_concentration_curl',
    name: 'Dumbbell Concentration Curl',
    description: 'Sit, brace your elbow inside your thigh, and curl to isolate the biceps brachii short head for a supreme bicep peak.',
    primaryMuscle: 'arms',
    equipmentNeeded: 'dumbbells',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 12,
    exerciseType: 'Dumbbell',
    equipmentRequired: 'Dumbbell & Sturdy Chair or Bench',
    targetMusclesDetailed: ['Biceps Brachii (inner focus/short head)', 'Brachialis'],
    detailedSteps: [
      'Sit on a bench, spread your legs wide, and place your feet flat on the floor.',
      'Hold a dumbbell in your right hand, resting the back of your right upper arm against the inside of your right thigh.',
      'Let the dumbbell hang down fully, keeping your left hand on your left knee for stabilization.',
      'Curl the dumbbell up towards your chest, maintaining rigid elbow-to-thigh contact.',
      'Squeeze your bicep hard at the peak of the movement, then lower with control.'
    ],
    suggestedTechniques: [
      'Pure Isolation: By locking your arm against your thigh, you remove all shoulder/back assistance.',
      'Negative: Lower slowly over 3 seconds. Let the arm fully extend at the bottom'
    ]
  },
  {
    id: 'ex_hiit',
    name: 'High Intensity Interval Training (HIIT)',
    description: 'Alternating high-energy rounds of cardiovascular exercises like high-knees and mountain climbers to skyrocket physical fat-oxidation.',
    primaryMuscle: 'cardio',
    equipmentNeeded: 'dumbbells', // can do bodyweight too
    isAerobic: true,
    defaultSets: 1,
    defaultReps: 20,
    exerciseType: 'Cardio',
    equipmentRequired: 'None',
    targetMusclesDetailed: ['Cardiovascular System', 'Full Body Skeletal Muscles'],
    detailedSteps: [
      'Perform high knees running in place, leaping from toe to toe as fast as possible for 20 seconds.',
      'Rest passively or light step for 10 seconds.',
      'Enter mountain climbers in a plank position, driving knees dynamically to high chest for 20 seconds.',
      'Rest for 10 seconds. Repeat this loop of metabolic power.'
    ],
    suggestedTechniques: [
      'Intensity: Give 100% effort on the active intervals, keeping your heart rate highly elevated.',
      'Control: Even at high speeds, maintain safe orthopedic alignment.'
    ]
  },
  {
    id: 'ex_gym_bench_press',
    name: 'Barbell Flat Bench Press',
    description: 'Lie on a flat bench and press a heavily loaded barbell to build foundational pectoralis power and bone density.',
    primaryMuscle: 'chest',
    equipmentNeeded: 'full_gym',
    isAerobic: false,
    defaultSets: 4,
    defaultReps: 8,
    exerciseType: 'Barbell',
    equipmentRequired: 'Barbell, Olympic Plate Weights, Flat Bench & Rack',
    targetMusclesDetailed: ['Pectoralis Major', 'Anterior Deltoid', 'Triceps Brachii', 'Coracobrachialis'],
    detailedSteps: [
      'Lie flat on the bench, feet planted firmly into the floor.',
      'Squeeze shoulder blades back and down (retraction & depression).',
      'Grip the barbell with hands slightly wider than shoulder-width, palms fully pronated.',
      'Unrack the barbell, holding it directly over your chest with straight arms.',
      'Lower the barbell to lower/mid-chest over 3 seconds, keeping elbows tucked at approx. 45 degrees.',
      'Drive the barbell back up, following a slight diagonal path toward your face.'
    ],
    suggestedTechniques: [
      'Eccentric Control: Lower the bar quietly and controlled. Never bounce the bar off your sternum.',
      'Leg Drive Cue: Drive your heels into the ground to transfer leg power through your core to support the press.'
    ]
  },
  {
    id: 'ex_gym_deadlift',
    name: 'Barbell Conventional Deadlift',
    description: 'Hinge and lift a heavy barbell from the deck utilizing your entire backside, strengthening your whole posterolateral kinetic chain.',
    primaryMuscle: 'full-body',
    equipmentNeeded: 'full_gym',
    isAerobic: false,
    defaultSets: 4,
    defaultReps: 5,
    exerciseType: 'Barbell',
    equipmentRequired: 'Barbell, Olympic Plates, Floor Platform',
    targetMusclesDetailed: ['Gluteus Maximus', 'Erector Spinae', 'Hamstrings', 'Trapezius', 'Latissimus Dorsi', 'Quadriceps'],
    detailedSteps: [
      'Stand over the barbell with feet hip-width apart. The bar should be positioned over the middle of your feet.',
      'Bend at hips and knees, grabbing the barbell with a shoulder-width grip.',
      'Flatten your back completely, pulling your shoulders back and chest proud. Engage your lats by squeezing your armpits.',
      'Drive through your legs, pulling the barbell up along your shins. Maintain a completely neutral spine.',
      'Lock out your hips and knees at the top, standing tall with packed shoulders.',
      'Lower the bar back to the floor by hinging at your hips and letting the barbell glide back down your thighs.'
    ],
    suggestedTechniques: [
      'Concentric Power: Pull with high progressive force, dragging the bar up in a smooth linear route.',
      'Spinal Integrity: Keep your lower back braced! If your lower back rounds, lighten the load immediately.'
    ]
  },
  {
    id: 'ex_gym_lat_pulldown',
    name: 'Wide-Grip Lat Pulldown',
    description: 'Sit at a cable station and draw a wide bar to your upper collarbone to carve a beautiful "V-taper" upper body.',
    primaryMuscle: 'back',
    equipmentNeeded: 'full_gym',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 10,
    exerciseType: 'Machine / Cable',
    equipmentRequired: 'Lat Pulldown Cable Machine & Wide Bar',
    targetMusclesDetailed: ['Latissimus Dorsi', 'Teres Major', 'Rhomboids', 'Middle/Lower Trapezius', 'Biceps Brachii'],
    detailedSteps: [
      'Sit comfortably at the lat pulldown machine, adjusting the knee pad for a snug fit.',
      'Grip the wide bar with a pronated (overhand) grip, wider than shoulder-width.',
      'Lean back very slightly (approx. 10 degrees) and pack your shoulders.',
      'Pull the bar down toward your upper chest, leading with the elbows as if trying to slide them into your back pockets.',
      'Squeeze your shoulder blades tightly at the bottom, then return under high control.'
    ],
    suggestedTechniques: [
      'Eccentric Negative: Extend arms slowly (3 seconds) to let the lats stretch completely.',
      'Grip Cue: Pull with your elbows rather than your hands to eliminate excess bicep compensation.'
    ]
  },
  {
    id: 'ex_gym_barbell_squat',
    name: 'Barbell Back Squat',
    description: 'Mount a barbell on your upper back and squat below parallel, targeting maximum lower-body strength and stability.',
    primaryMuscle: 'legs',
    equipmentNeeded: 'full_gym',
    isAerobic: false,
    defaultSets: 4,
    defaultReps: 8,
    exerciseType: 'Barbell',
    equipmentRequired: 'Barbell, Olympic Plates, Squat Rack',
    targetMusclesDetailed: ['Quadriceps Femoris', 'Gluteus Maximus', 'Adductor Magnus', 'Hamstrings', 'Core/Erector Spinae'],
    detailedSteps: [
      'Mount the barbell on your upper trapezius muscles. Step back and set feet shoulder-width apart.',
      'Brace your core deeply and pull your elbows down to create a tight "shelf" for the bar.',
      'Descend by sending your hips back and bending knees simultaneously.',
      'Keep your chest high, knees tracking in line with toes, descending until your hips are below parallel.',
      'Drive upwards through your mid-foot symmetrically to rise back to standing.'
    ],
    suggestedTechniques: [
      'Eccentric Phase: Lower slowly over 3 full seconds.',
      'Concentric Drive: Drive up powerfully, pushing the floor away.',
      'Bracing Cue: Maintain deep intra-abdominal pressure (Valsalva maneuver) to stabilize your spine during the squat.'
    ]
  },
  {
    id: 'ex_gym_ohp',
    name: 'Standing Barbell Overhead Press',
    description: 'Press a loaded barbell straight overhead from a standing stance to unlock elite shoulder power and full-body core synergy.',
    primaryMuscle: 'shoulders',
    equipmentNeeded: 'full_gym',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 8,
    exerciseType: 'Barbell',
    equipmentRequired: 'Barbell, Plates, Rack',
    targetMusclesDetailed: ['Anterior Deltoid', 'Lateral Deltoid', 'Triceps Brachii', 'Serrated Anterior', 'Core / Erector Spinae'],
    detailedSteps: [
      'Settle the bar on your front shoulders, grip slightly wider than shoulder-width.',
      'Squeeze your glutes, quadriceps, and abdominal wall as hard as possible to create a bulletproof base.',
      'Pull your chin back slightly, and press the bar straight up overhead.',
      'As the bar clears your forehead, push your head forward to standard posture, fully locking out overhead.',
      'Slowly lower the barbell back to your upper collarbone.'
    ],
    suggestedTechniques: [
      'Brace Cue: Rigid leg/glutes tension is crucial! It protects your lower lumbar spine from wrapping into hyperextended pain.',
      'Eccentric tempo: Lower the heavy bar over 2-3 seconds with chest up.'
    ]
  },
  {
    id: 'ex_gym_cable_woodchop',
    name: 'Cable Standing Woodchop',
    description: 'Twist laterally against cable resistance to develop dynamic rotational strength in your core and transverse abdomen.',
    primaryMuscle: 'core',
    equipmentNeeded: 'full_gym',
    isAerobic: false,
    defaultSets: 3,
    defaultReps: 15,
    exerciseType: 'Machine / Cable',
    equipmentRequired: 'Cable Column Pulley Machine & Single D-Handle',
    targetMusclesDetailed: ['Internal & External Obliques', 'Transverse Abdominis', 'Rectus Abdominis', 'Shoulders (stabilizing)'],
    detailedSteps: [
      'Set the cable pulley to a high position (above shoulder height) with a D-handle.',
      'Stand sideways to the cable stack, about 2-3 feet away, holding the handle with both hands extended.',
      'Squeeze core, and pull the handle diagonally downward and across your body to your opposite knee.',
      'Pivot your back foot slightly as you rotate your torso.',
      'Return the handle back up to the pulley with slow, resisted control.'
    ],
    suggestedTechniques: [
      'Torso Rotation: Rotate from your hips and thoracic spine, keeping your arms extended straight.',
      'Contraction: Hold the peak twisted position for 1 second before releasing over 2 seconds.'
    ]
  },
  {
    id: 'ex_gym_rower',
    name: 'Water Row Machine Zone 3',
    description: 'Sit, pull back, and push through your legs in one intense conditioning motion to target cardiopulmonary fitness.',
    primaryMuscle: 'cardio',
    equipmentNeeded: 'full_gym',
    isAerobic: true,
    defaultSets: 1,
    defaultReps: 25,
    exerciseType: 'Machine',
    equipmentRequired: 'Rowing Machine (Rower)',
    targetMusclesDetailed: ['Myocardium', 'Quadriceps', 'Gluteus Maximus', 'Latissimus Dorsi', 'Hamstrings', 'Forearm Flexors'],
    detailedSteps: [
      'Place feet into the foot straps and grip the rowing handle neutrally.',
      'Drive powerfully through your heels to slide back, keeping a straight spine.',
      'Once legs are extended, lean back slightly and pull the rowing handle to your ribcage.',
      'Extend arms back out, swing hips forward, and slide the seat back to the catch position.'
    ],
    suggestedTechniques: [
      '60/30/10 Ratio: 60% of the rowing power comes from the legs, 30% from hip hinge lean, and 10% from the arms/row pull.',
      'Cardio Zone: Pace yourself to a Zone 3 elevated level (breath deep, talk in broken sentences).'
    ]
  }
];
