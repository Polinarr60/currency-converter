import { ICurrencyRates } from './currency';

export interface GetCurrenciesRes {
  date: string;
  base: string;
  rates: ICurrencyRates;
}
