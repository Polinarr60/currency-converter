import { ICurrencyRates } from 'types';

export interface ICachedCurrency {
  amount: string;
  fromCurrency: string | null;
  toCurrency: string | null;
  rates: ICurrencyRates | null;
  base: string | null;
  timestamp: string | null;
}

export type ICachedItem = Partial<ICachedCurrency>;
