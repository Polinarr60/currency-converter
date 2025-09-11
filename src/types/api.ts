export type CurrenciesObject = Record<string, ICurrency>;

export interface ICurrency {
  code: string;
  rate: number;
}

export interface GetCurrenciesRes {
  date: string;
  base: string;
  rates: { [code: string]: number };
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
  from: ICurrency | null;
  to: ICurrency | null;
}
