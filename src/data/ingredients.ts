/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Ingredient } from '../types';

export const INGREDIENTS: Ingredient[] = [
  // --- PROTEINS ---
  {
    id: 'ing_lentils',
    name: 'Lentils',
    usdaId: '172428',
    category: 'protein',
    isAcidic: false,
    nutrients: {
      calories: 353, // dry count
      protein: 25.8,
      carbs: 60.1,
      fat: 1.1,
      fiber: 30.5,
      iron: 7.5,
      vitaminC: 4.5,
      zinc: 4.8,
      calcium: 56.0,
      b12: 0.0,
      folate: 479.0,
      magnesium: 122.0,
      potassium: 955.0,
      vitaminA: 8.0,
      thiamin: 0.87,
      riboflavin: 0.21,
      niacin: 2.6,
      pantothenicAcid: 2.1,
      vitaminB6: 0.54,
      vitaminE: 0.11,
      vitaminK: 5.0,
      phosphorus: 451.0,
      selenium: 11.0,
      copper: 0.52,
      manganese: 1.3,
      choline: 96.4,
    },
    bioavailabilityTips: [
      'In dry, raw form, lentils contain phytic acid which blocks minerals. Soaking them for 12 hours before boiling activates phytase enzymes, doubling zinc and iron release.',
      'Always dress cooked lentils with raw lemon juice, lime juice, or bell peppers to double-charge iron absorption.'
    ],
    pairingKeywords: ['iron', 'zinc', 'protein', 'legume']
  },
  {
    id: 'ing_tofu',
    name: 'Tofu',
    usdaId: '172449',
    category: 'protein',
    isAcidic: false,
    nutrients: {
      calories: 144,
      protein: 17.0,
      carbs: 2.8,
      fat: 8.0,
      fiber: 0.9,
      iron: 2.7,
      vitaminC: 0.0,
      zinc: 1.5,
      calcium: 350.0,
      b12: 0.0,
      folate: 15.0,
      magnesium: 30.0,
      potassium: 121.0,
      vitaminA: 0.0,
      thiamin: 0.16,
      riboflavin: 0.1,
      niacin: 0.38,
      pantothenicAcid: 0.15,
      vitaminB6: 0.11,
      vitaminE: 0.02,
      vitaminK: 4.8,
      phosphorus: 190.0,
      selenium: 17.4,
      copper: 0.38,
      manganese: 1.18,
      choline: 56.4,
    },
    bioavailabilityTips: [
      'Tofu minerals are highly stable but bound by minor soy phytates. Steam, cook, or ferment tofu to unlock its full calcium capacity.',
      'Cook alongside onions, scallions, or garlic to allow sulfur compounds to chelate your zinc.'
    ],
    pairingKeywords: ['calcium', 'zinc', 'protein', 'soy']
  },
  {
    id: 'ing_tempeh',
    name: 'Tempeh',
    usdaId: '174271',
    category: 'protein',
    isAcidic: false,
    nutrients: {
      calories: 193,
      protein: 20.3,
      carbs: 7.6,
      fat: 10.8,
      fiber: 4.8,
      iron: 2.7,
      vitaminC: 0.0,
      zinc: 1.1,
      calcium: 111.0,
      b12: 0.1,
      folate: 24.0,
      magnesium: 81.0,
      potassium: 412.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Tempeh undergoes a complete natural fermentation process. Fermentation breaks down 99% of phytic inhibitors, leaving iron and calcium fully bioavailable.',
      'Cube your tempeh and simmer inside standard pans alongside citrus toppings or garlic structures to double absorption stats.'
    ],
    pairingKeywords: ['protein', 'soy', 'zinc', 'fermented']
  },
  {
    id: 'ing_chickpeas',
    name: 'Chickpeas',
    usdaId: '173756',
    category: 'protein',
    isAcidic: false,
    nutrients: {
      calories: 364, // dry uncooked weight
      protein: 19.3,
      carbs: 60.6,
      fat: 6.0,
      fiber: 17.4,
      iron: 6.2,
      vitaminC: 4.0,
      zinc: 3.4,
      calcium: 105.0,
      b12: 0.0,
      folate: 557.0,
      magnesium: 115.0,
      potassium: 875.0,
      vitaminA: 3.0
    },
    bioavailabilityTips: [
      'Sprouting raw dry chickpeas decreases mineral-binding phytates from structural cells.',
      'Boil with sulfur-rich onions and raw garlic to aid zinc absorption in the gut lining.'
    ],
    pairingKeywords: ['iron', 'zinc', 'protein', 'legume']
  },
  {
    id: 'ing_beans',
    name: 'Black Beans',
    usdaId: '173735',
    category: 'protein',
    isAcidic: false,
    nutrients: {
      calories: 341, // dry uncooked weight
      protein: 21.6,
      carbs: 62.4,
      fat: 1.4,
      fiber: 15.5,
      iron: 8.7,
      vitaminC: 0.0,
      zinc: 3.6,
      calcium: 123.0,
      b12: 0.0,
      folate: 444.0,
      magnesium: 171.0,
      potassium: 1483.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Black beans are packed with phytic acid mineral inhibitors. Always soak raw dry beans for 12 hours with a splash of cider vinegar inside clean glass water bowls before simmering.',
      'Serve alongside fresh sliced bell pepper, onion, and cilantro to trigger multi-mineral bioavailability.'
    ],
    pairingKeywords: ['iron', 'zinc', 'protein', 'legume']
  },
  {
    id: 'ing_kidney_beans',
    name: 'Kidney Beans',
    usdaId: '173743',
    category: 'protein',
    isAcidic: false,
    nutrients: {
      calories: 333,
      protein: 23.6,
      carbs: 60.0,
      fat: 0.8,
      fiber: 24.9,
      iron: 8.2,
      vitaminC: 4.5,
      zinc: 2.8,
      calcium: 143.0,
      b12: 0.0,
      folate: 394.0,
      magnesium: 140.0,
      potassium: 1406.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Kidney beans contain phycohemagglutinin which must be denatured by rapid boiling for at least 10 minutes. Soaking for 12 hours beforehand releases mineral phytic inhibitors.',
      'Excellent iron source; pair with vitamin C rich vegetables like bell peppers.'
    ],
    pairingKeywords: ['iron', 'zinc', 'protein', 'legume']
  },
  {
    id: 'ing_pinto_beans',
    name: 'Pinto Beans',
    usdaId: '173749',
    category: 'protein',
    isAcidic: false,
    nutrients: {
      calories: 347,
      protein: 21.4,
      carbs: 62.6,
      fat: 1.2,
      fiber: 15.5,
      iron: 5.1,
      vitaminC: 0.0,
      zinc: 2.3,
      calcium: 113.0,
      b12: 0.0,
      folate: 525.0,
      magnesium: 176.0,
      potassium: 1393.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Soak pinto beans with a piece of kombu seaweed to help breakdown complex gas-producing oligosaccharides while releasing phytates.',
      'Pairs brilliantly with fresh onions and garlic to trigger sulfur-bound zinc absorption.'
    ],
    pairingKeywords: ['iron', 'zinc', 'protein', 'legume']
  },
  {
    id: 'ing_green_peas',
    name: 'Green Peas',
    usdaId: '170179',
    category: 'protein',
    isAcidic: false,
    nutrients: {
      calories: 81,
      protein: 5.4,
      carbs: 14.4,
      fat: 0.4,
      fiber: 5.1,
      iron: 1.5,
      vitaminC: 40.0,
      zinc: 1.2,
      calcium: 25.0,
      b12: 0.0,
      folate: 65.0,
      magnesium: 33.0,
      potassium: 244.0,
      vitaminA: 38.0
    },
    bioavailabilityTips: [
      'Unlike dry beans, fresh sweet green peas have low phytate levels, making their zinc and iron much more readily available.',
      'A natural source of vitamin C that aids its own non-heme iron uptake.'
    ],
    pairingKeywords: ['iron', 'zinc', 'protein', 'legume', 'vit-c']
  },

  // --- GRAINS ---
  {
    id: 'ing_quinoa',
    name: 'Quinoa',
    usdaId: '170685',
    category: 'grain',
    isAcidic: false,
    nutrients: {
      calories: 368, // raw count
      protein: 14.1,
      carbs: 64.2,
      fat: 6.1,
      fiber: 7.0,
      iron: 4.6,
      vitaminC: 0.0,
      zinc: 3.1,
      calcium: 47.0,
      b12: 0.0,
      folate: 184.0,
      magnesium: 197.0,
      potassium: 563.0,
      vitaminA: 1.0
    },
    bioavailabilityTips: [
      'Raw quinoa contains saponins on its outer jacket which cause mild irritation and restrict clear mineral assimilation. Rinse raw quinoa under cold running water prior to cooking.',
      'Unlocks high Complete Protein properties during boiling to fuel amino uptake.'
    ],
    pairingKeywords: ['carb', 'protein', 'grain', 'complete-protein']
  },
  {
    id: 'ing_oats',
    name: 'Rolled Oats',
    usdaId: '173904',
    category: 'grain',
    isAcidic: false,
    nutrients: {
      calories: 379,
      protein: 13.2,
      carbs: 67.7,
      fat: 6.5,
      fiber: 10.1,
      iron: 4.3,
      vitaminC: 0.0,
      zinc: 3.6,
      calcium: 52.0,
      b12: 0.0,
      folate: 56.0,
      magnesium: 177.0,
      potassium: 429.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Oats contain phytic acid. Soaking oats overnight (overnight oats) activates native phytase, unlocking iron, magnesium, and zinc.',
      'Pair oats with vitamin C-packed berries or citrus wedges to increase non-heme iron absorption.'
    ],
    pairingKeywords: ['carb', 'zinc', 'iron', 'fiber', 'grain']
  },
  {
    id: 'ing_brown_rice',
    name: 'Brown Rice',
    usdaId: '169703',
    category: 'grain',
    isAcidic: false,
    nutrients: {
      calories: 367,
      protein: 7.5,
      carbs: 76.2,
      fat: 2.7,
      fiber: 3.4,
      iron: 1.5,
      vitaminC: 0.0,
      zinc: 1.9,
      calcium: 10.0,
      b12: 0.0,
      folate: 20.0,
      magnesium: 143.0,
      potassium: 223.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Soak brown rice for 2-4 hours before boiling to breakdown phytic structure. Cooking in plenty of water (like pasta) and draining reduces arsenic levels.',
      'Best eaten with beans and garlic to deliver complete plant proteins and sulfur-activated minerals.'
    ],
    pairingKeywords: ['carb', 'fiber', 'grain']
  },
  {
    id: 'ing_buckwheat',
    name: 'Buckwheat',
    usdaId: '169742',
    category: 'grain',
    isAcidic: false,
    nutrients: {
      calories: 343,
      protein: 13.3,
      carbs: 71.5,
      fat: 3.4,
      fiber: 10.0,
      iron: 2.2,
      vitaminC: 0.0,
      zinc: 2.4,
      calcium: 18.0,
      b12: 0.0,
      folate: 42.0,
      magnesium: 231.0,
      potassium: 460.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Buckwheat is a gluten-free pseudocereal rich in rutin, which aids circulation. Lightly toasting active groats opens up cellular structures and improves digestion.',
      'Pair Buckwheat with healthy dietary fats to promote rutin and mineral synergy.'
    ],
    pairingKeywords: ['carb', 'protein', 'grain', 'rutin']
  },

  // --- VEGETABLES & GREENS ---
  {
    id: 'ing_spinach',
    name: 'Spinach',
    usdaId: '168433',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 23,
      protein: 2.9,
      carbs: 3.6,
      fat: 0.4,
      fiber: 2.2,
      iron: 2.7,
      vitaminC: 28.1,
      zinc: 0.5,
      calcium: 99.0,
      b12: 0.0,
      folate: 194.0,
      magnesium: 79.0,
      potassium: 558.0,
      vitaminA: 469.0
    },
    bioavailabilityTips: [
      'Raw spinach contains high concentrations of oxalic acid. Steam or cook lightly to release bound calcium, reducing oxalates by up to 50%.',
      'For raw salad use, add acidic citrus juices to convert locked iron compounds into ferric absorption drivers.'
    ],
    pairingKeywords: ['iron-source-oxalate', 'lutien', 'vitamin-a-precursor', 'greens']
  },
  {
    id: 'ing_kale',
    name: 'Kale',
    usdaId: '168421',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 43,
      protein: 2.9,
      carbs: 8.8,
      fat: 0.9,
      fiber: 3.6,
      iron: 1.5,
      vitaminC: 120.0,
      zinc: 0.4,
      calcium: 150.0,
      b12: 0.0,
      folate: 29.0,
      magnesium: 47.0,
      potassium: 491.0,
      vitaminA: 241.0
    },
    bioavailabilityTips: [
      'Kale contains negligible oxalic acid. This makes its high calcium fully bioavailable, giving higher absorption coefficients than standard milk.',
      'Massage your raw kale leaves with avocado or olive oil to physically break open raw cellulose matrices, relieving digestive effort.'
    ],
    pairingKeywords: ['calcium-lowoxalate', 'vit-c', 'greens']
  },
  {
    id: 'ing_swiss_chard',
    name: 'Swiss Chard',
    usdaId: '170014',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 19,
      protein: 1.8,
      carbs: 3.7,
      fat: 0.2,
      fiber: 1.6,
      iron: 1.8,
      vitaminC: 30.0,
      zinc: 0.4,
      calcium: 51.0,
      b12: 0.0,
      folate: 14.0,
      magnesium: 81.0,
      potassium: 379.0,
      vitaminA: 306.0
    },
    bioavailabilityTips: [
      'Contains moderate oxalates that can restrict iron and calcium. Steaming Swiss chard releases the oxalates into the cooking water (which should be discarded).',
      'If using raw in a meal, dress with high vitamin C items like citrus fruits or bell peppers to double iron uptake.'
    ],
    pairingKeywords: ['iron-source-oxalate', 'greens', 'vit-c']
  },
  {
    id: 'ing_lettuce',
    name: 'Lettuce',
    usdaId: '169248',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 17,
      protein: 1.2,
      carbs: 3.3,
      fat: 0.3,
      fiber: 2.1,
      iron: 1.0,
      vitaminC: 24.0,
      zinc: 0.2,
      calcium: 33.0,
      b12: 0.0,
      folate: 136.0,
      magnesium: 14.0,
      potassium: 247.0,
      vitaminA: 436.0
    },
    bioavailabilityTips: [
      'High-water greens. Always pair with lipophilic fats (avocado, hemp seed, walnut) to metabolize carotenoids and fat-soluble vitamin K.',
      'Choose darker green leaves (like romaine) which have significantly higher micronutrient ratios than iceberg lettuce.'
    ],
    pairingKeywords: ['greens', 'carotenoid']
  },
  {
    id: 'ing_arugula',
    name: 'Arugula',
    usdaId: '168409',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 25,
      protein: 2.6,
      carbs: 3.7,
      fat: 0.7,
      fiber: 1.6,
      iron: 1.5,
      vitaminC: 15.0,
      zinc: 0.5,
      calcium: 160.0,
      b12: 0.0,
      folate: 97.0,
      magnesium: 47.0,
      potassium: 369.0,
      vitaminA: 119.0
    },
    bioavailabilityTips: [
      'Arugula is extremely rich in low-oxalate calcium, assuring optimal mineral absorption compared to spinach.',
      'Acts as an active nitrate donor. Consuming arugula raw boosts nitric oxide levels in blood vessel walls, improving muscle recovery.'
    ],
    pairingKeywords: ['calcium-lowoxalate', 'greens', 'vit-c']
  },
  {
    id: 'ing_tomatoes',
    name: 'Tomatoes',
    usdaId: '170457',
    category: 'vegetable',
    isAcidic: true,
    nutrients: {
      calories: 18,
      protein: 0.9,
      carbs: 3.9,
      fat: 0.2,
      fiber: 1.2,
      iron: 0.3,
      vitaminC: 13.7,
      zinc: 0.1,
      calcium: 10.0,
      b12: 0.0,
      folate: 15.0,
      magnesium: 11.0,
      potassium: 237.0,
      vitaminA: 42.0
    },
    bioavailabilityTips: [
      'Packed with the potent antioxidant Lycopene. Lycopene is hydrophobic; cooking tomatoes lightly in raw oil multiplies its systemic absorption by 500%.',
      'The raw vitamin C blocks in fresh tomatoes aid iron absorption of legumes on the same plate.'
    ],
    pairingKeywords: ['carotenoid', 'vit-c', 'acidic']
  },
  {
    id: 'ing_carrots',
    name: 'Carrots',
    usdaId: '170393',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 41,
      protein: 0.9,
      carbs: 9.6,
      fat: 0.2,
      fiber: 2.8,
      iron: 0.3,
      vitaminC: 5.9,
      zinc: 0.2,
      calcium: 33.0,
      b12: 0.0,
      folate: 19.0,
      magnesium: 12.0,
      potassium: 320.0,
      vitaminA: 835.0
    },
    bioavailabilityTips: [
      'High concentrations of beta-carotene. Raw carrots block complete absorption without fats; always pair with a healthy fat-soluble pathway (seeds, nuts, or dressings).',
      'Slightly cooking or slicing carrots thin ruptures plant cells and makes provitamin A several times more absorbable.'
    ],
    pairingKeywords: ['carotenoid', 'vitamin-a-precursor']
  },
  {
    id: 'ing_beets',
    name: 'Beets',
    usdaId: '169124',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 43,
      protein: 1.6,
      carbs: 9.6,
      fat: 0.2,
      fiber: 2.8,
      iron: 0.8,
      vitaminC: 4.9,
      zinc: 0.4,
      calcium: 16.0,
      b12: 0.0,
      folate: 109.0,
      magnesium: 23.0,
      potassium: 325.0,
      vitaminA: 2.0
    },
    bioavailabilityTips: [
      'Exceptional pool of biological nitrates. Do not rinse beets in antibacterial washes or mouthwash, as oral friendly bacteria are essential to convert nitrates into active Nitric Oxide.',
      'Pair with orange or lime citrus slices to prevent oxidation of active nitrates.'
    ],
    pairingKeywords: ['nitrates', 'vit-c']
  },
  {
    id: 'ing_broccoli',
    name: 'Broccoli',
    usdaId: '170379',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 34,
      protein: 2.8,
      carbs: 6.6,
      fat: 0.4,
      fiber: 2.6,
      iron: 0.7,
      vitaminC: 89.2,
      zinc: 0.4,
      calcium: 47.0,
      b12: 0.0,
      folate: 63.0,
      magnesium: 21.0,
      potassium: 316.0,
      vitaminA: 31.0
    },
    bioavailabilityTips: [
      'Crucial source of Sulforaphane. To trigger the structural enzyme myrosinase to make active sulforaphane, chop your raw broccoli and let it sit for 40 minutes before heating.',
      'Cooking broccoli destroys myrosinase; to restore bioavailability, sprinkle a tiny pinch of raw mustard seed powder or raw sulfur onion onto cooked broccoli.'
    ],
    pairingKeywords: ['vit-c', 'sulfur', 'cruciferous']
  },
  {
    id: 'ing_cruciferous_veggies',
    name: 'Brussels Sprouts',
    usdaId: '170383',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 43,
      protein: 3.4,
      carbs: 9.0,
      fat: 0.3,
      fiber: 3.8,
      iron: 1.4,
      vitaminC: 85.0,
      zinc: 0.4,
      calcium: 42.0,
      b12: 0.0,
      folate: 61.0,
      magnesium: 23.0,
      potassium: 389.0,
      vitaminA: 38.0
    },
    bioavailabilityTips: [
      'Cruciferous vegetables like Brussels Sprouts are rich in glucosinolates. Chop raw, wait 40 minutes, or dress with ground mustard seeds (which act as a secondary myrosinase source if cooked).',
      'Provides exceptional Vitamin C pairing to secure non-heme iron uptake.'
    ],
    pairingKeywords: ['vit-c', 'sulfur', 'cruciferous']
  },
  {
    id: 'ing_cabbage',
    name: 'Red Cabbage',
    usdaId: '169975',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 31,
      protein: 1.4,
      carbs: 7.4,
      fat: 0.2,
      fiber: 2.5,
      iron: 0.8,
      vitaminC: 57.0,
      zinc: 0.2,
      calcium: 45.0,
      b12: 0.0,
      folate: 18.0,
      magnesium: 15.0,
      potassium: 243.0,
      vitaminA: 2.0
    },
    bioavailabilityTips: [
      'Red cabbage contains intense anthocyanin pigments. Fermenting into sauerkraut unlocks incredible probiotic bioavailability.',
      'Rich in myrosinase when raw. Lightly steam or eat raw to get maximum sulforaphane value.'
    ],
    pairingKeywords: ['vit-c', 'sulfur', 'cruciferous', 'anthocyanins']
  },
  {
    id: 'ing_cauliflower',
    name: 'Cauliflower',
    usdaId: '169986',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 25,
      protein: 1.9,
      carbs: 5.0,
      fat: 0.3,
      fiber: 2.0,
      iron: 0.4,
      vitaminC: 48.2,
      zinc: 0.3,
      calcium: 22.0,
      b12: 0.0,
      folate: 57.0,
      magnesium: 15.0,
      potassium: 299.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Cauliflower contains high levels of vitamin C. Slicing raw and pairing with lentils or tofu in a stir-fry maximizes the absorption of plant-derived non-heme iron.',
      'Steam lightly to preserve heat-sensitive glucosinolates.'
    ],
    pairingKeywords: ['vit-c', 'sulfur', 'cruciferous']
  },
  {
    id: 'ing_mushrooms',
    name: 'Shiitake Mushrooms',
    usdaId: '168580',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 34,
      protein: 2.2,
      carbs: 6.8,
      fat: 0.5,
      fiber: 2.5,
      iron: 0.4,
      vitaminC: 0.0,
      zinc: 1.0,
      calcium: 2.0,
      b12: 0.1, // small native/bacterial amounts
      folate: 14.0,
      magnesium: 20.0,
      potassium: 304.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Mushrooms contain beta-glucans which assist immune cells. Exposure to sunlight (UV) before eating can multiply their vitamin D content exponentially!',
      'Allicin-rich ingredients like garlic enhance the trace elements found in mushrooms.'
    ],
    pairingKeywords: ['zinc', 'beta-glucans', 'savory']
  },
  {
    id: 'ing_bell_peppers',
    name: 'Bell Peppers',
    usdaId: '170108',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 20,
      protein: 0.9,
      carbs: 4.6,
      fat: 0.2,
      fiber: 1.7,
      iron: 0.4,
      vitaminC: 127.0,
      zinc: 0.1,
      calcium: 10.0,
      b12: 0.0,
      folate: 46.0,
      magnesium: 12.0,
      potassium: 211.0,
      vitaminA: 157.0
    },
    bioavailabilityTips: [
      'One red bell pepper provides more than twice the RDI for raw vitamin C. Pair directly with iron-heavy lentils or tofu inside standard pans.',
      'Sliver raw and eat alongside hummus or nut butter to absorb lipid carotenoids.'
    ],
    pairingKeywords: ['vit-c', 'carotenoid']
  },
  {
    id: 'ing_onions',
    name: 'Onions',
    usdaId: '170010',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 40,
      protein: 1.1,
      carbs: 9.3,
      fat: 0.1,
      fiber: 1.7,
      iron: 0.2,
      vitaminC: 7.4,
      zinc: 0.2,
      calcium: 23.0,
      b12: 0.0,
      folate: 19.0,
      magnesium: 10.0,
      potassium: 146.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Onions house strong protective allyl disulfide chains. Let cut raw onions sit for 10 minutes prior to quick sauteing to preserve active antioxidant potential.',
      'The naturally occurring sulfur drives up gut absorption performance of zinc found in dry beans, grains, and nuts!'
    ],
    pairingKeywords: ['sulfur', 'flavor-booster']
  },
  {
    id: 'ing_garlic',
    name: 'Garlic',
    usdaId: '169223',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 149,
      protein: 6.4,
      carbs: 33.1,
      fat: 0.5,
      fiber: 2.1,
      iron: 1.7,
      vitaminC: 31.2,
      zinc: 1.2,
      calcium: 181.0,
      b12: 0.0,
      folate: 3.0,
      magnesium: 25.0,
      potassium: 401.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Allicin is only created when raw garlic walls are ruptured. Crush and let sit raw for 10 minutes to allow the chemical reaction to lock-in active components before heating.',
      'Organosulfur compounds in garlic dramatically increase systemic absorption ratios of dietary zinc throughout the gut.'
    ],
    pairingKeywords: ['sulfur', 'allicin', 'flavor-booster']
  },
  {
    id: 'ing_ginger',
    name: 'Ginger Root',
    usdaId: '169231',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 80,
      protein: 1.8,
      carbs: 17.8,
      fat: 0.8,
      fiber: 2.0,
      iron: 0.6,
      vitaminC: 5.0,
      zinc: 0.3,
      calcium: 16.0,
      b12: 0.0,
      folate: 11.0,
      magnesium: 43.0,
      potassium: 415.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Gingerol is the primary bio-active compound in ginger. Grating or pressing breaks down cellular structures, multiplying gingerol availability.',
      'Acts as a gastrointestinal stimulant to accelerate absorption profiles of co-ingested plant nutrients.'
    ],
    pairingKeywords: ['digestive-booster', 'gingerol', 'flavor-booster']
  },
  {
    id: 'ing_sweet_potato',
    name: 'Sweet Potatoes',
    usdaId: '168482',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 86,
      protein: 1.6,
      carbs: 20.1,
      fat: 0.1,
      fiber: 3.0,
      iron: 0.6,
      vitaminC: 2.4,
      zinc: 0.3,
      calcium: 30.0,
      b12: 0.0,
      folate: 11.0,
      magnesium: 25.0,
      potassium: 337.0,
      vitaminA: 709.0
    },
    bioavailabilityTips: [
      'Sweet potatoes contain huge pools of beta-carotenes. Cook with healthy fats to form crucial micelles that pass through the intestinal linings.',
      'Keeping skins on during baking locks in core micronutrients from escaping into water or pans.'
    ],
    pairingKeywords: ['fat-soluble', 'carotenoid', 'carb', 'sweet-potato']
  },
  {
    id: 'ing_cucumber',
    name: 'Cucumber',
    usdaId: '169225',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 15,
      protein: 0.7,
      carbs: 3.6,
      fat: 0.1,
      fiber: 0.5,
      iron: 0.3,
      vitaminC: 2.8,
      zinc: 0.2,
      calcium: 16.0,
      b12: 0.0,
      folate: 7.0,
      magnesium: 13.0,
      potassium: 147.0,
      vitaminA: 5.0
    },
    bioavailabilityTips: [
      'Provides high hydration volume to assist nutrient dilution and electrolyte fluid dynamics in the digestive tract.',
      'Eat with skins on to preserve insoluble fiber and silica compounds.'
    ],
    pairingKeywords: ['hydration', 'greens']
  },
  {
    id: 'ing_celery',
    name: 'Celery',
    usdaId: '169250',
    category: 'vegetable',
    isAcidic: false,
    nutrients: {
      calories: 14,
      protein: 0.7,
      carbs: 3.0,
      fat: 0.2,
      fiber: 1.6,
      iron: 0.2,
      vitaminC: 3.1,
      zinc: 0.1,
      calcium: 40.0,
      b12: 0.0,
      folate: 36.0,
      magnesium: 11.0,
      potassium: 260.0,
      vitaminA: 22.0
    },
    bioavailabilityTips: [
      'Contains natural sodium and potassium cluster salts that nourish intestinal cell linings and maintain smooth cellular absorption gradients.',
      'Pair with nuts or seeds as a dynamic, high-silica structural snack.'
    ],
    pairingKeywords: ['hydration', 'nitrates']
  },

  // --- FRUITS ---
  {
    id: 'ing_orange',
    name: 'Oranges',
    usdaId: '169097',
    category: 'fruit',
    isAcidic: true,
    nutrients: {
      calories: 47,
      protein: 0.9,
      carbs: 11.8,
      fat: 0.1,
      fiber: 2.4,
      iron: 0.1,
      vitaminC: 53.2,
      zinc: 0.1,
      calcium: 40.0,
      b12: 0.0,
      folate: 30.0,
      magnesium: 10.0,
      potassium: 181.0,
      vitaminA: 11.0
    },
    bioavailabilityTips: [
      'Raw citrus provides active citric acid and vitamin C. CIT-C changes non-heme iron from insoluble Fe3+ to soluble Fe2+ forms.',
      'Oranges are highly acidic; rinse your mouth with plain water after eating to restore natural enamel hardness.'
    ],
    pairingKeywords: ['vit-c', 'acidic', 'citrus']
  },
  {
    id: 'ing_lemon',
    name: 'Lemons',
    usdaId: '167746',
    category: 'fruit',
    isAcidic: true,
    nutrients: {
      calories: 29,
      protein: 1.1,
      carbs: 9.3,
      fat: 0.3,
      fiber: 2.8,
      iron: 0.6,
      vitaminC: 53.0,
      zinc: 0.1,
      calcium: 26.0,
      b12: 0.0,
      folate: 11.0,
      magnesium: 8.0,
      potassium: 138.0,
      vitaminA: 1.0
    },
    bioavailabilityTips: [
      'Highly acidic citrus. Rich in citric acid that effectively disrupts bonds holding plant-derived non-heme minerals.',
      'Always dilute lemon juice or swish with plain water afterward to safeguard soft tooth enamel.'
    ],
    pairingKeywords: ['vit-c', 'acidic', 'citrus']
  },
  {
    id: 'ing_lime',
    name: 'Limes',
    usdaId: '167749',
    category: 'fruit',
    isAcidic: true,
    nutrients: {
      calories: 30,
      protein: 0.7,
      carbs: 10.5,
      fat: 0.2,
      fiber: 2.8,
      iron: 0.6,
      vitaminC: 29.1,
      zinc: 0.1,
      calcium: 33.0,
      b12: 0.0,
      folate: 8.0,
      magnesium: 6.0,
      potassium: 102.0,
      vitaminA: 2.0
    },
    bioavailabilityTips: [
      'Limes are extremely acidic, aiding the degradation of oxalic elements in raw salads.',
      'Drizzle fresh lime juice onto iron-rich proteins like tempeh or black beans to double the absorption rate.'
    ],
    pairingKeywords: ['vit-c', 'acidic', 'citrus']
  },
  {
    id: 'ing_grapefruit',
    name: 'Grapefruit',
    usdaId: '169121',
    category: 'fruit',
    isAcidic: true,
    nutrients: {
      calories: 32,
      protein: 0.6,
      carbs: 8.1,
      fat: 0.1,
      fiber: 1.1,
      iron: 0.1,
      vitaminC: 31.2,
      zinc: 0.1,
      calcium: 12.0,
      b12: 0.0,
      folate: 13.0,
      magnesium: 9.0,
      potassium: 135.0,
      vitaminA: 46.0
    },
    bioavailabilityTips: [
      'Contains naringenin, a bioflavonoid that can regulate liver enzyme pathways. Aids in overall nutrient metabolization.',
      'Rinse mouth with clean water after consumption to restore healthy oral pH levels.'
    ],
    pairingKeywords: ['vit-c', 'acidic', 'citrus']
  },
  {
    id: 'ing_berries',
    name: 'Blueberries',
    usdaId: '171731',
    category: 'fruit',
    isAcidic: false,
    nutrients: {
      calories: 57,
      protein: 0.7,
      carbs: 14.5,
      fat: 0.3,
      fiber: 2.4,
      iron: 0.3,
      vitaminC: 9.7,
      zinc: 0.1,
      calcium: 6.0,
      b12: 0.0,
      folate: 6.0,
      magnesium: 6.0,
      potassium: 77.0,
      vitaminA: 3.0
    },
    bioavailabilityTips: [
      'Packed with anthocyanins. Combining raw blueberries with oats or pumpkin seeds utilizes natural acidity to unlock plant mineral stores.',
      'Keep raw and avoid heat, as intense long boiling destroys natural vitamin C structures.'
    ],
    pairingKeywords: ['vit-c', 'fruit', 'anthocyanins']
  },
  {
    id: 'ing_strawberries',
    name: 'Strawberries',
    usdaId: '167762',
    category: 'fruit',
    isAcidic: true,
    nutrients: {
      calories: 32,
      protein: 0.7,
      carbs: 7.7,
      fat: 0.3,
      fiber: 2.0,
      iron: 0.4,
      vitaminC: 58.8,
      zinc: 0.1,
      calcium: 16.0,
      b12: 0.0,
      folate: 24.0,
      magnesium: 13.0,
      potassium: 153.0,
      vitaminA: 1.0
    },
    bioavailabilityTips: [
      'Amazing source of active Vitamin C (ascorbic acid). Combines with non-heme iron sources to make iron extremely absorbable in the intestine.',
      'Eat raw to prevent heat degradation of Vitamin C.'
    ],
    pairingKeywords: ['vit-c', 'acidic', 'fruit']
  },
  {
    id: 'ing_raspberries',
    name: 'Raspberries',
    usdaId: '167756',
    category: 'fruit',
    isAcidic: false,
    nutrients: {
      calories: 52,
      protein: 1.2,
      carbs: 11.9,
      fat: 0.7,
      fiber: 6.5,
      iron: 0.7,
      vitaminC: 26.2,
      zinc: 0.4,
      calcium: 25.0,
      b12: 0.0,
      folate: 21.0,
      magnesium: 22.0,
      potassium: 151.0,
      vitaminA: 2.0
    },
    bioavailabilityTips: [
      'High fibre and elegant antioxidant parameters. Contain ellagitannins, which are transformed by healthy gut bacteria to trigger anti-inflammatory benefits.',
      'Perfect for pairing with nuts and seed fats.'
    ],
    pairingKeywords: ['vit-c', 'fiber', 'fruit']
  },
  {
    id: 'ing_apples',
    name: 'Apples',
    usdaId: '171688',
    category: 'fruit',
    isAcidic: false,
    nutrients: {
      calories: 52,
      protein: 0.3,
      carbs: 13.8,
      fat: 0.2,
      fiber: 2.4,
      iron: 0.1,
      vitaminC: 4.6,
      zinc: 0.0,
      calcium: 6.0,
      b12: 0.0,
      folate: 3.0,
      magnesium: 5.0,
      potassium: 107.0,
      vitaminA: 3.0
    },
    bioavailabilityTips: [
      'Apples are rich in pectin, a prebiotic soluble fiber that feeds beneficial gut microbiota to synthesize postbiotic fatty acids.',
      'Pair apples with almond or peanut butter; the fats unlock apple fat-soluble nutrients.'
    ],
    pairingKeywords: ['pectin', 'fruit']
  },
  {
    id: 'ing_bananas',
    name: 'Bananas',
    usdaId: '173944',
    category: 'fruit',
    isAcidic: false,
    nutrients: {
      calories: 89,
      protein: 1.1,
      carbs: 22.8,
      fat: 0.3,
      fiber: 2.6,
      iron: 0.3,
      vitaminC: 8.7,
      zinc: 0.2,
      calcium: 5.0,
      b12: 0.0,
      folate: 20.0,
      magnesium: 27.0,
      potassium: 358.0,
      vitaminA: 3.0
    },
    bioavailabilityTips: [
      'Contains fast-acting natural carbs and high potassium. Perfect pre-workout fuel to assist electrolyte performance and nerve-firing impulses.',
      'Inulin fiber in bananas feeds probiotic flora to optimize gut mineral assimilation.'
    ],
    pairingKeywords: ['carb', 'potassium', 'fruit']
  },
  {
    id: 'ing_avocado',
    name: 'Avocados',
    usdaId: '171705',
    category: 'fruit',
    isAcidic: false,
    nutrients: {
      calories: 160,
      protein: 2.0,
      carbs: 8.5,
      fat: 14.7,
      fiber: 6.7,
      iron: 0.6,
      vitaminC: 10.0,
      zinc: 0.6,
      calcium: 12.0,
      b12: 0.0,
      folate: 81.0,
      magnesium: 29.0,
      potassium: 485.0,
      vitaminA: 7.0
    },
    bioavailabilityTips: [
      'Monounsaturated lipids in avocado catalyze beta-carotene, lutein, and lycopene absorption rates by up to 10-fold.',
      'Toss raw alongside lettuce, carrots, or spinach to maximize fat-soluble nutrition profiles.'
    ],
    pairingKeywords: ['fat', 'healthy-fats', 'creamy']
  },

  // --- NUTS & SEEDS ---
  {
    id: 'ing_pumpkin_seeds',
    name: 'Pumpkin Seeds',
    usdaId: '170188',
    category: 'nut-seed',
    isAcidic: false,
    nutrients: {
      calories: 559,
      protein: 30.2,
      carbs: 10.7,
      fat: 49.0,
      fiber: 6.0,
      iron: 8.8,
      vitaminC: 1.9,
      zinc: 7.8,
      calcium: 46.0,
      b12: 0.0,
      folate: 58.0,
      magnesium: 592.0,
      potassium: 809.0,
      vitaminA: 1.0
    },
    bioavailabilityTips: [
      'Pumpkin seeds contain phytates. Sprouting raw pumpkin seeds or lightly pan-roasting them denatures these phytic bounds, raising magnesium and zinc accessibility.',
      'Enjoy with fresh citrus fruits or tomatoes to utilize vitamin C for non-heme iron uptake.'
    ],
    pairingKeywords: ['zinc', 'iron', 'fat', 'protein', 'seed']
  },
  {
    id: 'ing_hemp_seeds',
    name: 'Hemp Seeds',
    usdaId: '170148',
    category: 'nut-seed',
    isAcidic: false,
    nutrients: {
      calories: 553,
      protein: 31.6,
      carbs: 8.7,
      fat: 48.8,
      fiber: 4.0,
      iron: 8.0,
      vitaminC: 0.0,
      zinc: 9.9,
      calcium: 70.0,
      b12: 0.0,
      folate: 110.0,
      magnesium: 700.0,
      potassium: 1200.0,
      vitaminA: 1.0
    },
    bioavailabilityTips: [
      'Raw hemp seeds hold highly absorbable fat lipids. Fat is absolute fuel for carotenoid updates from sweet potatoes or kale.',
      'Provides zinc in synergistic harmony with structural seed proteins.'
    ],
    pairingKeywords: ['fat', 'omega-3', 'zinc', 'protein', 'seed']
  },
  {
    id: 'ing_flaxseeds',
    name: 'Flaxseeds',
    usdaId: '169414',
    category: 'nut-seed',
    isAcidic: false,
    nutrients: {
      calories: 534,
      protein: 18.3,
      carbs: 28.9,
      fat: 42.2,
      fiber: 27.3,
      iron: 5.7,
      vitaminC: 0.6,
      zinc: 4.3,
      calcium: 255.0,
      b12: 0.0,
      folate: 87.0,
      magnesium: 392.0,
      potassium: 813.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Human digestive enzymes cannot break down the tough outer coat of whole flaxseed. Always grind seeds into a fine meal right before consuming to prevent oxidation.',
      'Omega-3 fatty acids in flaxseeds serve as a premium lipid delivery agent for beta-carotenes.'
    ],
    pairingKeywords: ['fat', 'omega-3', 'zinc', 'protein', 'seed']
  },
  {
    id: 'ing_sunflower_seeds',
    name: 'Sunflower Seeds',
    usdaId: '170562',
    category: 'nut-seed',
    isAcidic: false,
    nutrients: {
      calories: 584,
      protein: 20.8,
      carbs: 20.0,
      fat: 51.5,
      fiber: 8.6,
      iron: 5.3,
      vitaminC: 1.4,
      zinc: 5.0,
      calcium: 78.0,
      b12: 0.0,
      folate: 227.0,
      magnesium: 325.0,
      potassium: 645.0,
      vitaminA: 3.0
    },
    bioavailabilityTips: [
      'Heavy vitamin E profiles support antioxidant skin synthesis. Pair sunflower seeds with zinc seeds to fuel skin health.',
      'Quick-roasting seeds on dynamic pans deactivates phytates while preserving lipid fat integrity.'
    ],
    pairingKeywords: ['zinc', 'fat', 'protein', 'seed']
  },
  {
    id: 'ing_walnuts',
    name: 'Walnuts',
    usdaId: '170187',
    category: 'nut-seed',
    isAcidic: false,
    nutrients: {
      calories: 654,
      protein: 15.2,
      carbs: 13.7,
      fat: 65.2,
      fiber: 6.7,
      iron: 2.9,
      vitaminC: 1.3,
      zinc: 3.1,
      calcium: 98.0,
      b12: 0.0,
      folate: 98.0,
      magnesium: 158.0,
      potassium: 441.0,
      vitaminA: 1.0
    },
    bioavailabilityTips: [
      'High plant ALA omega-3 fats. Crucial fatty acids that dissolve oil-soluble compounds from carotenoid items.',
      'Blend with fresh green arugula or spinach salads to build a highly nourishing meal.'
    ],
    pairingKeywords: ['fat', 'omega-3', 'nut']
  },
  {
    id: 'ing_almonds',
    name: 'Almonds',
    usdaId: '170567',
    category: 'nut-seed',
    isAcidic: false,
    nutrients: {
      calories: 579,
      protein: 21.2,
      carbs: 21.6,
      fat: 49.9,
      fiber: 12.5,
      iron: 3.7,
      vitaminC: 0.0,
      zinc: 3.1,
      calcium: 269.0,
      b12: 0.0,
      folate: 44.0,
      magnesium: 270.0,
      potassium: 733.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Almonds have a high vitamin E and low-oxalate calcium score. Soak raw almonds in clean water overnight to release defensive enzyme inhibitors on the outer skin.',
      'Sliver raw onto standard plant plates to enrich the fat-soluble absorption levels.'
    ],
    pairingKeywords: ['fat', 'calcium', 'nut']
  },
  {
    id: 'ing_cashews',
    name: 'Cashews',
    usdaId: '170162',
    category: 'nut-seed',
    isAcidic: false,
    nutrients: {
      calories: 553,
      protein: 18.2,
      carbs: 30.2,
      fat: 43.8,
      fiber: 3.3,
      iron: 6.7,
      vitaminC: 0.5,
      zinc: 5.8,
      calcium: 37.0,
      b12: 0.0,
      folate: 25.0,
      magnesium: 292.0,
      potassium: 660.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Exceptional pool of biological zinc and non-heme iron. Soak cashews to dissolve structural phytic acid.',
      'Always serve raw cashew meals alongside fresh vitamin C components (kiwi, orange segments, or bell peppers) to boost absorption ratios.'
    ],
    pairingKeywords: ['zinc', 'iron', 'fat', 'nut']
  },
  {
    id: 'ing_chia_seeds',
    name: 'Chia Seeds',
    usdaId: '170554',
    category: 'nut-seed',
    isAcidic: false,
    nutrients: {
      calories: 486,
      protein: 16.5,
      carbs: 42.1,
      fat: 30.7,
      fiber: 34.4,
      iron: 7.7,
      vitaminC: 1.6,
      zinc: 4.6,
      calcium: 631.0,
      b12: 0.0,
      folate: 49.0,
      magnesium: 335.0,
      potassium: 407.0,
      vitaminA: 4.0
    },
    bioavailabilityTips: [
      'Chia seeds absorb up to 12 times their weight in water. Soak in plant milk/water to form a bio-accessible gel that slows carbohydrate digest, steadying energy curves.',
      'Incredible vegan calcium and fiber resource; fat lipids activate accompanying carotenoids.'
    ],
    pairingKeywords: ['fat', 'calcium', 'omega-3', 'fiber', 'seed']
  },

  // --- SAUCES & DRESSINGS ---
  {
    id: 'ing_lemon_juice',
    name: 'Fresh Lemon Juice',
    usdaId: '167747',
    category: 'sauce',
    isAcidic: true,
    nutrients: {
      calories: 22,
      protein: 0.4,
      carbs: 6.9,
      fat: 0.2,
      fiber: 0.3,
      iron: 0.1,
      vitaminC: 38.7,
      zinc: 0.1,
      calcium: 6.0,
      b12: 0.0,
      folate: 20.0,
      magnesium: 6.0,
      potassium: 103.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Highly acidic citric juice. Perfect for breaking down phytic structures on raw leaves in dressings.',
      'Wait at least 30 minutes to brush teeth after lemon exposure to protect soft tooth enamel.'
    ],
    pairingKeywords: ['vit-c', 'acidic', 'citrus', 'dressing']
  },
  {
    id: 'ing_tahini',
    name: 'Tahini',
    usdaId: '170170',
    category: 'sauce',
    isAcidic: false,
    nutrients: {
      calories: 595,
      protein: 17.0,
      carbs: 21.2,
      fat: 53.8,
      fiber: 9.3,
      iron: 9.0,
      vitaminC: 0.0,
      zinc: 4.6,
      calcium: 426.0,
      b12: 0.0,
      folate: 98.0,
      magnesium: 95.0,
      potassium: 414.0,
      vitaminA: 3.0
    },
    bioavailabilityTips: [
      'Tahini is pure ground sesame seed paste. It is rich in highly absorbable calcium and healthy fats. Stir thoroughly to emulsify lipids.',
      'A supreme fat carrier to trigger fat-soluble vitamins (E, K) and carotenoids in raw greens.'
    ],
    pairingKeywords: ['fat', 'calcium', 'zinc', 'iron', 'dressing']
  },
  {
    id: 'ing_maple_syrup',
    name: 'Pure Maple Syrup',
    usdaId: '169722',
    category: 'sauce',
    isAcidic: false,
    nutrients: {
      calories: 260,
      protein: 0.0,
      carbs: 67.0,
      fat: 0.1,
      fiber: 0.0,
      iron: 1.2,
      vitaminC: 0.0,
      zinc: 1.5,
      calcium: 102.0,
      b12: 0.0,
      folate: 0.0,
      magnesium: 21.0,
      potassium: 212.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'A source of rapid carbohydrates and manganese. Serves as a perfect sweetener for oats or active workout recovery bars.',
      'Consume in moderation but appreciate its high trace mineral count relative to refined white sugars.'
    ],
    pairingKeywords: ['carb', 'sweetener']
  },
  {
    id: 'ing_apple_cider_vinegar',
    name: 'Apple Cider Vinegar',
    usdaId: '172242',
    category: 'sauce',
    isAcidic: true,
    nutrients: {
      calories: 21,
      protein: 0.0,
      carbs: 0.9,
      fat: 0.0,
      fiber: 0.0,
      iron: 0.2,
      vitaminC: 0.0,
      zinc: 0.0,
      calcium: 7.0,
      b12: 0.0,
      folate: 0.0,
      magnesium: 1.0,
      potassium: 73.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Contains acetic acid which blunts post-meal insulin spikes and coordinates muscle glycogen loading.',
      'Highly acidic; dilute ACV in a glass of water to keep tooth enamel safe.'
    ],
    pairingKeywords: ['acidic', 'acetic-acid', 'dressing']
  },

  // --- SPICES & SUPPLEMENTS ---
  {
    id: 'ing_nooch',
    name: 'Nutritional Yeast',
    usdaId: '1104992',
    category: 'supplement',
    isAcidic: false,
    nutrients: {
      calories: 333,
      protein: 50.0,
      carbs: 33.3,
      fat: 4.0,
      fiber: 20.0,
      iron: 5.0,
      vitaminC: 0.0,
      zinc: 12.0,
      calcium: 100.0,
      b12: 150.0,
      folate: 2340.0,
      magnesium: 129.0,
      potassium: 1600.0,
      vitaminA: 0.0,
      thiamin: 45.0,
      riboflavin: 40.0,
      niacin: 220.0,
      pantothenicAcid: 75.0,
      vitaminB6: 45.0,
      biotin: 25.0,
      choline: 180.0,
      phosphorus: 1000.0,
      selenium: 120.0,
      copper: 0.8,
      manganese: 0.6,
    },
    bioavailabilityTips: [
      'Nutritional yeast is the premier vegan source of active Vitamin B12. B12 absorption relies on intrinsic factor interactions.',
      'Because B12 is highly sensitive to extreme heat, sprinkle nutritional yeast onto finished bowls right before consumption rather than boiling it.'
    ],
    pairingKeywords: ['b12', 'zinc', 'protein', 'yeast']
  },
  {
    id: 'ing_turmeric',
    name: 'Turmeric',
    usdaId: '172231',
    category: 'supplement',
    isAcidic: false,
    nutrients: {
      calories: 312,
      protein: 9.7,
      carbs: 67.1,
      fat: 3.3,
      fiber: 22.7,
      iron: 55.0,
      vitaminC: 0.0,
      zinc: 4.5,
      calcium: 168.0,
      b12: 0.0,
      folate: 39.0,
      magnesium: 193.0,
      potassium: 2080.0,
      vitaminA: 0.0
    },
    bioavailabilityTips: [
      'Unlocked Curcumin. Curcumin has low baseline assimilation. Combine with a tiny pinch of black pepper (piperine multiplies absorption by 2000%) and a fat-soluble oil carrier.',
      'Blend raw turmeric with warm almond milk, a dash of black pepper, and avocado or coconut oil to super-charge Curcumin.'
    ],
    pairingKeywords: ['spice', 'curcumin']
  },
  {
    id: 'ing_black_pepper',
    name: 'Black Pepper',
    usdaId: '172228',
    category: 'supplement',
    isAcidic: false,
    nutrients: {
      calories: 251,
      protein: 10.4,
      carbs: 64.0,
      fat: 3.3,
      fiber: 25.3,
      iron: 9.7,
      vitaminC: 0.0,
      zinc: 1.4,
      calcium: 443.0,
      b12: 0.0,
      folate: 17.0,
      magnesium: 171.0,
      potassium: 1329.0,
      vitaminA: 15.0
    },
    bioavailabilityTips: [
      'Holds piperine, a strong digestive enhancer. Crucial to pair with ground turmeric to boost bioavailability of active curcumin molecules by 20-fold!',
      'Enhance savory plant plates with fresh ground pepper to aid trace nutrient transport.'
    ],
    pairingKeywords: ['piperine', 'synergist', 'spice']
  },
  {
    id: 'ing_mustard_seeds',
    name: 'Mustard Seed Powder',
    usdaId: '170914',
    category: 'supplement',
    isAcidic: false,
    nutrients: {
      calories: 508,
      protein: 26.1,
      carbs: 28.1,
      fat: 36.2,
      fiber: 12.2,
      iron: 9.2,
      vitaminC: 7.1,
      zinc: 6.1,
      calcium: 266.0,
      b12: 0.0,
      folate: 31.0,
      magnesium: 370.0,
      potassium: 738.0,
      vitaminA: 3.0
    },
    bioavailabilityTips: [
      'Mustard seeds are rich in raw active myrosinase enzyme. If adding to cooked cruciferous veggies (which have lost enzymes from heat), a tiny dust of raw mustard restores active sulforaphane chemical synthesis.',
      'An outstanding bio-booster to keep in your pantry split.'
    ],
    pairingKeywords: ['myrosinase', 'synergist', 'spice']
  },
  {
    id: 'ing_cacao_nibs',
    name: 'Cacao Nibs',
    usdaId: '169593',
    category: 'supplement',
    isAcidic: false,
    nutrients: {
      calories: 600,
      protein: 12.0,
      carbs: 30.0,
      fat: 52.0,
      fiber: 20.0,
      iron: 4.0,
      vitaminC: 0.0,
      zinc: 4.8,
      calcium: 73.0,
      b12: 0.0,
      folate: 32.0,
      magnesium: 499.0,
      potassium: 830.0,
      vitaminA: 5.0
    },
    bioavailabilityTips: [
      'Deep raw cacao delivers pure plant-based magnesium, iron, and flavonols. However, they contain mild calcium-binding oxalates. Eat away from massive calcium supplements to secure clear absorption paths.',
      'Blend into overnight oats to receive stable magnesium fuel.'
    ],
    pairingKeywords: ['magnesium', 'iron', 'antioxidant']
  },
  {
    id: 'ing_spirulina',
    name: 'Spirulina',
    usdaId: '170495',
    category: 'supplement',
    isAcidic: false,
    nutrients: {
      calories: 290,
      protein: 57.5,
      carbs: 23.9,
      fat: 7.7,
      fiber: 3.6,
      iron: 28.5,
      vitaminC: 10.1,
      zinc: 2.0,
      calcium: 120.0,
      b12: 0.0, // mostly inactive/pseudo-b12 analogs
      folate: 94.0,
      magnesium: 195.0,
      potassium: 1363.0,
      vitaminA: 29.0
    },
    bioavailabilityTips: [
      'Spirulina has exceptionally thin cell membranes instead of hard cellulose, making its high-density protein complexes extremely digest-accessible.',
      'Pair spirulina smoothies with acidic kiwi or orange slices to capture its massive iron stores.'
    ],
    pairingKeywords: ['iron', 'protein', 'superfood']
  }
];
