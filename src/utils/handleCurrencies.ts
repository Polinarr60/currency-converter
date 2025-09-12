import { GetCurrenciesRes } from 'types';

export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
}

export const getCurrencies = async (): Promise<GetCurrenciesRes> => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BASE_URL || 'https://api.vatcomply.com'}/rates`
    );

    if (!response.ok) throw new Error('Currency receipt request error');
    return await response.json();
  } catch {
    throw new Error('Currency receipt request error');
  }
};
