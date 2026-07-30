import { CocktailIngredient } from '../types/cocktail';

export function scaleIngredients(
  ingredients: CocktailIngredient[],
  baseAmount: number,
  baseUnit: string
): CocktailIngredient[] {
  const baseIngredient = ingredients.find((i) => !i.optional);
  if (!baseIngredient) return ingredients;

  const scaleFactor = baseAmount / baseIngredient.amount;

  return ingredients.map((ingredient) => ({
    ...ingredient,
    amount: Math.round(ingredient.amount * scaleFactor * 100) / 100,
    unit: baseUnit || ingredient.unit,
  }));
}

export function convertUnit(
  amount: number,
  fromUnit: string,
  toUnit: string
): number {
  const conversions: Record<string, Record<string, number>> = {
    ml: {
      oz: 0.033814,
      cl: 0.1,
      l: 0.001,
      cup: 0.00422675,
      tbsp: 0.067628,
      tsp: 0.202884,
    },
    oz: {
      ml: 29.5735,
      cl: 2.95735,
      l: 0.0295735,
      cup: 0.125,
      tbsp: 2,
      tsp: 6,
    },
    cl: {
      ml: 10,
      oz: 0.33814,
      l: 0.01,
      cup: 0.0422675,
      tbsp: 0.67628,
      tsp: 2.02884,
    },
    cup: {
      ml: 236.588,
      oz: 8,
      cl: 23.6588,
      l: 0.236588,
      tbsp: 16,
      tsp: 48,
    },
  };

  if (fromUnit === toUnit) return amount;
  if (!conversions[fromUnit] || !conversions[fromUnit][toUnit]) {
    throw new Error(`Cannot convert from ${fromUnit} to ${toUnit}`);
  }

  return Math.round(amount * conversions[fromUnit][toUnit] * 100) / 100;
}

export function getHouseholdEquivalent(amountMl: number): string {
  if (amountMl <= 5) return `~1 tsp`;
  if (amountMl <= 15) return `~1 tbsp`;
  if (amountMl <= 30) return `~1 oz`;
  if (amountMl <= 60) return `~2 oz`;
  if (amountMl <= 120) return `~4 oz`;
  if (amountMl <= 240) return `~8 oz (1 cup)`;
  return `~${Math.round(amountMl / 240)} cups`;
}
