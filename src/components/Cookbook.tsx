/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Plus, 
  Trash2, 
  BookOpen, 
  Compass, 
  Sparkles, 
  Info, 
  Check, 
  Zap, 
  Heart, 
  Flame, 
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  X,
  Clock,
  Share2,
  Copy
} from 'lucide-react';
import { Ingredient, Recipe, RecipeIngredient, NutrientProfile, UserProfile } from '../types';
import { INGREDIENTS } from '../data/ingredients';
import { calculateRecipeNutrients, analyzeBioavailability, getSynergisticPairings } from '../utils/bioavailability';
import { serializePayload, deserializePayload } from '../utils/sharing';

export function formatIngredientQuantity(
  id: string,
  grams: number,
  unitPreference: 'metric' | 'imperial',
  category?: string
): string {
  if (unitPreference === 'metric') {
    return `${grams}g`;
  }

  // --- IMPERIAL HYBRID SCALE ---
  // A. Heavy proteins (Tofu, Tempeh, Vegan meat) -> oz or lbs
  if (id === 'ing_tofu' || id === 'ing_tempeh' || category === 'protein') {
    if (grams >= 350) {
      const lbs = Math.round((grams / 453.59) * 10) / 10;
      return lbs === 1 ? '1 lb' : `${lbs} lbs`;
    } else {
      const oz = Math.round((grams / 28.35) * 10) / 10;
      return `${oz} oz`;
    }
  }

  // B. Liquid condiments/sauces & sweet boosters -> tsp or tbsp or cup
  if (id === 'ing_lemon_juice' || id === 'ing_apple_cider_vinegar' || id === 'ing_lime_juice') {
    if (grams < 8) {
      const tsps = Math.round((grams / 5) * 2) / 2;
      return tsps === 1 ? '1 tsp' : `${tsps} tsps`;
    } else {
      const tbsps = Math.round((grams / 15) * 2) / 2;
      return tbsps === 1 ? '1 tbsp' : `${tbsps} tbsps`;
    }
  }

  if (id === 'ing_soy_sauce' || id === 'ing_maple_syrup' || id === 'ing_olive_oil' || id === 'ing_tahini' || id === 'ing_nutritional_yeast' || id === 'ing_nooch') {
    if (grams < 10) {
      const tsps = Math.round((grams / 5) * 2) / 2;
      return tsps === 1 ? '1 tsp' : `${tsps} tsps`;
    } else if (grams < 45) {
      const tbsps = Math.round((grams / 15) * 2) / 2;
      return tbsps === 1 ? '1 tbsp' : `${tbsps} tbsps`;
    } else {
      const cups = Math.round((grams / 240) * 4) / 4;
      return cups === 1 ? '1 cup' : `${cups} cups`;
    }
  }

  if (id === 'ing_garlic') {
    const cloves = Math.round(grams / 5);
    return cloves <= 1 ? '1 clove' : `${cloves} cloves`;
  }
  if (id === 'ing_black_pepper' || id === 'ing_turmeric') {
    const tsps = (grams / 4).toFixed(1);
    return Number(tsps) <= 0.5 ? '1/2 tsp' : `${tsps} tsp`;
  }

  // C. Small high-concentration seeds and nuts -> tbsp or oz
  if (category === 'nut-seed' || id === 'ing_chia_seeds' || id === 'ing_flaxseeds' || id === 'ing_hemp_seeds' || id === 'ing_pumpkin_seeds' || id === 'ing_almonds' || id === 'ing_walnuts' || id === 'ing_cashews' || id === 'ing_sunflower_seeds') {
    if (grams < 25) {
      const tbsps = Math.round((grams / 10) * 2) / 2;
      return tbsps === 1 ? '1 tbsp' : `${tbsps} tbsps`;
    } else {
      const oz = Math.round((grams / 28.35) * 10) / 10;
      return `${oz} oz`;
    }
  }

  // D. Grains / green fibers / vegetables -> Fractional cups or pounds/ounces
  let cupGramMultiplier = 0;
  if (id === 'ing_quinoa') cupGramMultiplier = 185;
  else if (id === 'ing_lentils') cupGramMultiplier = 190;
  else if (id === 'ing_beans') cupGramMultiplier = 190;
  else if (id === 'ing_chickpeas') cupGramMultiplier = 200;
  else if (id === 'ing_spinach') cupGramMultiplier = 30;
  else if (id === 'ing_kale') cupGramMultiplier = 60;
  else if (id === 'ing_lettuce') cupGramMultiplier = 35;
  else if (id === 'ing_arugula') cupGramMultiplier = 25;
  else if (id === 'ing_berries') cupGramMultiplier = 150;
  else if (id === 'ing_broccoli') cupGramMultiplier = 90;

  if (cupGramMultiplier > 0) {
    const cups = grams / cupGramMultiplier;
    if (cups >= 0.15) {
      const quarterCups = Math.round(cups * 4);
      if (quarterCups === 1) return '1/4 cup';
      if (quarterCups === 2) return '1/2 cup';
      if (quarterCups === 3) return '3/4 cup';
      if (quarterCups === 4) return '1 cup';
      return `${cups.toFixed(1)} cups`;
    }
  }

  // E. Fallback helper -> general oz
  const oz = Math.round((grams / 28.35) * 10) / 10;
  return `${oz} oz`;
}

interface ServingData {
  grams: number;
  label: string;
}

export function getServingData(ingredientId: string, category: string): ServingData {
  switch (ingredientId) {
    case 'ing_garlic':
      return { grams: 5, label: '5g (1 clove)' };
    case 'ing_lemon_juice':
      return { grams: 15, label: '15g (1 tbsp)' };
    case 'ing_nooch':
    case 'ing_nutritional_yeast':
      return { grams: 10, label: '10g (2 tbsp)' };
    case 'ing_chia_seeds':
    case 'ing_flax_seeds':
    case 'ing_flaxseeds':
      return { grams: 15, label: '15g (1 tbsp)' };
    case 'ing_pumpkin_seeds':
    case 'ing_hemp_seeds':
    case 'ing_almonds':
    case 'ing_walnuts':
    case 'ing_cashews':
    case 'ing_sunflower_seeds':
      return { grams: 30, label: '30g (~1 oz)' };
    case 'ing_black_pepper':
    case 'ing_mustard_seeds':
      return { grams: 2, label: '2g (1/2 tsp)' };
    case 'ing_tahini':
      return { grams: 16, label: '16g (1 tbsp)' };
    case 'ing_spinach':
    case 'ing_kale':
    case 'ing_swiss_chard':
    case 'ing_arugula':
    case 'ing_lettuce':
      return { grams: 85, label: '85g (~3 cups raw)' };
    case 'ing_broccoli':
    case 'ing_brussels_sprouts':
    case 'ing_cruciferous_veggies':
    case 'ing_cabbage':
    case 'ing_cauliflower':
      return { grams: 90, label: '90g (~1 cup cooked)' };
    case 'ing_sweet_potato':
      return { grams: 150, label: '150g (1 medium)' };
    case 'ing_tomato':
    case 'ing_tomatoes':
    case 'ing_bell_pepper':
    case 'ing_bell_peppers':
    case 'ing_carrots':
    case 'ing_beets':
      return { grams: 150, label: '150g (1 medium)' };
    case 'ing_orange':
    case 'ing_lemon':
    case 'ing_lime':
    case 'ing_grapefruit':
    case 'ing_apples':
    case 'ing_bananas':
      return { grams: 150, label: '150g (1 medium)' };
    case 'ing_blueberries':
    case 'ing_berries':
    case 'ing_strawberries':
    case 'ing_raspberries':
      return { grams: 150, label: '150g (~1 cup)' };
    case 'ing_avocado':
      return { grams: 100, label: '100g (1/2 fruit)' };
    case 'ing_oats':
    case 'ing_quinoa':
    case 'ing_brown_rice':
    case 'ing_buckwheat':
      return { grams: 45, label: '45g (~1/2 cup dry)' };
    case 'ing_lentils':
    case 'ing_tofu':
    case 'ing_tempeh':
    case 'ing_chickpeas':
    case 'ing_beans':
    case 'ing_kidney_beans':
    case 'ing_pinto_beans':
    default:
      if (category === 'nut-seed') {
        return { grams: 30, label: '30g (~1 oz)' };
      }
      return { grams: 100, label: '100g Reference' };
  }
}

export function getIngredientCups(id: string, grams: number): string | null {
  let cupGramMultiplier = 0;
  if (id === 'ing_quinoa' || id === 'ing_brown_rice' || id === 'ing_buckwheat') cupGramMultiplier = 185;
  else if (id === 'ing_lentils') cupGramMultiplier = 190;
  else if (id === 'ing_beans' || id === 'ing_kidney_beans' || id === 'ing_pinto_beans') cupGramMultiplier = 190;
  else if (id === 'ing_chickpeas') cupGramMultiplier = 200;
  else if (id === 'ing_spinach') cupGramMultiplier = 30;
  else if (id === 'ing_kale') cupGramMultiplier = 60;
  else if (id === 'ing_lettuce') cupGramMultiplier = 35;
  else if (id === 'ing_arugula') cupGramMultiplier = 25;
  else if (id === 'ing_berries' || id === 'ing_blueberries' || id === 'ing_strawberries' || id === 'ing_raspberries') cupGramMultiplier = 150;
  else if (id === 'ing_pumpkin_seeds') cupGramMultiplier = 130;
  else if (id === 'ing_hemp_seeds') cupGramMultiplier = 150;
  else if (id === 'ing_flaxseeds' || id === 'ing_chia_seeds') cupGramMultiplier = 150;
  else if (id === 'ing_sunflower_seeds') cupGramMultiplier = 130;
  else if (id === 'ing_walnuts') cupGramMultiplier = 115;
  else if (id === 'ing_almonds') cupGramMultiplier = 140;
  else if (id === 'ing_cashews') cupGramMultiplier = 130;
  else if (id === 'ing_broccoli' || id === 'ing_brussels_sprouts' || id === 'ing_cabbage' || id === 'ing_cauliflower' || id === 'ing_cruciferous_veggies') cupGramMultiplier = 90;
  else if (id === 'ing_oats') cupGramMultiplier = 90;

  if (cupGramMultiplier > 0) {
    const cups = grams / cupGramMultiplier;
    if (cups >= 0.1) {
      if (Math.abs(cups - 1) < 0.05) return '1 cup';
      if (Math.abs(cups - 0.5) < 0.05) return '1/2 cup';
      if (Math.abs(cups - 0.25) < 0.05) return '1/4 cup';
      if (Math.abs(cups - 0.33) < 0.05) return '1/3 cup';
      if (Math.abs(cups - 0.75) < 0.05) return '3/4 cup';
      return `${cups.toFixed(2)} cups`;
    }
  }
  return null;
}

