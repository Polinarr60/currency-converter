import { GetCurrenciesRes } from 'types';

export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
}

const API_BASE_URL =
  process.env.REACT_APP_BASE_URL || 'https://api.vatcomply.com';

export const getCurrencies = async (
  baseCurrency?: string
): Promise<GetCurrenciesRes> => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/rates${baseCurrency ? `?base=${baseCurrency}` : ''}`
    );

    if (!response.ok) throw new Error('Currency receipt request error');
    return await response.json();
  } catch {
    throw new Error('Currency receipt request error');
  }
};

export const convertCurrency = async (
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  baseCurrency: string = 'EUR'
): Promise<number> => {
  if (fromCurrency === toCurrency) {
    return amount;
  }

  const rates = await getCurrencies(baseCurrency);

  if (fromCurrency === baseCurrency) {
    return amount * (rates.rates[toCurrency] || 0);
  }

  if (toCurrency === baseCurrency) {
    return amount / (rates.rates[fromCurrency] || 1);
  }

  const fromRate = rates.rates[fromCurrency] || 1;
  const toRate = rates.rates[toCurrency] || 1;

  return (amount / fromRate) * toRate;
};
