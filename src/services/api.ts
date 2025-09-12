import { GetCurrenciesRes } from 'types';

export const getCurrencies = async (): Promise<GetCurrenciesRes> => {
  try {
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}/rates`);

    if (!response.ok) throw new Error();
    return await response.json();
  } catch {
    throw new Error();
  }
};