export const NUTRIENTS_METADATA = [
  { key: 'calories', name: 'Calories', rda: 2000, unit: 'kcal', highlightClass: 'text-[#2d2a26]', isCore: true, group: 'macro' },
  { key: 'protein', name: 'Protein', rda: 50, unit: 'g', highlightClass: 'text-[#2d2a26]', isCore: true, group: 'macro' },
  { key: 'carbs', name: 'Carbs', rda: 275, unit: 'g', highlightClass: 'text-[#2d2a26]', isCore: true, group: 'macro' },
  { key: 'fat', name: 'Total Fat', rda: 78, unit: 'g', highlightClass: 'text-[#2d2a26]', isCore: true, group: 'macro' },
  { key: 'fiber', name: 'Dietary Fiber', rda: 28, unit: 'g', highlightClass: 'text-[#2d2a26]', isCore: true, group: 'macro' },
  
  { key: 'iron', name: 'Iron (Fe)', rda: 18, unit: 'mg', highlightClass: 'text-amber-800', isCore: true, group: 'minerals' },
  { key: 'zinc', name: 'Zinc (Zn)', rda: 11, unit: 'mg', highlightClass: 'text-indigo-700', isCore: true, group: 'minerals' },
  { key: 'calcium', name: 'Calcium (Ca)', rda: 1300, unit: 'mg', highlightClass: 'text-emerald-800', isCore: true, group: 'minerals' },
  { key: 'magnesium', name: 'Magnesium', rda: 420, unit: 'mg', highlightClass: 'text-pink-700', isCore: true, group: 'minerals' },
  { key: 'potassium', name: 'Potassium', rda: 4700, unit: 'mg', highlightClass: 'text-blue-700', isCore: true, group: 'minerals' },
  { key: 'phosphorus', name: 'Phosphorus (P)', rda: 700, unit: 'mg', highlightClass: 'text-teal-600', isCore: false, group: 'minerals' },
  { key: 'selenium', name: 'Selenium (Se)', rda: 55, unit: 'mcg', highlightClass: 'text-cyan-800', isCore: false, group: 'minerals' },
  { key: 'copper', name: 'Copper (Cu)', rda: 0.9, unit: 'mg', highlightClass: 'text-amber-700', isCore: false, group: 'minerals' },
  { key: 'manganese', name: 'Manganese (Mn)', rda: 2.3, unit: 'mg', highlightClass: 'text-fuchsia-700', isCore: false, group: 'minerals' },
  
  { key: 'vitaminC', name: 'Vitamin C', rda: 90, unit: 'mg', highlightClass: 'text-sky-700', isCore: true, group: 'vitamins' },
  { key: 'b12', name: 'Vitamin B12', rda: 2.4, unit: 'mcg', highlightClass: 'text-purple-700', isCore: true, group: 'vitamins' },
  { key: 'folate', name: 'Folate (B9)', rda: 400, unit: 'mcg', highlightClass: 'text-teal-700', isCore: true, group: 'vitamins' },
  { key: 'vitaminA', name: 'Vitamin A', rda: 900, unit: 'mcg', highlightClass: 'text-orange-700', isCore: true, group: 'vitamins' },
  { key: 'thiamin', name: 'Thiamin (B1)', rda: 1.2, unit: 'mg', highlightClass: 'text-indigo-600', isCore: false, group: 'vitamins' },
  { key: 'riboflavin', name: 'Riboflavin (B2)', rda: 1.3, unit: 'mg', highlightClass: 'text-violet-600', isCore: false, group: 'vitamins' },
  { key: 'niacin', name: 'Niacin (B3)', rda: 16, unit: 'mg', highlightClass: 'text-cyan-600', isCore: false, group: 'vitamins' },
  { key: 'pantothenicAcid', name: 'Pantothenate (B5)', rda: 5, unit: 'mg', highlightClass: 'text-rose-600', isCore: false, group: 'vitamins' },
  { key: 'vitaminB6', name: 'Vitamin B6', rda: 1.7, unit: 'mg', highlightClass: 'text-pink-600', isCore: false, group: 'vitamins' },
  { key: 'biotin', name: 'Biotin (B7)', rda: 30, unit: 'mcg', highlightClass: 'text-amber-600', isCore: false, group: 'vitamins' },
  { key: 'vitaminD', name: 'Vitamin D', rda: 20, unit: 'mcg', highlightClass: 'text-yellow-650', isCore: false, group: 'vitamins' },
  { key: 'vitaminE', name: 'Vitamin E', rda: 15, unit: 'mg', highlightClass: 'text-emerald-500', isCore: false, group: 'vitamins' },
  { key: 'vitaminK', name: 'Vitamin K', rda: 120, unit: 'mcg', highlightClass: 'text-lime-700', isCore: false, group: 'vitamins' },
  { key: 'choline', name: 'Choline', rda: 550, unit: 'mg', highlightClass: 'text-sky-800', isCore: false, group: 'vitamins' },
] as const;

export function getCorrectUSDAId(ingredientId: string, defaultUsdaId: string): string {
  const map: Record<string, string> = {
    ing_lentils: '172428', // Lentils, mature seeds, raw (SR Legacy)
    ing_tofu: '172449', // Tofu, raw, firm
    ing_pumpkin_seeds: '170188', // Pumpkin seed kernels, dried
    ing_spinach: '168433', // Spinach, raw
    ing_orange: '169097', // Oranges, raw, all commercial varieties
    ing_lemon_juice: '167747', // Lemon juice, raw
    ing_garlic: '169223', // Garlic, raw
    ing_hemp_seeds: '170148', // Seeds, hemp hulls
    ing_sweet_potato: '168482', // Sweet potato, raw, unprepared
    ing_avocado: '171705', // Avocados, raw, all commercial varieties
    ing_kale: '168421', // Kale, raw
    ing_nooch: '1104992', // Yeast, nutritional (Survey Food ID - exact match)
    ing_quinoa: '170685', // Quinoa, raw
    ing_swiss_chard: '170014', // Chard, swiss, raw
    ing_lettuce: '169248', // Lettuce, cos or romaine, raw
    ing_arugula: '168409', // Arugula, raw
    ing_tomatoes: '170457', // Tomatoes, red, ripe, raw, year round average
    ing_carrots: '170393', // Carrots, raw
    ing_beets: '169124', // Beets, raw
    ing_broccoli: '170379', // Broccoli, raw
    ing_cruciferous_veggies: '170379', // Broccoli, raw (representative)
    ing_onions: '170010', // Onions, raw
    ing_bell_peppers: '170108', // Peppers, sweet, red, raw
    ing_berries: '171731', // Blueberries, raw (representative)
    ing_beans: '173735', // Beans, black, mature seeds, raw
    ing_chickpeas: '173756', // Chickpeas (garbanzos), mature seeds, raw
    ing_tempeh: '174271', // Tempeh
    ing_flaxseeds: '169414', // Flaxseed
    ing_sunflower_seeds: '170562', // Sunflower seed kernels, dried
    ing_walnuts: '170187', // Walnuts, english, raw
    ing_almonds: '170567', // Almonds, raw
    ing_cashews: '170162', // Cashews, raw
    ing_turmeric: '172231', // Turmeric, ground
  };
  return map[ingredientId] || defaultUsdaId;
}

export interface CalculatedNutrient {
  key: string;
  name: string;
  unit: string;
  rda: number;
  valServ: number;
  pctRda: number;
  highlightClass: string;
}

export function getTopNutrients(item: any, servingGrams: number, limit: number = 6): CalculatedNutrient[] {
  const calculated = NUTRIENTS_METADATA
    .filter((nut) => nut.key !== 'calories')
    .map((nut) => {
      const val100g = item.nutrients[nut.key] || 0;
      const valServ = (val100g * servingGrams) / 100;
      const pctRda = nut.rda ? (valServ / nut.rda) * 100 : 0;
      return {
        key: nut.key,
        name: nut.name,
        unit: nut.unit,
        rda: nut.rda,
        valServ,
        pctRda,
        highlightClass: nut.highlightClass,
      };
    });

  // Sort descending by % RDA yield per serving
  const sorted = calculated.sort((a, b) => b.pctRda - a.pctRda);
  return sorted.slice(0, limit);
}

interface CookbookProps {
  recipes: Recipe[];
  onAddRecipe: (r: Recipe) => void;
  onDeleteRecipe: (id: string) => void;
  profile?: UserProfile;
  setProfile?: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export default function Cookbook({ recipes, onAddRecipe, onDeleteRecipe, profile, setProfile }: CookbookProps) {
  const [unitPreference, setUnitPreference] = useState<'metric' | 'imperial'>(() => {
    const saved = localStorage.getItem('plantpower_cookbook_unit_pref');
    if (saved === 'metric' || saved === 'imperial') return saved;
    return profile?.unitPreference || 'imperial';
  });

  const toggleUnitPreference = () => {
    const nextPref = unitPreference === 'metric' ? 'imperial' : 'metric';
    setUnitPreference(nextPref);
    localStorage.setItem('plantpower_cookbook_unit_pref', nextPref);
  };

  const [activeTab, setActiveTab] = useState<'cookbook' | 'ingredients' | 'recipe-finder'>('cookbook');
  const [ingQuery, setIngQuery] = useState('');
  const [expandedIngId, setExpandedIngId] = useState<string | null>(null);
  const [expandedNutrientId, setExpandedNutrientId] = useState<string | null>(null);
  const [selectedRecipeToView, setSelectedRecipeToView] = useState<Recipe | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [selectedIngredientModal, setSelectedIngredientModal] = useState<Ingredient | null>(null);
  const [copiedRecipeId, setCopiedRecipeId] = useState<string | null>(null);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');

  // New Recipe Form states
  const [showCreator, setShowCreator] = useState(false);
  const [creatorMode, setCreatorMode] = useState<'create' | 'import'>('create');
  const [newRecipeName, setNewRecipeName] = useState('');
  const [newRecipeDesc, setNewRecipeDesc] = useState('');
  const [newRecipeInstructions, setNewRecipeInstructions] = useState('');
  const [newRecipePrepTime, setNewRecipePrepTime] = useState(20);
  const [newRecipeServings, setNewRecipeServings] = useState(2);
  const [addedIngredients, setAddedIngredients] = useState<RecipeIngredient[]>([]);
  const [selectedIngToAddId, setSelectedIngToAddId] = useState(INGREDIENTS[0].id);
  const [ingToAddQuantity, setIngToAddQuantity] = useState(100);

  // Recipe Finder states
  const [selectedFinderIds, setSelectedFinderIds] = useState<string[]>([]);
  const [recipeFinderQuery, setRecipeFinderQuery] = useState('');
  const [expandedFinderSections, setExpandedFinderSections] = useState<Record<string, boolean>>({
    protein: false,
    grain: false,
    'nut-seed': false,
    vegetable: false,
    fruit: false,
    sauce: false,
    supplement: false,
  });

  // Filtered ingredients for directory list
  const filteredIngredients = INGREDIENTS.filter((ing) =>
    ing.name.toLowerCase().includes(ingQuery.toLowerCase()) ||
    ing.category.toLowerCase().includes(ingQuery.toLowerCase()) ||
    ing.pairingKeywords.some((k) => k.toLowerCase().includes(ingQuery.toLowerCase()))
  );

  const handleAddIngredientToRecipe = () => {
    if (!selectedIngToAddId) return;
    const exists = addedIngredients.find((i) => i.ingredientId === selectedIngToAddId);
    if (exists) {
      setAddedIngredients(
        addedIngredients.map((i) =>
          i.ingredientId === selectedIngToAddId
            ? { ...i, quantityGrams: i.quantityGrams + ingToAddQuantity }
            : i
        )
      );
    } else {
      setAddedIngredients([...addedIngredients, { ingredientId: selectedIngToAddId, quantityGrams: ingToAddQuantity }]);
    }
  };

  const handleRemoveRecipeIngredient = (id: string) => {
    setAddedIngredients(addedIngredients.filter((i) => i.ingredientId !== id));
  };

  // Live Calculations based on active recipe ingredient inputs
  const liveNutrients = calculateRecipeNutrients(addedIngredients);
  const liveBio = analyzeBioavailability(addedIngredients);

  const handleCommitRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecipeName || addedIngredients.length === 0) return;

