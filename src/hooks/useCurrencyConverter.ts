import { useState, useEffect } from 'react';
import { useCurrencyContext } from 'contexts';
import { ICurrency } from 'types';

interface UseCurrencyConverterRes {
  amount: string;
  setAmount: (value: string) => void;
  fromCurrency: ICurrency | null;
  setFromCurrency: (value: ICurrency) => void;
  toCurrency: ICurrency | null;
  setToCurrency: (value: ICurrency) => void;
  swapCurrencies: () => void;
  conversionResult: number;
}

export const useCurrencyConverter = (): UseCurrencyConverterRes => {
  const { currencies, baseCurrency } = useCurrencyContext();

  const [amount, setAmount] = useState<string>('');

  const [fromCurrency, setFromCurrency] = useState<ICurrency | null>(
    currencies?.[baseCurrency || 'EUR'] || null
  );
  const [toCurrency, setToCurrency] = useState<ICurrency | null>(
    currencies?.['USD'] || null
  );

  useEffect(() => {
    if (currencies && baseCurrency) {
      setFromCurrency(currencies[baseCurrency]);
      setToCurrency(currencies['USD']);
    }
  }, [currencies, baseCurrency]);

  const [conversionResult, setConversionResult] = useState<number>(0);

  const convertCurrency = () => {
    if (!fromCurrency || !toCurrency || !currencies) return;
    if (fromCurrency.abbr === toCurrency.abbr) return;

    let rate: number;

    if (fromCurrency.abbr === baseCurrency) {
      rate = currencies[toCurrency.abbr].rate || 1;
    } else if (toCurrency.abbr === baseCurrency) {
      rate = 1 / (currencies[fromCurrency.abbr].rate || 1);
    } else {
      const fromRate = currencies[fromCurrency.abbr].rate || 1;
      const toRate = currencies[toCurrency.abbr].rate || 1;
      rate = toRate / fromRate;
    }

    setConversionResult(+amount * rate);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const handleAmountChange = (value: string) => {
    if (value === '' || /^[0-9]+([.,][0-9]+)?$/.test(value)) {
      setAmount(value);
    }
  };

  useEffect(() => convertCurrency(), [fromCurrency, toCurrency, amount]);

  return {
    amount,
    setAmount: handleAmountChange,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    swapCurrencies,
    conversionResult,
  };
};
