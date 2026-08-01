import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { UserInventory } from '../types/user';

interface BarContextType {
  inventory: UserInventory[];
  addToInventory: (item: Omit<UserInventory, 'id'>) => void;
  removeFromInventory: (id: string) => void;
  updateInventoryItem: (id: string, updates: Partial<UserInventory>) => void;
  getIngredientQuantity: (ingredientId: string) => number;
}

const BarContext = createContext<BarContextType | undefined>(undefined);

export const BarProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [inventory, setInventory] = useLocalStorage<UserInventory[]>('bar-inventory', []);

  const addToInventory = useCallback((item: Omit<UserInventory, 'id'>) => {
    const newItem: UserInventory = {
      ...item,
      id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`,
    };
    setInventory((prev) => [...prev, newItem]);
  }, [setInventory]);

  const removeFromInventory = useCallback((id: string) => {
    setInventory((prev) => prev.filter((item) => item.id !== id));
  }, [setInventory]);

  const updateInventoryItem = useCallback((id: string, updates: Partial<UserInventory>) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }, [setInventory]);

  const getIngredientQuantity = useCallback((ingredientId: string) => {
    return inventory
      .filter((item) => item.ingredientId === ingredientId)
      .reduce((total, item) => total + item.quantity, 0);
  }, [inventory]);

  return (
    <BarContext.Provider
      value={{
        inventory,
        addToInventory,
        removeFromInventory,
        updateInventoryItem,
        getIngredientQuantity,
      }}
    >
      {children}
    </BarContext.Provider>
  );
};

export const useBar = (): BarContextType => {
  const context = useContext(BarContext);
  if (!context) {
    throw new Error('useBar must be used within a BarProvider');
  }
  return context;
};

export default BarContext;
