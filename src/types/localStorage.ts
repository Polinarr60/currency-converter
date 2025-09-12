export interface ICachedCurrency {
  amount: string;
  fromCurrency: string | null;
  toCurrency: string | null;
  rates: { [code: string]: any } | null;
  base: string | null;
  timestamp: string | null;
}

export type ICachedItem = Partial<ICachedCurrency>;

export interface UseCacheRes {
  cachedCurrancy: ICachedCurrency;
  setCachedData: (data: ICachedItem) => void;
}
