/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Ingredient, RecipeIngredient, NutrientProfile, SuggestionPairing, CombinationSuggestion } from '../types';
import { INGREDIENTS } from '../data/ingredients';

/**
 * Calculates the total nutrient profile of a specific recipe based on its ingredients and their weights.
 */
export function calculateRecipeNutrients(ingredients: RecipeIngredient[]): NutrientProfile {
  const totals: NutrientProfile = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    iron: 0,
    vitaminC: 0,
    zinc: 0,
    calcium: 0,
    b12: 0,
    folate: 0,
    magnesium: 0,
    potassium: 0,
    vitaminA: 0,
    thiamin: 0,
    riboflavin: 0,
    niacin: 0,
    pantothenicAcid: 0,
    vitaminB6: 0,
    biotin: 0,
    vitaminD: 0,
    vitaminE: 0,
    vitaminK: 0,
    choline: 0,
    phosphorus: 0,
    selenium: 0,
    copper: 0,
    manganese: 0,
  };

  ingredients.forEach((item) => {
    const fullIng = INGREDIENTS.find((i) => i.id === item.ingredientId);
    if (!fullIng) return;

    const factor = item.quantityGrams / 100;
    totals.calories += fullIng.nutrients.calories * factor;
    totals.protein += fullIng.nutrients.protein * factor;
    totals.carbs += fullIng.nutrients.carbs * factor;
    totals.fat += fullIng.nutrients.fat * factor;
    totals.fiber += fullIng.nutrients.fiber * factor;
    totals.iron += fullIng.nutrients.iron * factor;
    totals.vitaminC += fullIng.nutrients.vitaminC * factor;
    totals.zinc += fullIng.nutrients.zinc * factor;
    totals.calcium += fullIng.nutrients.calcium * factor;
    totals.b12 += fullIng.nutrients.b12 * factor;
    totals.folate = (totals.folate || 0) + (fullIng.nutrients.folate || 0) * factor;
    totals.magnesium = (totals.magnesium || 0) + (fullIng.nutrients.magnesium || 0) * factor;
    totals.potassium = (totals.potassium || 0) + (fullIng.nutrients.potassium || 0) * factor;
    totals.vitaminA = (totals.vitaminA || 0) + (fullIng.nutrients.vitaminA || 0) * factor;
    totals.thiamin = (totals.thiamin || 0) + (fullIng.nutrients.thiamin || 0) * factor;
    totals.riboflavin = (totals.riboflavin || 0) + (fullIng.nutrients.riboflavin || 0) * factor;
    totals.niacin = (totals.niacin || 0) + (fullIng.nutrients.niacin || 0) * factor;
    totals.pantothenicAcid = (totals.pantothenicAcid || 0) + (fullIng.nutrients.pantothenicAcid || 0) * factor;
    totals.vitaminB6 = (totals.vitaminB6 || 0) + (fullIng.nutrients.vitaminB6 || 0) * factor;
    totals.biotin = (totals.biotin || 0) + (fullIng.nutrients.biotin || 0) * factor;
    totals.vitaminD = (totals.vitaminD || 0) + (fullIng.nutrients.vitaminD || 0) * factor;
    totals.vitaminE = (totals.vitaminE || 0) + (fullIng.nutrients.vitaminE || 0) * factor;
    totals.vitaminK = (totals.vitaminK || 0) + (fullIng.nutrients.vitaminK || 0) * factor;
    totals.choline = (totals.choline || 0) + (fullIng.nutrients.choline || 0) * factor;
    totals.phosphorus = (totals.phosphorus || 0) + (fullIng.nutrients.phosphorus || 0) * factor;
    totals.selenium = (totals.selenium || 0) + (fullIng.nutrients.selenium || 0) * factor;
    totals.copper = (totals.copper || 0) + (fullIng.nutrients.copper || 0) * factor;
    totals.manganese = (totals.manganese || 0) + (fullIng.nutrients.manganese || 0) * factor;
  });

  // Round values for readability
  Object.keys(totals).forEach((key) => {
    const k = key as keyof NutrientProfile;
    totals[k] = Math.round(totals[k] * 10) / 10;
  });

  return totals;
}

/**
 * Scans a list of ingredients in a recipe and spots synergistic combinations or issues.
 */