    const instructionsArray = newRecipeInstructions
      .split('\n')
      .map((i) => i.trim())
      .filter((i) => i.length > 0);

    const completeRecipe: Recipe = {
      id: `recipe_${Date.now()}`,
      name: newRecipeName,
      description: newRecipeDesc || 'A nutritious custom plant-powered dish.',
      ingredients: addedIngredients,
      instructions: instructionsArray.length > 0 ? instructionsArray : ['Mix ingredients and digest mindfully.'],
      prepTimeMinutes: Number(newRecipePrepTime),
      isCustom: true,
      totalNutrients: liveNutrients,
      bioavailabilityPrepSuggestions: liveBio.tips,
      servings: Number(newRecipeServings) || 2
    };

    onAddRecipe(completeRecipe);

    // Reset Form
    setNewRecipeName('');
    setNewRecipeDesc('');
    setNewRecipeInstructions('');
    setNewRecipePrepTime(20);
    setNewRecipeServings(2);
    setAddedIngredients([]);
    setShowCreator(false);
  };

  // Pairing Finder Logic
  const handleToggleFinderCheckbox = (id: string) => {
    if (selectedFinderIds.includes(id)) {
      setSelectedFinderIds(selectedFinderIds.filter((fid) => fid !== id));
    } else {
      setSelectedFinderIds([...selectedFinderIds, id]);
    }
  };

  const activePairings = getSynergisticPairings(selectedFinderIds);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Tab Navigation header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-clay pb-2 gap-4">
        <div className="flex items-center space-x-3">
          <BookOpen className="w-6 h-6 text-sage" />
          <div>
            <div className="flex items-center space-x-3 flex-wrap gap-2">
              <h2 className="font-serif font-bold text-2xl text-[#2d2a26] tracking-tight animate-fade-in">Nutrition & Cookbook</h2>
              <button
                id="cookbook_unit_toggle_btn"
                onClick={toggleUnitPreference}
                className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border border-clay bg-[#efebe3] hover:bg-clay/50 text-stone-700 transition cursor-pointer select-none"
                title="Switch units between metric and imperial"
              >
                {unitPreference === 'metric' ? '🇨🇭 Metric (g)' : '🇺🇸 Imperial (cup, oz, tbsp)'}
              </button>
            </div>
            <p className="text-xs text-stone-400 font-medium my-0.5">Synergistic food compounding and automated macro metrics.</p>
          </div>
        </div>

        <div className="flex flex-wrap bg-[#efebe3] p-1 rounded-2xl border border-clay self-start max-w-full gap-0.5 sm:gap-0">
          <button
            id="cookbook_view_recipes_tab"
            onClick={() => setActiveTab('cookbook')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'cookbook'
                ? 'bg-white text-sage-dark shadow-sm border border-clay/35'
                : 'text-stone-500 hover:text-stone-850'
            }`}
          >
            Cookbook Recipes
          </button>
          <button
            id="cookbook_ingredients_tab"
            onClick={() => setActiveTab('ingredients')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'ingredients'
                ? 'bg-white text-sage-dark shadow-sm border border-clay/35'
                : 'text-stone-500 hover:text-stone-850'
            }`}
          >
            USDA Ingredient Library
          </button>
          <button
            id="cookbook_recipe_finder_tab"
            onClick={() => setActiveTab('recipe-finder')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'recipe-finder'
                ? 'bg-white text-sage-dark shadow-sm border border-clay/35'
                : 'text-stone-500 hover:text-stone-850'
            }`}
          >
            🔍 Recipe Finder
          </button>
        </div>
      </div>

      {/* RENDER VIEW: COOKBOOK RECIPES */}
      {activeTab === 'cookbook' && (
        <div className="space-y-8">
          {/* Main Action Banner */}
          <div className="flex justify-between items-center">
            <h3 className="font-serif font-bold text-xl text-[#2d2a26] tracking-tight flex items-center gap-2">
              <Compass className="w-5 h-5 text-sage" />
              Preloaded & Custom Recipes
            </h3>

            <button
              id="show_recipe_creator_btn"
              onClick={() => setShowCreator(!showCreator)}
              className="bg-sage hover:bg-sage-dark text-white font-bold py-2 px-4 rounded-xl text-xs transition flex items-center gap-1 shadow-sm"
            >
              {showCreator ? 'Close Form' : 'Add Custom Recipe'}
            </button>
          </div>

          {/* Collapsible Recipe Creator Form */}
          {showCreator && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-stone-50 border border-stone-250 rounded-3xl p-6 md:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 border-b border-[#efebe3] gap-3">
                <h4 className="font-serif font-bold text-[#2d2a26] text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-sage" />
                  Recipe Intake Hub
                </h4>
                <div className="flex gap-1 p-1 bg-[#efebe3] rounded-xl self-stretch sm:self-auto">
                  <button
                    type="button"
                    onClick={() => { setCreatorMode('create'); setImportError(''); setImportSuccess(''); }}
                    className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition cursor-pointer outline-none ${
                      creatorMode === 'create'
                        ? 'bg-white text-sage-dark shadow-xs font-bold'
                        : 'text-stone-500 hover:text-stone-850 font-bold'
                    }`}
                  >
                    Draft Manually
                  </button>
                  <button
                    type="button"
                    onClick={() => { setCreatorMode('import'); setImportError(''); setImportSuccess(''); }}
                    className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition cursor-pointer outline-none ${
                      creatorMode === 'import'
                        ? 'bg-white text-sage-dark shadow-xs font-bold'
                        : 'text-stone-500 hover:text-stone-850 font-bold'
                    }`}
                  >
                    Import Payload
                  </button>
                </div>
              </div>

              {creatorMode === 'import' ? (
                <div className="space-y-4 animate-fade-in">
                  <p className="text-xs text-stone-500 leading-relaxed font-sans font-medium">
                    Paste a valid <strong>PlantPower Base64 serialized recipe payload string</strong> down here. The engine will parse it securely and append it to your custom active cookbook library instantly.
                  </p>
                  
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    setImportError('');
                    setImportSuccess('');
                    if (!importText.trim()) {
                      setImportError('Please paste a valid PlantPower compressed string.');
                      return;
                    }
                    try {
                      const unpacked = deserializePayload(importText);
                      if (unpacked.type === 'recipe') {
                        const item = unpacked.data as Recipe;
                        if (recipes.some((itm) => itm.id === item.id || itm.name === item.name)) {
                          setImportError(`"${item.name}" is already present in your active library.`);
                          return;
                        }
                        onAddRecipe({ ...item, isCustom: true });
                        setImportSuccess(`Success! Decoded and committed dynamic recipe: "${item.name}".`);
                        setImportText('');
                        setTimeout(() => {
                          setShowCreator(false);
                          setImportSuccess('');
                        }, 2500);
                      } else {
                        setImportError('Payload parsed successfully but it is not a recipe.');
                      }
                    } catch (err: any) {
                      setImportError(err.message || 'Verification failed. Input string was malformed.');
                    }
                  }} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Payload String</label>
                      <textarea
                        id="recipe_import_textarea"
                        placeholder="Paste PLANTPOWER_RECIPE_v1... string here"
                        rows={4}
                        value={importText}
                        onChange={(e) => setImportText(e.target.value)}
                        className="w-full bg-white border border-clay rounded-xl px-4 py-2.5 text-xs font-mono text-stone-700 outline-none resize-none"
                        required
                      />
                    </div>

                    {importError && (
                      <div className="p-3 bg-red-50 text-red-600 text-xs font-semibold rounded-xl border border-red-200">
                        ⚠️ {importError}
                      </div>
                    )}
                    {importSuccess && (
                      <div className="p-3 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-xl border border-emerald-200">
                        ✓ {importSuccess}
                      </div>
                    )}

                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        className="bg-sage hover:bg-sage-dark text-white font-bold py-2 px-6 rounded-xl text-xs transition cursor-pointer shadow-sm"
                      >
                        Decode & Import Recipe
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setImportText("PLANTPOWER_RECIPE_v1:JTdCJTIydHlwZSUyMiUzQSUyMnJlY2lwZSUyMiUyQyUyMnZlcnNpb24lMjIlM0ElMjIxLjAlMjIlMkMlMjJkYXRhJTIyJTNBJTdCJTIyaWQlMjIlM0ElMjJyYWNpcGVfc2FtcGxlXzEyMyUyMiUyQyUyMm5hbWUlMjIlM9ElMjJNZXRhYm9saWMlMjBBbWlubyUyMkJlZXRyb290JTIwUG93ZXIlMjBUb2FzdCUyMiUyQyUyMmRlc2NyaXB0aW9uJTIyJTNBJTIyQm9vc3RzJTIwdmFzY3VsYXIlMjBveHlnZW4lMjBhbmQlMjB6aW5jJTIwYWJzb3JwdGlvbi4lMjIlMkMlMjJpbmdyZWRpZW50cyUyMiUzQSU1QiU3QiUyMmluZ3JlZGllbnRJZCUyMiUzQSUyMmluZ19wdW1wa2luX3NlZWRzJTIyJTJDJTIycXVhbnRpdHlHcmFtcyUyMiUzQTUwJTdEJTJDJTdCJTIyaW5ncmVkaWVudElkJTIyJTNBJTIyaW5nX2dhcmxpYyUyMiUyQyUyMnF1YW50aXR5R3JhbXMlMjIlM0ExMCU3RCU1RCUyQyUyMmluc3RydWN0aW9ucyUyMiUzQSU1QiUyMkNydXNoJTIwZ2FybGljJTIwYW5kJTIwbGV5JTIwc2l0JTIwMTAlMjBtaW5zLiUyMiUyQyUyMkRvYXN0JTIwcHVtcGtpbiUyMHNlZWRzJTIwYW5kJTIwbWFzaCUyMHdpdGglMjBzYWx0LiUyMiU1RCUyQyUyMnByZXBUaW1lTWludXRlcyUyMiUzQTExJTdEJTJDJTIyY3JlYXRlZE9uJTIyJTNBJTIyMjAyNi0wNS0yN1QwNDoxMzozNlolMjIlN0Q=");
                        }}
                        className="bg-[#efebe3] text-[#423f3a] hover:bg-clay text-[10px] font-bold py-2.5 px-4 rounded-xl transition cursor-pointer"
                      >
                        Load Seed Example
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <form onSubmit={handleCommitRecipe} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* General inputs */}
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Recipe Name</label>
                      <input
                        id="new_recipe_name_input"
                        type="text"
                        placeholder="e.g. Iron Hammer Spinach Tofu Scramble"
                        value={newRecipeName}
                        onChange={(e) => setNewRecipeName(e.target.value)}
                        className="w-full bg-white border border-clay rounded-xl px-4 py-2.5 text-sm text-[#2d2a26] font-semibold focus:ring-1 focus:ring-sage outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Description</label>
                      <input
                        id="new_recipe_desc_input"
                        type="text"
                        placeholder="Quick high-protein breakfast formulated to bypass phytic acid blockages."
                        value={newRecipeDesc}
                        onChange={(e) => setNewRecipeDesc(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-xs text-stone-700 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Instructions (One step per line)</label>
                      <textarea
                        id="new_recipe_instructions_input"
                        placeholder="Step 1: Raw spinach cooked at low temperature with garlic.&#10;Step 2: Add firm cubical tofu and raw pumpkin seeds.&#10;Step 3: Squeeze 1/2 fresh orange right before eating!"
                        rows={3}
                        value={newRecipeInstructions}
                        onChange={(e) => setNewRecipeInstructions(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-xs text-stone-700 outline-none resize-none font-medium"
                      />
                    </div>
                  </div>

                  {/* Add Ingredients card */}
                  <div className="space-y-4 bg-white p-5 rounded-2xl border border-clay shadow-sm">
                    <h5 className="text-[11px] font-bold uppercase tracking-wider text-sage">Add Seeded Ingredients</h5>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Ingredient</label>
                        <select
                          id="new_recipe_ing_select"
                          value={selectedIngToAddId}
                          onChange={(e) => setSelectedIngToAddId(e.target.value)}
                          className="w-full bg-[#faf9f6]/95 border border-clay rounded-xl p-2 text-xs text-[#2d2a26] focus:outline-none"
                        >
                          {INGREDIENTS.map((ing) => (
                            <option key={ing.id} value={ing.id}>{ing.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Weight (Grams)</label>
                        <input
                          id="new_recipe_ing_weight_input"
                          type="number"
                          value={ingToAddQuantity}
                          onChange={(e) => setIngToAddQuantity(Number(e.target.value))}
                          className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs text-stone-800"
                        />
                      </div>

                      <button
                        id="add_ing_to_recipe_btn"
                        type="button"
                        onClick={handleAddIngredientToRecipe}
                        className="w-full bg-stone-800 hover:bg-stone-900 text-white font-bold py-2 rounded-xl text-xs transition"
                      >
                        Push Ingredient
                      </button>
                    </div>
                  </div>
                </div>

                {/* Listed Ingredients Grid summary */}
                {addedIngredients.length > 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-3">
                    {/* Added listing */}
                    <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-stone-200 space-y-3">
                      <h5 className="text-xs font-black text-stone-750">Selected Compounds</h5>
                      <div className="divide-y divide-stone-100 max-h-56 overflow-y-auto">
                        {addedIngredients.map((item) => {
                          const details = INGREDIENTS.find((i) => i.id === item.ingredientId);
                          if (!details) return null;
                          return (
                            <div key={item.ingredientId} className="flex justify-between items-center py-2 text-xs">
                              <span className="font-bold text-stone-700">{details.name}</span>
                              <div className="flex items-center space-x-3">
                                <span className="font-mono text-stone-400 font-bold">
                                  {formatIngredientQuantity(item.ingredientId, item.quantityGrams, unitPreference, details.category)}
                                </span>
                                <button
                                  id={`remove_recipe_ing_btn_${item.ingredientId}`}
                                  type="button"
                                  onClick={() => handleRemoveRecipeIngredient(item.ingredientId)}
                                  className="text-stone-400 hover:text-red-500 transition"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Live Macro Dashboard values */}
                    <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
                      <h5 className="text-xs font-black text-stone-750">Integrated Calculator Summary</h5>
                      <div className="grid grid-cols-2 gap-3 font-mono text-center">
                        <div className="bg-[#efebe3] p-2 rounded-xl">
                          <span className="text-[9px] text-stone-500 uppercase font-black tracking-wider block">Calories</span>
                          <span className="text-sm font-bold text-[#2d2a26]">{liveNutrients.calories || 0}kcal</span>
                        </div>
                        <div className="bg-[#efebe3] p-2 rounded-xl">
                          <span className="text-[9px] text-[#525e52] uppercase font-black tracking-wider block">Protein</span>
                          <span className="text-sm font-bold text-sage-dark">{liveNutrients.protein || 0}g</span>
                        </div>
                        <div className="bg-[#efebe3] p-2 rounded-xl">
                          <span className="text-[9px] text-[#525e52] uppercase font-black tracking-wider block">Iron</span>
                          <span className="text-sm font-bold text-sage-dark">{liveNutrients.iron || 0}mg</span>
                        </div>
                        <div className="bg-[#efebe3] p-2 rounded-xl">
                          <span className="text-[9px] text-[#525e52] uppercase font-black tracking-wider block">Vitamin C</span>
                          <span className="text-sm font-bold text-sage-dark">{liveNutrients.vitaminC || 0}mg</span>
                        </div>
                      </div>

                      {/* Display warning or synergies discovered in live form */}
                      <div className="space-y-2 text-[11px] leading-relaxed">
                        {liveBio.synergies.map((syn, idx) => (
                          <div key={idx} className="bg-emerald-50/60 border border-emerald-100 text-emerald-800 rounded-xl p-2.5 flex gap-2 font-medium">
                            <Zap className="w-4 h-4 text-emerald-600 shrink-0" />
                            <div>
                              <strong className="block">{syn.title}</strong>
                              <span>{syn.tip}</span>
                            </div>
                          </div>
                        ))}
                        {liveBio.warnings.map((warn, idx) => (
                          <div key={idx} className="bg-amber-50/60 border border-amber-100 text-amber-800 rounded-xl p-2.5 flex gap-2 font-medium">
                            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 animate-bounce" />
                            <span>{warn}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap justify-between items-center pt-2 gap-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-stone-500 font-medium">Estimated Prep:</span>
                      <input
                        id="new_recipe_prep_time_input"
                        type="number"
                        value={newRecipePrepTime}
                        onChange={(e) => setNewRecipePrepTime(Number(e.target.value))}
                        className="bg-white border border-stone-200 rounded-lg px-2 py-1 w-16 text-xs text-center font-bold"
                      />
                      <span className="text-xs text-stone-500">Mins</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-stone-500 font-medium">Servings:</span>
                      <input
                        id="new_recipe_servings_input"
                        type="number"
                        value={newRecipeServings}
                        onChange={(e) => setNewRecipeServings(Math.max(1, Number(e.target.value)))}
                        className="bg-white border border-stone-200 rounded-lg px-2 py-1 w-12 text-xs text-center font-bold"
                        min={1}
                      />
                    </div>
                  </div>

                  <button
                    id="submit_new_recipe_btn"
                    type="submit"
                    disabled={addedIngredients.length === 0}
                    className="bg-sage hover:bg-sage-dark disabled:opacity-50 text-white font-bold text-xs py-2 px-6 rounded-xl transition shadow-sm cursor-pointer"
                  >
                    Commit Recipe to Local Storage
                  </button>
                </div>
              </form>
              )}
            </motion.div>
          )}

          {/* Recipes Matrix Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
            {recipes.map((recipe) => {
              const rNutrients = recipe.totalNutrients || calculateRecipeNutrients(recipe.ingredients);
              const servings = recipe.servings || 1;
              const perServingNutrients = {
                calories: Math.round(rNutrients.calories / servings),
                protein: Number((rNutrients.protein / servings).toFixed(1)),
                fat: Number((rNutrients.fat / servings).toFixed(1)),
                carbs: Number((rNutrients.carbs / servings).toFixed(1)),
                iron: Number((rNutrients.iron / servings).toFixed(1)),
                zinc: Number(((rNutrients.zinc || 0) / servings).toFixed(1)),
                vitaminC: Number((rNutrients.vitaminC / servings).toFixed(1))
              };

              return (
                <div 
                  key={recipe.id} 
                  id={`recipe_card_view_${recipe.id}`}
                  onClick={() => {
                    setSelectedRecipeToView(recipe);
                    setCompletedSteps([]);
                  }}
                  className="bg-white border border-clay rounded-[28px] p-6 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-sage hover:-translate-y-0.5 transition duration-300 cursor-pointer group"
                >
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-3 text-left">
                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-lg text-[#2d2a26] tracking-tight group-hover:text-sage-dark transition-colors">{recipe.name}</h4>
                        <p className="text-stone-400 text-xs font-medium leading-normal">{recipe.description}</p>
                      </div>

                      <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 shrink-0 justify-between sm:justify-start border-t border-clay/20 pt-2 sm:border-0 sm:pt-0 mt-1 sm:mt-0">
                        <div className="flex items-center space-x-2">
                          {recipe.isCustom && (
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-sand text-sage uppercase font-mono border border-clay/50 animate-pulse">
                              Custom
                            </span>
                          )}
                          <span className="text-[10px] font-mono font-bold bg-[#efebe3] border border-clay/40 px-2 py-0.5 rounded text-[#423f3a]">
                            ⏱️ {recipe.prepTimeMinutes}m
                          </span>
                        </div>
                        <span className="text-[10px] font-sans font-bold bg-stone-100 border border-stone-200/60 px-2.5 py-0.5 rounded text-stone-500 block text-right">
                          Makes {servings} {servings === 1 ? 'serving' : 'servings'}
                        </span>
                      </div>
                    </div>

                    {/* Dynamic summary stats row (per serving) */}
                    <div>
                      <div className="flex justify-between items-center mb-2 flex-wrap gap-2">
                        <span className="text-[9.5px] font-bold uppercase tracking-wider text-sage font-mono block">
                          Nutrients Contributed Per Serving:
                        </span>
                        <span className="text-[10px] font-mono font-black text-stone-850 bg-stone-50 border border-stone-200 px-2 py-0.5 rounded-lg shrink-0">
                          🔥 {perServingNutrients.calories} kcal
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 bg-[#efebe3]/15 p-2 rounded-2xl border border-clay/15">
                        {NUTRIENTS_METADATA.filter(n => n.key !== 'calories' && n.isCore).map((nut) => {
                          const val = rNutrients[nut.key as keyof NutrientProfile] || 0;
                          const valServ = val / servings;
                          if (valServ <= 0) return null;

                          const formattedVal = valServ >= 1 ? valServ.toFixed(1) : valServ.toFixed(2);
                          return (
                            <span 
                              key={nut.key} 
                              id={`recipe_card_nut_${recipe.id}_${nut.key}`}
                              className="text-[9.5px] font-mono bg-white border border-clay/35 rounded-lg px-2 py-1 flex items-center gap-1 shrink-0"
                            >
                              <span className={`font-black uppercase tracking-wider ${nut.highlightClass}`}>{nut.name.replace(/\s*\(.*\)/, '')}:</span>
                              <span className="font-extrabold text-[#2d2a26]">{formattedVal}{nut.unit}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-5 mt-5 border-t border-stone-100">
                    <div className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                      Ingredients Quantity: {recipe.ingredients.length} items
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] text-sage font-bold group-hover:translate-x-0.5 transition-all flex items-center gap-1">
                        View Details <span className="text-[12px]">→</span>
                      </span>

                      <div className="flex items-center space-x-1.5">
                        <button
                          id={`share_recipe_btn_${recipe.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            const code = serializePayload('recipe', recipe);
                            navigator.clipboard.writeText(code);
                            setCopiedRecipeId(recipe.id);
                            setTimeout(() => setCopiedRecipeId(null), 2000);
                          }}
                          className="text-stone-400 hover:text-sage transition p-1.5 rounded-lg hover:bg-stone-50 flex items-center justify-center cursor-pointer"
                          title="Copy share payload to clipboard"
                        >
                          {copiedRecipeId === recipe.id ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Share2 className="w-4 h-4" />
                          )}
                        </button>

                        {recipe.isCustom && (
                          <button
                            id={`delete_recipe_btn_${recipe.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteRecipe(recipe.id);
                            }}
                            className="text-stone-400 hover:text-red-500 transition p-1.5 rounded-lg hover:bg-stone-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* RENDER VIEW: INGREDIENTS LIBRARY */}
      {activeTab === 'ingredients' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-stretch justify-between animate-fade-in">
            <div>
              <h3 className="font-serif font-bold text-xl text-[#2d2a26] tracking-tight">USDA Local Database Index</h3>
              <p className="text-xs text-stone-400 font-medium">Comprehensive nutrition metrics for vegan optimization.</p>
            </div>

            {/* Quick search input */}
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                id="ingredient_search_input"
                type="text"
                placeholder="Search lentils, tofu, zinc, raw..."
                value={ingQuery}
                onChange={(e) => setIngQuery(e.target.value)}
                className="w-full bg-[#faf9f6] border border-clay rounded-xl pl-10 pr-4 py-2 text-xs text-[#2d2a26] outline-none focus:ring-1 focus:ring-sage"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIngredients.map((item) => {
              const serving = getServingData(item.id, item.category);
              const topNutrients = getTopNutrients(item, serving.grams, 6);

              return (
                <div 
                  key={item.id} 
                  id={`ingredient_card_${item.id}`}
                  onClick={() => setSelectedIngredientModal(item)}
                  className="bg-white border border-clay rounded-[28px] p-5 shadow-sm space-y-4 hover:border-sage-dark hover:shadow-md transition duration-300 flex flex-col justify-between cursor-pointer group"
                  title="Click to open full bio-analysis & nutritional details"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1">
                        <div className="flex gap-1.5 items-center flex-wrap">
                          <span className="text-[9.5px] font-mono tracking-widest font-bold uppercase px-2 py-0.5 rounded bg-sand border border-clay/45 text-sage group-hover:bg-sage group-hover:text-white transition-colors duration-300">
                            {item.category}
                          </span>
                          <span className="text-[9.5px] font-mono text-stone-400 font-bold bg-[#efebe3]/30 px-1.5 py-0.5 rounded border border-clay/25">
                            {serving.label}
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-[#2d2a26] text-base mt-2 leading-snug tracking-tight group-hover:text-sage-dark transition-colors duration-300">{item.name}</h4>
                      </div>
                      
                      {/* Special Calories Display */}
                      <div className="bg-[#efebe3] border border-clay/30 rounded-2xl px-3 py-1.5 text-center shrink-0 min-w-[70px] shadow-2xs group-hover:bg-[#efebe3]/75 transition-colors duration-300">
                        <span className="text-[8px] text-stone-500 uppercase font-bold tracking-wider block">Energy</span>
                        <span className="font-mono text-xs font-black text-stone-850 block mt-0.5">
                          {Math.round((item.nutrients.calories * serving.grams) / 100)} <span className="text-[9px] text-stone-400 font-bold">kcal</span>
                        </span>
                      </div>
                    </div>

                    {/* Top 6 Nutrients Grid with Enlarged Fonts */}
                    <div className="grid grid-cols-3 gap-2 text-center font-mono">
                      {topNutrients.map((nut) => {
                        const formattedServ = nut.valServ % 1 === 0 ? nut.valServ.toString() : nut.valServ.toFixed(1);
                        const formattedPct = nut.pctRda.toFixed(0);
                        let abbrev = nut.name;
                        if (abbrev === 'Calories') abbrev = 'Calories';
                        else if (abbrev === 'Protein') abbrev = 'Protein';
                        else if (abbrev === 'Carbs') abbrev = 'Carbs';
                        else if (abbrev === 'Total Fat') abbrev = 'Fat';
                        else if (abbrev === 'Dietary Fiber') abbrev = 'Fiber';
                        else if (abbrev === 'Iron (Fe)') abbrev = 'Iron';
                        else if (abbrev === 'Zinc (Zn)') abbrev = 'Zinc';
                        else if (abbrev === 'Calcium (Ca)') abbrev = 'Calcium';
                        else if (abbrev === 'Vitamin C') abbrev = 'Vit C';
                        else if (abbrev === 'Vitamin B12') abbrev = 'Vit B12';

                        return (
                          <div key={nut.key} className="p-2 flex flex-col justify-between bg-[#efebe3]/15 rounded-xl border border-clay/20 group-hover:bg-[#efebe3]/35 transition-colors duration-300">
                            <span className="text-stone-500 block text-[8.5px] font-black uppercase tracking-wider truncate px-0.5" title={nut.name}>
                              {abbrev}
                            </span>
                            <span className={`font-black text-xs block truncate leading-none mt-1 ${nut.highlightClass}`}>
                              {formattedServ}<span className="text-[8px] font-medium text-stone-500/80 ml-0.5">{nut.unit}</span>
                            </span>
                            <span className="text-[9.5px] text-emerald-800 font-black block leading-none mt-1.5">
                              {formattedPct}%
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100/80 text-[10px] text-sage-dark font-extrabold flex items-center justify-center gap-1 group-hover:translate-x-0.5 transition-transform duration-300 mt-1">
                    <span>View Bio-Analysis & Nutrients →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* RENDER VIEW: SYNERGISTIC recipe-finder */}
      {activeTab === 'recipe-finder' && (
        <div className="space-y-8 bg-white border border-clay rounded-[28px] p-6 md:p-8 shadow-sm">
          <div>
            <h3 className="font-serif font-bold text-xl text-[#2d2a26] tracking-tight flex items-center gap-2 animate-fade-in">
              <Sparkles className="w-5 h-5 text-sage animate-spin-slow" />
              Bioavailability & Recipe Finder
            </h3>
            <p className="text-xs text-stone-400 font-medium mt-0.5">
              Select multiple ingredients from our checklist to let our **Bioavailability Engine** model molecular interactions, discover synergies, and match recipes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2 animate-fade-in items-start">
            {/* Checkbox columns - sticky on desktop, grid on mobile/tablet */}
            <div className="lg:col-span-1 border border-clay rounded-2xl p-5 space-y-4 lg:h-[750px] overflow-y-auto bg-[#faf9f6]/95 lg:sticky lg:top-6 shadow-xs flex flex-col">
              <div className="flex justify-between items-center pb-2 border-b border-clay/40 shrink-0">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-sage">Ingredient Checklist</h4>
                {selectedFinderIds.length > 0 && (
                  <button 
                    id="finder_clear_all_btn"
                    onClick={() => setSelectedFinderIds([])}
                    className="text-[10px] text-stone-500 hover:text-red-500 font-bold transition active:scale-95 cursor-pointer"
                  >
                    Clear Checks ({selectedFinderIds.length})
                  </button>
                )}
              </div>

              {/* Dynamic search bar for scalability */}
              <div className="relative shrink-0">
                <input
                  type="text"
                  placeholder="Search 100+ ingredients..."
                  value={recipeFinderQuery}
                  onChange={(e) => setRecipeFinderQuery(e.target.value)}
                  className="w-full bg-white border border-clay rounded-xl px-3 ml-0 py-1.5 pl-8 text-xs focus:ring-1 focus:ring-sage focus:border-sage outline-hidden placeholder:text-stone-400 font-medium text-[#2d2a26]"
                />
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
                {recipeFinderQuery && (
                  <button
                    onClick={() => setRecipeFinderQuery('')}
                    className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Selected Pills Overlay (Highly Scalable UX Feature) */}
              {selectedFinderIds.length > 0 && (
                <div className="bg-white border border-clay/55 p-3 rounded-xl space-y-1.5 shadow-3xs shrink-0 max-h-[140px] overflow-y-auto">
                  <span className="text-[8.5px] font-black uppercase tracking-widest text-[#5e775e] font-mono block">
                    Current Selections ({selectedFinderIds.length}):
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {selectedFinderIds.map(id => {
                      const ing = INGREDIENTS.find(i => i.id === id);
                      if (!ing) return null;
                      return (
                        <span 
                          key={id} 
                          className="inline-flex items-center gap-1 bg-[#efebe3]/60 text-[10px] font-bold text-stone-750 px-2 py-0.5 rounded-lg border border-clay/40 max-w-full"
                        >
                          <span className="truncate max-w-[120px]">{ing.name}</span>
                          <button
                            onClick={() => handleToggleFinderCheckbox(id)}
                            className="text-stone-450 hover:text-red-600 transition cursor-pointer"
                            title={`Remove ${ing.name}`}
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Scrollable list container */}
              <div className="flex-1 overflow-y-auto min-h-[250px] lg:min-h-0">
                {(() => {
                  const CATEGORIES_CONFIG = [
                    { key: 'protein', name: 'Proteins', icon: '🫘' },
                    { key: 'grain', name: 'Grains & Carbs', icon: '🌾' },
                    { key: 'nut-seed', name: 'Nuts & Seeds', icon: '🥜' },
                    { key: 'vegetable', name: 'Vegetables & Greens', icon: '🥦' },
                    { key: 'fruit', name: 'Fruits', icon: '🍎' },
                    { key: 'sauce', name: 'Sauces & Dressings', icon: '🍯' },
                    { key: 'supplement', name: 'Spices & Supplements', icon: '🧪' },
                  ];

                  const grouped: Record<string, Ingredient[]> = {};
                  const filtered = INGREDIENTS.filter((item) =>
                    item.name.toLowerCase().includes(recipeFinderQuery.toLowerCase()) ||
                    item.category.toLowerCase().includes(recipeFinderQuery.toLowerCase())
                  );

                  if (filtered.length === 0) {
                    return (
                      <div className="py-12 text-center text-xs text-stone-400 font-medium bg-[#faf9f6]/40 rounded-xl border border-dashed border-clay/55">
                        🔍 No ingredients match "{recipeFinderQuery}"
                      </div>
                    );
                  }

                  // Group by category key
                  filtered.forEach(item => {
                    const cat = item.category || 'other';
                    if (!grouped[cat]) {
                      grouped[cat] = [];
                    }
                    grouped[cat].push(item);
                  });

                  // Filter out categories with no matching ingredients
                  const activeCategories = CATEGORIES_CONFIG.filter(
                    (cat) => grouped[cat.key] && grouped[cat.key].length > 0
                  );

                  // If any category isn't in config but has children, append it at the end
                  Object.keys(grouped).forEach(k => {
                    if (!CATEGORIES_CONFIG.some(c => c.key === k)) {
                      activeCategories.push({
                        key: k,
                        name: k.charAt(0).toUpperCase() + k.slice(1),
                        icon: '📦',
                      });
                    }
                  });

                  return (
                    <div className="space-y-3">
                      {activeCategories.map((cat) => {
                        const items = grouped[cat.key] || [];
                        const isExpanded = recipeFinderQuery ? true : !!expandedFinderSections[cat.key];
                        const selectedInCat = items.filter(item => selectedFinderIds.includes(item.id)).length;
                        const totalInCat = items.length;

                        return (
                          <div 
                            key={cat.key} 
                            className="border border-[#efebe3] rounded-[18px] bg-white overflow-hidden shadow-3xs transition duration-200"
                          >
                            {/* Category Header Button */}
                            <button
                              type="button"
                              onClick={() => {
                                // If there is a search filter, disable collapse behavior as matches are always expanded
                                if (recipeFinderQuery) return;
                                setExpandedFinderSections(prev => ({
                                  ...prev,
                                  [cat.key]: !prev[cat.key]
                                }));
                              }}
                              className={`w-full flex items-center justify-between px-3.5 py-2.5 text-left transition select-none ${
                                recipeFinderQuery 
                                  ? 'cursor-default' 
                                  : 'hover:bg-sand/30 cursor-pointer'
                              } ${isExpanded ? 'bg-sand/20 border-b border-[#efebe3]' : ''}`}
                            >
                              <div className="flex items-center space-x-2">
                                <span className="text-sm select-none">{cat.icon}</span>
                                <span className="text-xs font-bold text-stone-850 tracking-tight">
                                  {cat.name}
                                </span>
                                <span className={`inline-block text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                                  selectedInCat > 0 
                                    ? 'bg-sage/10 text-sage-dark border border-sage/20' 
                                    : 'bg-stone-50 text-stone-450 border border-stone-200/50'
                                }`}>
                                  {selectedInCat > 0 ? `${selectedInCat}/${totalInCat}` : totalInCat}
                                </span>
                              </div>
                              
                              {!recipeFinderQuery && (
                                <span className="text-stone-400">
                                  {isExpanded ? (
                                    <ChevronUp className="w-3.5 h-3.5 stroke-[2.5]" />
                                  ) : (
                                    <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                                  )}
                                </span>
                              )}
                            </button>

                            {/* Collapsible Panel */}
                            {isExpanded && (
                              <div className="p-3 bg-[#faf9f6]/30">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                                  {items.map((item) => {
                                    const isChecked = selectedFinderIds.includes(item.id);
                                    return (
                                      <label 
                                        key={item.id} 
                                        className={`flex items-center space-x-2.5 cursor-pointer select-none group px-2.5 py-1.5 rounded-xl border transition duration-150 ${
                                          isChecked 
                                            ? 'bg-sage/15 border-sage/35 text-sage-dark' 
                                            : 'bg-white border-[#efebe3] hover:border-clay/55 hover:bg-sand/10 text-stone-750'
                                        }`}
                                      >
                                        <input
                                          id={`finder_checkbox_${item.id}`}
                                          type="checkbox"
                                          checked={isChecked}
                                          onChange={() => handleToggleFinderCheckbox(item.id)}
                                          className="w-3.5 h-3.5 text-sage focus:ring-0 rounded border-clay focus:ring-offset-0 cursor-pointer"
                                        />
                                        <div className="min-w-0 flex-1">
                                          <span className="text-[11px] font-bold block truncate group-hover:text-sage-dark transition-colors">{item.name}</span>
                                        </div>
                                      </label>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Results columns */}
            <div className="lg:col-span-2 space-y-6">
              {selectedFinderIds.length === 0 ? (
                <div className="space-y-4">
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-stone-400">Pairing Synergies Discovered</h4>
                  <div className="py-12 px-6 text-center border-2 border-dashed border-clay/60 rounded-2xl text-xs text-stone-400 font-medium bg-stone-50/50">
                    📌 Tick some ingredients on the left list to discover biological absorption synergies (e.g. Iron+Vit C, Zinc+Garlic Sulfur) and query incorporating recipes!
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* RECIPES SUGGESTIONS PANEL (Now on Top!) */}
                  {(() => {
                    const suggestedRecipes = recipes
                      .map((recipe) => {
                        const matchingCount = recipe.ingredients.filter((ri) =>
                          selectedFinderIds.includes(ri.ingredientId)
                        ).length;
                        return { recipe, matchingCount };
                      })
                      .filter((item) => item.matchingCount > 0)
                      .sort((a, b) => b.matchingCount - a.matchingCount);

                    return (
                      <div className="space-y-4 bg-stone-50/55 border border-clay/55 p-4 rounded-2xl">
                        <div className="flex items-center justify-between pb-2 border-b border-clay/45">
                          <div>
                            <h4 className="text-xs font-black uppercase tracking-wider text-[#2d2a26] flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 text-sage" />
                              Suggested Culinary Recipes
                            </h4>
                            <p className="text-[10px] text-stone-400">
                              Optimal kitchen formulations integrating your monitored selections.
                            </p>
                          </div>
                          <span className="text-[10px] bg-sand px-2.5 py-1 rounded-lg border border-clay/60 font-mono text-sage font-bold">
                            {suggestedRecipes.length} Match{suggestedRecipes.length !== 1 ? 'es' : ''}
                          </span>
                        </div>

                        {suggestedRecipes.length === 0 ? (
                          <div className="py-6 text-center border border-dashed border-stone-200 rounded-2xl text-xs text-stone-400 font-medium bg-white">
                            No recipes currently incorporate these ingredients together. Use the Cookbook builder tab to construct a custom formula!
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {suggestedRecipes.map(({ recipe, matchingCount }) => {
                              const rNutrients = recipe.totalNutrients || calculateRecipeNutrients(recipe.ingredients);
                              return (
                                <div
                                  key={recipe.id}
                                  id={`suggested_recipe_${recipe.id}`}
                                  onClick={() => {
                                    setSelectedRecipeToView(recipe);
                                    setCompletedSteps([]);
                                  }}
                                  className="bg-white hover:bg-white border border-clay text-left rounded-2xl p-4 transition duration-200 cursor-pointer shadow-sm hover:shadow-md hover:border-sage flex flex-col justify-between group"
                                >
                                  <div className="space-y-2">
                                    <div className="flex justify-between items-start gap-2">
                                      <h5 className="font-serif font-bold text-sm text-[#2d2a26] leading-tight group-hover:text-sage-dark transition-colors">
                                        {recipe.name}
                                      </h5>
                                      <span className="text-[9px] bg-emerald-50 text-emerald-800 font-bold px-1.5 py-0.5 rounded-md shrink-0 block border border-emerald-100">
                                        {matchingCount} Match{matchingCount > 1 ? 'es' : ''}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-stone-400 line-clamp-2">{recipe.description}</p>
                                  </div>

                                  <div className="pt-3 mt-3 border-t border-clay/35 flex items-center justify-between text-[10px] font-mono">
                                    <div className="flex gap-2 text-[#4c443c]">
                                      <span>PRO: <strong>{rNutrients.protein}g</strong></span>
                                      <span>FE: <strong className="text-amber-800">{rNutrients.iron}mg</strong></span>
                                    </div>
                                    <span className="text-sage font-bold group-hover:translate-x-0.5 transition-all text-[11px] flex items-center gap-0.5">
                                      Cook →
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* PAIRING SYNERGIES LIST (Now below Suggested Recipes) */}
                  <div className="space-y-4">
                    <div className="pb-1">
                      <h4 className="text-xs font-black uppercase tracking-wider text-[#2d2a26] flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-sage" />
                        Synergistic Molecules Discovered ({activePairings.length})
                      </h4>
                      <p className="text-[10px] text-stone-400">
                        In-silico molecular simulations predicting improved nutrient bio-accessibility.
                      </p>
                    </div>

                    {activePairings.length === 0 ? (
                      <div className="py-10 px-6 text-center border-2 border-dashed border-stone-200 rounded-2xl text-xs text-stone-400 font-medium">
                        No targeted synergy rules match this current layout. Add fresh lemon juice or pumpkin seeds to ignite multiplier layers!
                      </div>
                    ) : (
                      <div className="space-y-4 animate-fade-in">
                        {activePairings.map((pair, idx) => (
                          <div key={idx} className="bg-gradient-to-br from-sand/15 via-white to-[#efebe3]/5 border border-clay rounded-2xl p-5 flex flex-col md:flex-row gap-4 items-start relative overflow-hidden shadow-sm">
                            <div className="w-10 h-10 rounded-xl bg-sand border border-clay flex items-center justify-center shrink-0">
                              <Zap className="w-5 h-5 text-sage" />
                            </div>

                            <div className="space-y-2 flex-1 w-full">
                              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                {pair.score > 1 && (
                                  <span className="text-[9px] uppercase font-bold font-mono tracking-wide text-white bg-amber-700 px-2 py-0.5 rounded border border-amber-600 shadow-sm flex items-center gap-0.5">
                                    🌟 Synergy x{pair.score}
                                  </span>
                                )}
                                {pair.activatedSynergyTypes.map((type) => (
                                  <span key={type} className="text-[9px] uppercase font-bold font-mono tracking-wide text-sage-dark bg-[#efebe3] px-2 py-0.5 rounded border border-clay/60">
                                    {type.replace('-', ' + ')}
                                  </span>
                                ))}
                              </div>

                              <h4 className="font-sans font-bold text-sm text-stone-800">
                                Suggested Companion: <span className="text-sage-dark font-extrabold">{pair.targetIngredient.name}</span>
                              </h4>

                              <div className="text-[11px] text-stone-605 leading-relaxed space-y-1">
                                <p className="font-semibold text-stone-800">{pair.description}</p>
                                <p className="text-stone-500 text-[10.5px]">
                                  Check Science: <strong className="text-stone-650">{pair.tip}</strong>
                                </p>
                              </div>

                              {/* List of matching selected ingredients & Add button */}
                              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-stone-105 mt-2 w-full">
                                <div className="flex flex-wrap items-center gap-1 text-[10px]">
                                  <span className="text-stone-400 font-bold uppercase tracking-wider text-[8.5px]">Linked sources:</span>
                                  {pair.matchingSources.map((source) => (
                                    <span key={source.id} className="bg-[#faf9f6]/90 text-[#4c443c] font-semibold px-2 py-0.5 rounded-lg border border-clay/60 text-[10px] text-stone-600 block truncate">
                                      {source.name}
                                    </span>
                                  ))}
                                </div>

                                <button
                                  id={`add_pairing_btn_${pair.targetIngredient.id}`}
                                  onClick={() => {
                                    if (!selectedFinderIds.includes(pair.targetIngredient.id)) {
                                      setSelectedFinderIds([...selectedFinderIds, pair.targetIngredient.id]);
                                    }
                                  }}
                                  className="bg-sage hover:bg-sage-dark text-white text-[10px] font-bold px-3 py-1.5 rounded-xl transition duration-150 shadow-xs flex items-center justify-center gap-1 cursor-pointer active:scale-95 shrink-0 self-stretch sm:self-auto"
                                >
                                  <Plus className="w-3 h-3 text-white" />
                                  Add {pair.targetIngredient.name}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
             {/* RECIPE DETAIL MODAL OVERLAY */}
      <AnimatePresence>
        {selectedRecipeToView && (() => {
          const currentRecipe = selectedRecipeToView;
          const servings = currentRecipe.servings || 1;
          const rNutrients = currentRecipe.totalNutrients || calculateRecipeNutrients(currentRecipe.ingredients);
          const rBio = analyzeBioavailability(currentRecipe.ingredients);
          
          // Calculate Per Serving Nutrients
          const perServingNutrientsObj: Record<string, number> = {};
          Object.keys(rNutrients).forEach((key) => {
            const k = key as keyof NutrientProfile;
            const decimalPlaces = (k === 'b12') ? 2 : 1;
            perServingNutrientsObj[k] = Number(((rNutrients[k] || 0) / servings).toFixed(decimalPlaces));
          });
          perServingNutrientsObj.calories = Math.round(rNutrients.calories / servings);
          const perServingNutrients = perServingNutrientsObj as any;
          
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-stone-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedRecipeToView(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 15, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="bg-white border border-clay rounded-[32px] max-w-3xl w-full max-h-[85vh] shadow-2xl relative flex flex-col overflow-hidden text-[#2d2a26]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header Actions - Fixed Float close button */}
                <button
                  id="close_recipe_modal_btn"
                  onClick={() => setSelectedRecipeToView(null)}
                  className="absolute top-4 right-4 bg-[#efebe3] text-[#2d2a26] hover:bg-clay/50 p-2 rounded-full border border-clay transition cursor-pointer z-50 shadow-md flex items-center justify-center"
                  title="Close Modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Scrollable Container */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-thin">
                  <div className="space-y-2 pr-8">
                  <div className="flex flex-wrap items-center gap-2">
                    {currentRecipe.isCustom ? (
                      <span className="text-[10px] font-bold uppercase font-mono tracking-widest bg-sand text-sage border border-clay/60 px-2 py-0.5 rounded-lg animate-pulse">
                        Custom User Recipe
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase font-mono tracking-widest bg-emerald-50 text-emerald-800 border border-emerald-150 px-2 py-0.5 rounded-lg">
                        Preloaded Masterpiece
                      </span>
                    )}
                    <span className="text-[10px] font-bold font-mono tracking-wide bg-stone-100 border border-stone-200 px-2 py-0.5 rounded-lg text-stone-600 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {currentRecipe.prepTimeMinutes} Mins Prep
                    </span>
                    <span className="text-[10px] font-bold font-sans tracking-wide bg-sage/10 border border-sage/30 px-2.5 py-0.5 rounded-lg text-sage-dark">
                      Makes {servings} {servings === 1 ? 'serving' : 'servings'}
                    </span>
                  </div>

                  <h3 className="font-serif font-black text-2xl md:text-3xl text-[#2d2a26] leading-tight tracking-tight mt-1">
                    {currentRecipe.name}
                  </h3>
                  <p className="text-sm text-stone-500 font-medium leading-relaxed">
                    {currentRecipe.description}
                  </p>
                </div>

                <hr className="border-clay/50" />

                {/* Main Content Layout */}
                <div className="space-y-8">
                  {/* Row 1: Ingredients & Nutrition Side-By-Side */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column: Compounds & Dosage */}
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-stone-400 mb-3 block">
                        Compounds & Dosage
                      </h4>
                      <div className="bg-stone-50 border border-clay/40 rounded-2xl p-4 divide-y divide-clay/40 space-y-2.5">
                        {currentRecipe.ingredients.map((item, idx) => {
                          const details = INGREDIENTS.find((i) => i.id === item.ingredientId);
                          const cups = getIngredientCups(item.ingredientId, item.quantityGrams);
                          return (
                            <div key={idx} className="flex justify-between items-center text-xs pt-2.5 first:pt-0">
                              <span className="font-bold text-[#2d2a26]">{details?.name || item.ingredientId}</span>
                              <span className="font-mono font-bold text-stone-500 bg-[#efebe3]/40 border border-clay/35 rounded px-2 py-0.5">
                                {formatIngredientQuantity(item.ingredientId, item.quantityGrams, unitPreference, details?.category)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Column: Total Nutritional Footprint */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-xs font-black uppercase tracking-wider text-stone-400 block">
                          Nutritional Footprint
                        </h4>
                        <span className="text-[10px] font-mono font-bold text-sage">
                          (Per Serving)
                        </span>
                      </div>
                      
                      {(() => {
                        const contributed = NUTRIENTS_METADATA.filter(nut => {
                          if (nut.key === 'calories') return false; // Handled specially
                          return currentRecipe.ingredients.some(ri => {
                            const details = INGREDIENTS.find(i => i.id === ri.ingredientId);
                            return details && (details.nutrients[nut.key as keyof NutrientProfile] || 0) > 0;
                          });
                        });

                        return (
                          <div className="bg-[#efebe3]/30 border border-clay/40 rounded-2xl p-4.5 space-y-4 font-sans text-xs animate-fade-in text-[#2d2a26]">
                            {/* Special Energy section always at the top */}
                            <div className="space-y-2">
                              <div className="flex justify-between items-center text-xs">
                                <span className="font-bold text-[#2d2a26] uppercase text-[10px] tracking-wider text-stone-500 font-mono">Energy</span>
                                <span className="font-mono font-black text-stone-850">
                                  {perServingNutrients.calories} kcal <span className="text-[10px] text-stone-400 font-medium">({Math.round((perServingNutrients.calories / 2000) * 100)}% RDA)</span>
                                </span>
                              </div>
                              <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-sage h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, (perServingNutrients.calories / 2000) * 100)}%` }} />
                              </div>
                            </div>

                            {/* Contributed Nutrients dynamically listed */}
                            {contributed.length > 0 && (
                              <div className="space-y-4 border-t border-clay/35 pt-4">
                                <h5 className="text-[10.5px] font-black uppercase tracking-wide text-stone-500 font-mono border-b border-clay/20 pb-1">
                                  Contributed Nutrients
                                </h5>
                                <div className="space-y-4.5 animate-fade-in">
                                  {(['macro', 'vitamins', 'minerals'] as const).map((groupKey) => {
                                    const groupNutrients = contributed.filter(nut => nut.group === groupKey);
                                    if (groupNutrients.length === 0) return null;
                                    
                                    const groupTitle = groupKey === 'macro' 
                                      ? 'Macronutrients & Base' 
                                      : groupKey === 'vitamins' 
                                      ? 'Vitamins' 
                                      : 'Minerals & Trace Elements';

                                    return (
                                      <div key={groupKey} className="space-y-2">
                                        <h6 className="text-[9.5px] font-black uppercase tracking-wider text-sage select-none font-mono">
                                          {groupTitle}
                                        </h6>
                                        <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                                          {groupNutrients.map((nut) => {
                                            const val = perServingNutrients[nut.key as any] || 0;
                                            const formattedVal = val % 1 === 0 ? val.toString() : val.toFixed(val < 1 ? 2 : 1);
                                            const pct = nut.rda ? Math.round((val / nut.rda) * 100) : 0;
                                            
                                            return (
                                              <div 
                                                key={nut.key} 
                                                id={`recipe_detail_nut_${nut.key}`}
                                                className="bg-[#efebe3]/50 border border-clay/30 p-2.5 rounded-xl flex flex-col justify-between hover:bg-stone-50 transition"
                                              >
                                                <span className={`text-[9.5px] uppercase font-black tracking-wide leading-none mb-1.5 ${nut.highlightClass}`}>
                                                  {nut.name}
                                                </span>
                                                <div className="flex justify-between items-baseline mt-1">
                                                  <span className="text-xs font-bold text-[#2d2a26]">
                                                    {formattedVal} {nut.unit}
                                                  </span>
                                                  {nut.rda > 0 && (
                                                    <span className="text-[9.5px] text-emerald-800 font-black">
                                                      {pct}%
                                                    </span>
                                                  )}
                                                </div>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Row 2: Active Preparation Steps checklist (Primary Focus) */}
                  <div className="bg-sand/30 border border-sage/30 rounded-3xl p-5 md:p-6 space-y-4 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-sage" />
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-2.5 border-b border-clay/30 gap-2">
                      <h4 className="text-xs font-black uppercase tracking-wider text-[#2d2a26] flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#5e775e]" />
                        Active Preparation Steps
                      </h4>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <span className="text-[9px] font-mono text-stone-500 font-bold bg-white border border-clay/60 px-2 py-0.5 rounded">
                          {completedSteps.length} of {currentRecipe.instructions.length} completed
                        </span>
                        <span className="text-[10px] font-semibold text-[#5e775e] bg-sand border border-clay/45 px-2.5 py-0.5 rounded-lg whitespace-nowrap">
                          Interactive Cooking Mode
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 max-h-96 overflow-y-auto pr-1">
                      {currentRecipe.instructions.map((step, idx) => {
                        const isDone = completedSteps.includes(idx);
                        return (
                          <button
                            key={idx}
                            id={`step_checklist_btn_${idx}`}
                            onClick={() => {
                              if (isDone) {
                                setCompletedSteps(completedSteps.filter((s) => s !== idx));
                              } else {
                                setCompletedSteps([...completedSteps, idx]);
                              }
                            }}
                            className={`w-full text-left p-3.5 rounded-2xl border text-xs leading-relaxed transition flex items-start gap-3 cursor-pointer select-none ${
                              isDone 
                                ? 'bg-stone-50 border-stone-200 text-stone-400 line-through decoration-stone-350' 
                                : 'bg-white border-clay hover:border-sage text-[#2d2a26] shadow-2xs'
                            }`}
                          >
                            <div className={`w-5.5 h-5.5 rounded-full border shrink-0 flex items-center justify-center transition mt-0.5 ${
                              isDone 
                                ? 'bg-emerald-500 border-emerald-500 text-white' 
                                : 'border-clay/85 bg-white'
                            }`}>
                              {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                            <span className="font-semibold">{step}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 3: Bioavailability Engines at the end */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-stone-400 block">
                      Bioavailability Engines
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                      {rBio.synergies.map((syn, idx) => (
                        <div key={idx} className="bg-emerald-50 border border-emerald-100/80 text-emerald-800 rounded-2xl p-3.5 flex flex-col justify-between font-medium leading-relaxed shadow-xs">
                          <div className="flex gap-2.5 items-start">
                            <Zap className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <strong className="block text-emerald-950 font-bold mb-0.5">{syn.title}</strong>
                              <span className="text-[11px] text-stone-605">{syn.tip}</span>
                            </div>
                          </div>
                          <span className="text-[8px] uppercase tracking-wider text-emerald-700 font-mono font-bold mt-2 pt-1 border-t border-emerald-100/50 block">
                            ⚡ Synergy Boost Activated
                          </span>
                        </div>
                      ))}
                      {rBio.warnings.map((warn, idx) => (
                        <div key={idx} className="bg-amber-50 border border-amber-100 text-amber-955 rounded-2xl p-3.5 flex gap-2.5 font-medium leading-relaxed">
                          <ShieldAlert className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
                          <span className="text-[11px] text-stone-605">{warn}</span>
                        </div>
                      ))}
                      {rBio.tips.map((tip, idx) => (
                        <div key={idx} className="bg-stone-50 border border-stone-200 text-stone-600 rounded-2xl p-3.5 flex flex-col justify-between font-medium leading-relaxed">
                          <div className="flex gap-2.5 items-start">
                            <Info className="w-4.5 h-4.5 text-sage shrink-0 mt-0.5" />
                            <div>
                              <strong className="block text-stone-800 font-bold mb-0.5">Preparation Suggestion</strong>
                              <span className="text-[11px] text-stone-500">{tip}</span>
                            </div>
                          </div>
                          <span className="text-[8px] uppercase tracking-wider text-stone-400 font-mono font-bold mt-2 pt-1 border-t border-stone-200 block">
                            ℹ️ Cooking Tip
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
      
      {/* INGREDIENT DETAIL MODAL OVERLAY */}
      <AnimatePresence>
        {selectedIngredientModal && (() => {
          const item = selectedIngredientModal;
          const serving = getServingData(item.id, item.category);
          const correctUsdaId = getCorrectUSDAId(item.id, item.usdaId);
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-stone-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4 text-[#2d2a26]"
              onClick={() => setSelectedIngredientModal(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 15, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="bg-white border border-clay rounded-[32px] max-w-2xl w-full max-h-[85vh] shadow-2xl relative flex flex-col overflow-hidden text-[#2d2a26]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Floating Close Button */}
                <button
                  id="close_ingredient_modal_btn"
                  onClick={() => setSelectedIngredientModal(null)}
                  className="absolute top-4 right-4 bg-[#efebe3] text-[#2d2a26] hover:bg-clay/50 p-2 rounded-full border border-clay transition cursor-pointer z-50 shadow-md flex items-center justify-center"
                  title="Close Detail Panel"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Scrollable Container */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-thin">
                  <div className="space-y-2 pr-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase font-mono tracking-widest bg-sand text-sage border border-clay/60 px-2 py-0.5 rounded-lg">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-bold font-mono tracking-wide bg-stone-100 border border-stone-200 px-2 py-0.5 rounded-lg text-stone-600">
                      Standard serving size: {serving.label} ({serving.grams}g)
                    </span>
                  </div>

                  <h3 className="font-serif font-black text-2xl md:text-3xl text-[#2d2a26] leading-tight tracking-tight mt-1">
                    {item.name}
                  </h3>
                  
                  <div className="pt-1.5 flex flex-wrap items-center gap-3">
                    <a 
                      href={`https://fdc.nal.usda.gov/fdc-app.html#/food-details/${correctUsdaId}/nutrients`}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-[#5e775e] hover:text-[#425542] hover:border-sage font-extrabold underline inline-flex items-center gap-1 bg-[#efebe3]/40 px-3 py-1.5 rounded-xl border border-clay/35 transition shadow-2xs"
                      title="Link to official USDA FoodData Central laboratory report"
                    >
                      USDA Nutrient Reference Database ↗ (#{correctUsdaId})
                    </a>

                    {/* Special Energy Display in Modal Header */}
                    <div className="inline-flex items-center gap-1.5 bg-[#efebe3] border border-clay/40 px-3 py-1.5 rounded-xl text-xs font-mono font-bold text-stone-700">
                      <span>Energy Level:</span>
                      <span className="font-black text-stone-850">
                        {Math.round((item.nutrients.calories * serving.grams) / 100)} kcal
                      </span>
                    </div>
                  </div>
                </div>

                <hr className="border-clay/50" />

                {/* Grid Layout inside Modal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  {/* Left Column: Full Nutrients Table */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-wider text-stone-400">
                      All Vital Nutrients Spec
                    </h4>
                    <div className="bg-stone-50 border border-clay/40 rounded-2xl p-4 space-y-2.5 text-[11px] font-mono overflow-hidden animate-fade-in">
                      <div className="flex justify-between items-center pb-1.5 border-b border-stone-200 text-[9px] uppercase font-bold text-stone-500">
                        <span className="w-5/12 text-left">Nutrient</span>
                        <span className="w-3/12 text-right">per 100g</span>
                        <span className="w-4/12 text-right text-stone-600">Serving / % RDA</span>
                      </div>
                      <div className="space-y-4">
                        {(['macro', 'vitamins', 'minerals'] as const).map((groupKey) => {
                          const groupNutrients = NUTRIENTS_METADATA.filter(nut => nut.key !== 'calories' && nut.group === groupKey);
                          if (groupNutrients.length === 0) return null;

                          const groupTitle = groupKey === 'macro' 
                            ? 'Macronutrients' 
                            : groupKey === 'vitamins' 
                            ? 'Vitamins' 
                            : 'Minerals & Elements';

                          return (
                            <div key={groupKey} className="space-y-1 pt-2.5 first:pt-0 border-t border-stone-200/50 first:border-0">
                              <h5 className="text-[9.5px] font-black uppercase tracking-wider text-sage font-mono mb-1.5 select-none">
                                {groupTitle}
                              </h5>
                              <div className="space-y-1">
                                {groupNutrients.map((nut) => {
                                  const val100g = item.nutrients[nut.key] || 0;
                                  const valServ = (val100g * serving.grams) / 100;
                                  const pctRda = nut.rda ? (valServ / nut.rda) * 100 : 0;

                                  const formatted100g = val100g % 1 === 0 ? val100g.toString() : val100g.toFixed(val100g < 1 ? 2 : 1);
                                  const formattedServ = valServ % 1 === 0 ? valServ.toString() : valServ.toFixed(valServ < 1 ? 2 : 1);
                                  const formattedPct = pctRda.toFixed(0);

                                  return (
                                    <div key={nut.key} className="flex justify-between items-center py-1 border-b border-stone-100 last:border-0 text-[11px]">
                                      <span className={`w-5/12 text-left font-sans font-semibold text-stone-600 ${nut.highlightClass}`}>
                                        {nut.name}
                                      </span>
                                      <span className="w-3/12 text-right font-mono text-stone-500">
                                        {formatted100g} {nut.unit}
                                      </span>
                                      <span className="w-4/12 text-right font-mono text-stone-800 font-bold flex justify-end items-center gap-0.5">
                                        <span>{formattedServ}{nut.unit}</span>
                                        {nut.rda > 0 && (
                                          <span className="text-[10px] text-emerald-700 font-black font-mono">
                                            ({formattedPct}%)
                                          </span>
                                        )}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-[9.5px] text-[#8c7453]/80 italic mt-2 text-center border-t border-stone-150 pt-2 font-sans">
                        * % RDA standards calibrated for general daily athletic profiles.
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Bioavailability and Absorption Analysis */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-wider text-stone-400">
                      Bio-Analysis & Optimal Absorption
                    </h4>
                    <div className="bg-[#efebe3]/35 p-4 rounded-2xl border border-clay/45 space-y-3.5 text-xs text-stone-700 font-medium">
                      <h5 className="font-bold text-emerald-800 flex items-center gap-1.5 text-sm border-b border-clay/30 pb-2">
                        <Zap className="w-4 h-4 text-emerald-600" /> Bioavailability Engine Tips:
                      </h5>
                      <ul className="list-disc list-inside space-y-2.5 font-sans text-stone-600 text-xs pr-1 leading-relaxed">
                        {item.bioavailabilityTips.map((tip, idx) => (
                          <li key={idx} className="relative pl-1 leading-normal list-none flex items-start gap-2">
                            <span className="text-emerald-600 font-black select-none">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
