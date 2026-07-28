export interface UserInventory {
  id: string;
  ingredientId: string;
  brand: string;
  quantity: number;
  unit: string;
  purchaseDate: string;
}

export interface CocktailRecord {
  id: string;
  cocktailId: string;
  rating: number;
  notes: string;
  date: string;
  ingredients: { id: string; amount: number; unit: string }[];
}

export interface UserPreferences {
  theme: 'dark' | 'light';
  measurementUnit: 'ml' | 'oz' | 'parts';
  language: 'en' | 'zh';
}