export function analyzeBioavailability(ingredients: RecipeIngredient[]): {
  synergies: { title: string; type: string; description: string; tip: string; icon: string }[];
  warnings: string[];
  tips: string[];
} {
  const synergies: { title: string; type: string; description: string; tip: string; icon: string }[] = [];
  const warnings: string[] = [];
  const tips: string[] = [];

  const activeInvs = ingredients
    .map((item) => INGREDIENTS.find((i) => i.id === item.ingredientId))
    .filter((v): v is Ingredient => !!v);

  // Flags for dynamic analysis
  const hasIron = activeInvs.some((i) => i.nutrients.iron >= 1.5 || i.pairingKeywords.includes('iron'));
  const hasZinc = activeInvs.some((i) => i.nutrients.zinc >= 1.0 || i.pairingKeywords.includes('zinc'));
  const hasVitC = activeInvs.some((i) => i.nutrients.vitaminC >= 15.0 || i.pairingKeywords.includes('vit-c'));
  const hasSulfer = activeInvs.some((i) => i.pairingKeywords.includes('sulfur'));
  const hasFatSoluble = activeInvs.some((i) => i.pairingKeywords.includes('carotenoid') || i.pairingKeywords.includes('vitamin-a-precursor') || i.pairingKeywords.includes('lutien'));
  const hasHealthyFat = activeInvs.some((i) => i.nutrients.fat >= 4.0 || i.pairingKeywords.includes('fat'));
  const hasOxalateGreens = activeInvs.some((i) => i.id === 'ing_spinach' || i.pairingKeywords.includes('iron-source-oxalate'));
  const hasLowOxalateCalcium = activeInvs.some((i) => i.pairingKeywords.includes('calcium-lowoxalate') || i.id === 'ing_tofu');

  // Let's add standard tips
  activeInvs.forEach((ing) => {
    ing.bioavailabilityTips.forEach((tip) => {
      if (!tips.includes(tip)) {
        tips.push(tip);
      }
    });
  });

  // Check Synergies: Non-heme iron + Vitamin C
  if (hasIron && hasVitC) {
    synergies.push({
      title: 'Iron-C Absorption Multiplier',
      type: 'iron-c',
      description: 'You paired a rich source of plant iron (non-heme) with a strong source of active Vitamin C (ascorbic acid).',
      tip: 'Ascorbic acid prevents iron from binding into insoluble complexes in the duodenum, increasing absorption efficiency by up to 300%. Squeeze that citrus raw!',
      icon: 'zap'
    });
  } else if (hasIron && !hasVitC) {
    warnings.push('Plant-based iron (non-heme) is present, but missing a Vitamin C booster. Consider adding lemon juice, orange segments, or broccoli.');
  }

  // Check Synergies: Zinc + Sulfurous Allium
  if (hasZinc && hasSulfer) {
    synergies.push({
      title: 'Zinc-Allium Bio-Unlocker',
      type: 'zinc-sulfur',
      description: 'You paired sulfur-rich Garlic/Onion with high-zinc pumpkin seeds, grains, or beans.',
      tip: 'The active organosulfur compounds in garlic bind with zinc, creating highly soluble chelates that are effortlessly processed by the intestinal tract.',
      icon: 'sparkles'
    });
  } else if (hasZinc && !hasSulfer) {
    tips.push('Tip: Elevate zinc absorption from seeds/lentils by pairing with fresh thinly shaved garlic, raw red onions, or spring shallots.');
  }

  // Check Synergies: Carotenoids + Healthy Fats
  if (hasFatSoluble && hasHealthyFat) {
    synergies.push({
      title: 'Lipid-Carotenoid Synthesis Partner',
      type: 'fat-carotenoid',
      description: 'Fat-soluble pro-vitamin A (Beta-carotene) and lutein are paired with healthy plant lipophilic fats (avocado/hemp seeds).',
      tip: 'Without fats, the human gut only absorbs 5-10% of plant beta-carotenes. Adding fats facilitates micellar formation, multiplying Vitamin A absorption by 10x.',
      icon: 'heart'
    });
  } else if (hasFatSoluble && !hasHealthyFat) {
    warnings.push('Your recipe has premium fat-soluble vitamins (Vitamin A/Carotenoids), but lack fats to dissolve them. Stir in pumpkin seeds, hemp seeds, or avocado.');
  }

  // Raw Spinaches check
  if (hasOxalateGreens) {
    warnings.push('Warning: Raw spinach has highly concentrated oxalates which bind up to 95% of its calcium and iron. Tip: lightly steam it, or add strong organic acids (like lemon) to maximize mineral relief.');
  }

  // Highlight low oxalate high bio calcium
  if (hasLowOxalateCalcium) {
    synergies.push({
      title: 'Prisline Calcium Bioavailability',
      type: 'calcium-lowoxalate',
      description: 'This food contains Low-oxalate bio-available calcium (e.g., calcium sulfate set tofu or kale).',
      tip: 'The fractional absorption rate of this low-oxalate calcium is nearly 40-50%, making it far more absorbable than high-oxalate spinach.',
      icon: 'shield'
    });
  }

  return {
    synergies,
    warnings,
    tips
  };
}

/**
 * Calculates active synergy categories between any source and target ingredient.
 */
