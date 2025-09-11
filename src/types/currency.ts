export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export interface CurrencyRate {
  [currencyCode: string]: number;
}

export interface ExchangeRatesResponse {
  base: string;
  date: string;
  rates: CurrencyRate;
}

export interface ConversionResult {
  amount: number;
  fromCurrency: string;
  toCurrency: string;
  rate: number;
  convertedAmount: number;
  timestamp: string;
}
