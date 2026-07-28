export interface Ingredient {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  flavor: string[];
  pairsWith: string[];
  cocktails: string[];
  image: string;
  description: string;
  storageTips: string;
  substitutes: string[];
}
