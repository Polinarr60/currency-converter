export type CurrenciesObject = Record<string, ICurrency>;

export interface ICurrency {
  code: string;
  rate: number;
}

export interface IDopCurrency {
  name: string;
  symbol: string;
  symbolNative: string;
  decimalDigits: number;
  rounding: number;
  code: string;
  namePlural: string;
  countryCodeISO2: string;
  flagSrc: string;
}

export interface IChosenCurrencies {
  fromCurrency: ICurrency | null;
  toCurrency: ICurrency | null;
}

export interface ISetChosenCurrenciesProps {
  field: 'fromCurrency' | 'toCurrency';
  currency: ICurrency | null;
}

export type ICurrencyRates = { [code: string]: number };
