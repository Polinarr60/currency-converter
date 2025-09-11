// export interface Currency {
//   code: string;
//   name: string;
//   symbol: string;
// }

export type CurrenciesObject = Record<string, ICurrency>;

export interface ICurrency {
  abbr: string;
  rate: number;
}

export interface GetCurrenciesRes {
  date: string;
  base: string;
  rates: { [abbr: string]: number };
}
