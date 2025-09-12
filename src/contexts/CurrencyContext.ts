import { createContext, useContext } from 'react';
import {
  CurrenciesObject,
  ICachedCurrency,
  ICachedItem,
  IDopCurrency,
} from 'types';

interface CurrencyContextType {
  currencies: CurrenciesObject | null;
  updatedDate: string | null;
  getNewCurrencies: () => Promise<void>;
  setCurrencies: (currencies: CurrenciesObject) => void;
  baseCurrency: string | null;
  isLoading: boolean;
  currenciesMap: Map<string, IDopCurrency>;
  cachedCurrancy: ICachedCurrency;
  setCachedData: (data: ICachedItem) => void;
  isCacheLoaded: boolean;
}

export const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined
);

export const useCurrencyContext = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error(
      'useCurrencyContext must be used within a CurrencyProvider'
    );
  }
  return context;
};
