import { STORAGE_KEYS } from 'constants/localStorage';
import { useError } from 'contexts';
import { useState, useEffect, useCallback } from 'react';
import { ICachedCurrency, ICachedItem } from 'types';

interface UseCacheRes {
  cachedCurrancy: ICachedCurrency;
  setCachedData: (data: ICachedItem) => void;
  isCacheLoaded: boolean;
}

export const useCache = (): UseCacheRes => {
  const { showError } = useError();
  const [isCacheLoaded, setIsCacheLoaded] = useState(false);
  const [cachedCurrancy, setCachedCurrancy] = useState<ICachedCurrency>({
    amount: '',
    fromCurrency: null,
    toCurrency: null,
    rates: null,
    base: null,
    timestamp: null,
  });

  useEffect(() => {
    const loadCachedCurrency = () => {
      try {
        const storedData = localStorage.getItem(STORAGE_KEYS.CURRENCY_DATA);
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setCachedCurrancy(prev => ({ ...prev, ...parsedData }));

          return;
        }
      } catch {
        showError('Error loading currency data');
      } finally {
        setIsCacheLoaded(true);
      }
    };

    loadCachedCurrency();
  }, []);

  const setCachedData = useCallback((data: ICachedItem) => {
    try {
      setCachedCurrancy(prev => {
        const newData = { ...prev, ...data };
        localStorage.setItem(
          STORAGE_KEYS.CURRENCY_DATA,
          JSON.stringify(newData)
        );
        return newData;
      });
    } catch {
      showError('Error saving data');
    }
  }, []);

  return {
    cachedCurrancy,
    setCachedData,
    isCacheLoaded,
  };
};
