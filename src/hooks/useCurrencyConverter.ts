import { useState, useEffect, useMemo } from 'react';
import { useCurrencyContext } from 'contexts';
import { IChosenCurrencies } from 'types';
import { useDebounce } from 'utils';

interface UseCurrencyConverterRes {
  amount: string;
  setAmount: (value: string) => void;
  chosenCurrencies: IChosenCurrencies;
  setChosenCurrencies: (value: IChosenCurrencies) => void;
  swapCurrencies: () => void;
  conversionResult: number | null;
}

export const useCurrencyConverter = (): UseCurrencyConverterRes => {
  const { currencies, baseCurrency } = useCurrencyContext();

  const [amount, setAmount] = useState<string>('');
  const [debouncedAmount, setDebouncedAmount] = useState<string>('');

  const debouncedSetAmount = useDebounce((value: string) => {
    setDebouncedAmount(value);
  }, 250);

  const normalizeNumber = (value: string): number => {
    return +value.replace(',', '.');
  };

  const [chosenCurrencies, setChosenCurrencies] = useState<IChosenCurrencies>({
    from: currencies?.[baseCurrency || 'EUR'] || null,
    to: currencies?.[baseCurrency || 'EUR'] || null,
  });

  const conversionResult = useMemo(() => {
    if (!chosenCurrencies.from || !chosenCurrencies.to || !currencies) {
      return null;
    }

    if (chosenCurrencies.from.rate < 0 || chosenCurrencies.to.rate < 0) {
      return null;
    }

    if (chosenCurrencies.from.code === chosenCurrencies.to.code) {
      return +debouncedAmount.replace(',', '.');
    }

    if (!debouncedAmount) {
      return null;
    }

    let rate: number;

    if (chosenCurrencies.from.code === baseCurrency) {
      rate = currencies[chosenCurrencies.to.code].rate || 1;
    } else if (chosenCurrencies.to.code === baseCurrency) {
      rate = 1 / (currencies[chosenCurrencies.from.code].rate || 1);
    } else {
      const fromRate = currencies[chosenCurrencies.from.code].rate || 1;
      const toRate = currencies[chosenCurrencies.to.code].rate || 1;
      rate = toRate / fromRate;
    }

    return normalizeNumber(debouncedAmount) * rate;
  }, [debouncedAmount, chosenCurrencies, currencies, baseCurrency]);

  const swapCurrencies = () =>
    setChosenCurrencies(prev => ({ from: prev.to, to: prev.from }));

  const handleAmountChange = (value: string) => {
    if (value === '' || /^[0-9]*[.,]?[0-9]*$/.test(value)) {
      setAmount(value);
      debouncedSetAmount(value);
    }
  };

  useEffect(() => {
    if (currencies && baseCurrency) {
      setChosenCurrencies({
        from: currencies[baseCurrency],
        to: currencies[baseCurrency],
      });
    }
  }, [currencies, baseCurrency]);

  return {
    amount,
    setAmount: handleAmountChange,
    chosenCurrencies,
    setChosenCurrencies,
    swapCurrencies,
    conversionResult,
  };
};