export function checkSingleSynergy(S: Ingredient, T: Ingredient): ('iron-c' | 'zinc-sulfur' | 'fat-carotenoid')[] {
  const types: ('iron-c' | 'zinc-sulfur' | 'fat-carotenoid')[] = [];

  // 1. Iron + Vitamin C
  const sHasIron = S.nutrients.iron >= 1.5 || S.pairingKeywords.includes('iron') || S.pairingKeywords.includes('iron-source-oxalate');
  const tHasIron = T.nutrients.iron >= 1.5 || T.pairingKeywords.includes('iron') || T.pairingKeywords.includes('iron-source-oxalate');
  const sHasVitC = S.nutrients.vitaminC >= 15.0 || S.pairingKeywords.includes('vit-c');
  const tHasVitC = T.nutrients.vitaminC >= 15.0 || T.pairingKeywords.includes('vit-c');

  if ((sHasIron && tHasVitC) || (tHasIron && sHasVitC)) {
    types.push('iron-c');
  }

  // 2. Zinc + Sulfur
  const sHasZinc = S.nutrients.zinc >= 1.0 || S.pairingKeywords.includes('zinc');
  const tHasZinc = T.nutrients.zinc >= 1.0 || T.pairingKeywords.includes('zinc');
  const sHasSulfur = S.pairingKeywords.includes('sulfur');
  const tHasSulfur = T.pairingKeywords.includes('sulfur');

  if ((sHasZinc && tHasSulfur) || (tHasZinc && sHasSulfur)) {
    types.push('zinc-sulfur');
  }

  // 3. Fat + Carotenoid
  const sHasCarotenoid = S.pairingKeywords.includes('carotenoid') || S.pairingKeywords.includes('vitamin-a-precursor') || S.pairingKeywords.includes('lutien');
  const tHasCarotenoid = T.pairingKeywords.includes('carotenoid') || T.pairingKeywords.includes('vitamin-a-precursor') || T.pairingKeywords.includes('lutien');
  const sHasFat = S.nutrients.fat >= 4.0 || S.pairingKeywords.includes('fat');
  const tHasFat = T.nutrients.fat >= 4.0 || T.pairingKeywords.includes('fat');

  if ((sHasCarotenoid && tHasFat) || (tHasCarotenoid && sHasFat)) {
    types.push('fat-carotenoid');
  }

  return types;
}

/**
 * Suggest synergistic combinations for a list of base ingredients.
 * Instead of showing duplicate rows for each ingredient individually, this ranks and returns
 * candidate ingredients that go well with the JOINT combination of selected ingredients,
 * revealing powerful combination partners.
 */
export function getSynergisticPairings(selectedIngredientIds: string[]): CombinationSuggestion[] {
  if (selectedIngredientIds.length === 0) return [];

  const selected = selectedIngredientIds
    .map((id) => INGREDIENTS.find((i) => i.id === id))
    .filter((v): v is Ingredient => !!v);

  const suggestions: CombinationSuggestion[] = [];

  INGREDIENTS.forEach((target) => {
    // Avoid suggesting items that are already part of the selected checklist
    if (selectedIngredientIds.includes(target.id)) return;

    const matchingSources: Ingredient[] = [];
    const activatedSynergyTypesSet = new Set<'iron-c' | 'zinc-sulfur' | 'fat-carotenoid'>();

    selected.forEach((source) => {
      const synergies = checkSingleSynergy(source, target);
      if (synergies.length > 0) {
        matchingSources.push(source);
        synergies.forEach((type) => activatedSynergyTypesSet.add(type));
      }
    });

    if (matchingSources.length > 0) {
      const activatedSynergyTypes = Array.from(activatedSynergyTypesSet);
      const sourceNames = matchingSources.map((s) => s.name);
      
      let listString = '';
      if (sourceNames.length === 1) {
        listString = sourceNames[0];
      } else if (sourceNames.length === 2) {
        listString = `${sourceNames[0]} and ${sourceNames[1]}`;
      } else {
        listString = `${sourceNames.slice(0, -1).join(', ')}, and ${sourceNames[sourceNames.length - 1]}`;
      }

      let description = '';
      let tip = '';

      const isIronC = activatedSynergyTypes.includes('iron-c');
      const isZincSulfur = activatedSynergyTypes.includes('zinc-sulfur');
      const isFatCarotene = activatedSynergyTypes.includes('fat-carotenoid');

      if (isIronC && isZincSulfur) {
        description = `Dynamic Dual Booster: Combines active non-heme helpers and organosulfurs.`;
        tip = `Ascorbatics unlock iron from ${listString}, while sulfur components make their zinc extremely absorbable.`;
      } else if (isIronC) {
        description = `Iron Bio-Catalyst: Citric and ascorbic acid compounds convert ferric iron.`;
        tip = `Pairs with ${listString} to trigger chemical reduction to highly soluble ferrous (Fe2+) forms, boosting efficiency by up to 300%.`;
      } else if (isZincSulfur) {
        description = `Zinc Organosulfur chelate: High-solubility mineral conduit.`;
        tip = `Pairs with zinc in ${listString} to form digestible metal complexes, shielding zinc from crystallizing phytate blockages.`;
      } else if (isFatCarotene) {
        description = `Fat-Soluble Synthesis Companion: Lipophilic micelle facilitator.`;
        tip = `Healthy monounsaturated fats dissolve beta-carotene and lutein in ${listString}, enabling transport through intestinal cell walls.`;
      } else {
        description = `Perfect Synergistic Overlay: Promotes mineral relief.`;
        tip = `Fills the biochemical gaps of ${listString} for pristine nutritional assimilation.`;
      }

      suggestions.push({
        targetIngredient: target,
        matchingSources,
        activatedSynergyTypes,
        description,
        tip,
        score: matchingSources.length
      });
    }
  });

  // Sort by highest coverage of the combination (score) first
  return suggestions.sort((a, b) => b.score - a.score);
}
