import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { CocktailRecord } from '../types/user';

interface ArchiveContextType {
  records: CocktailRecord[];
  addRecord: (record: Omit<CocktailRecord, 'id'>) => void;
  removeRecord: (id: string) => void;
  updateRecord: (id: string, updates: Partial<CocktailRecord>) => void;
  getRecordsByCocktail: (cocktailId: string) => CocktailRecord[];
  getRecordsByDateRange: (startDate: string, endDate: string) => CocktailRecord[];
}

const ArchiveContext = createContext<ArchiveContextType | undefined>(undefined);

export const ArchiveProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [records, setRecords] = useLocalStorage<CocktailRecord[]>('cocktail-records', []);

  const addRecord = useCallback((record: Omit<CocktailRecord, 'id'>) => {
    const newRecord: CocktailRecord = {
      ...record,
      id: `rec-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setRecords((prev) => [...prev, newRecord]);
  }, [setRecords]);

  const removeRecord = useCallback((id: string) => {
    setRecords((prev) => prev.filter((record) => record.id !== id));
  }, [setRecords]);

  const updateRecord = useCallback((id: string, updates: Partial<CocktailRecord>) => {
    setRecords((prev) =>
      prev.map((record) => (record.id === id ? { ...record, ...updates } : record))
    );
  }, [setRecords]);

  const getRecordsByCocktail = useCallback((cocktailId: string) => {
    return records.filter((record) => record.cocktailId === cocktailId);
  }, [records]);

  const getRecordsByDateRange = useCallback((startDate: string, endDate: string) => {
    return records.filter((record) => {
      const recordDate = new Date(record.date);
      return recordDate >= new Date(startDate) && recordDate <= new Date(endDate);
    });
  }, [records]);

  return (
    <ArchiveContext.Provider
      value={{
        records,
        addRecord,
        removeRecord,
        updateRecord,
        getRecordsByCocktail,
        getRecordsByDateRange,
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
};

export const useArchive = (): ArchiveContextType => {
  const context = useContext(ArchiveContext);
  if (!context) {
    throw new Error('useArchive must be used within an ArchiveProvider');
  }
  return context;
};

export default ArchiveContext;
