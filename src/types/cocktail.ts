export interface CocktailIngredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  optional: boolean;
}

export interface Variation {
  name: string;
  description: string;
  ingredients: CocktailIngredient[];
}

export interface Cocktail {
  id: string;
  name: string;
  nameEn: string;
  baseSpirit: string;
  taste: string[];
  color: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  occasion: string[];
  ingredients: CocktailIngredient[];
  instructions: string[];
  variations: Variation[];
  image: string;
  tags: string[];
  description?: string;
  aroma?: string;
  tasteDesc?: string;
  style?: string;
  scene?: string;
}
