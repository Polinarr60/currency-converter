import { useState, useEffect, useMemo } from 'react';
import { useCurrencyContext, useError } from 'contexts';
import { IChosenCurrencies } from 'types';
import { useCache } from 'hooks/useCache';
import { useDebouncedValue } from './useDebouncedValue';

interface UseCurrencyConverterRes {
  amount: string;
  setAmount: (value: string) => void;
  chosenCurrencies: IChosenCurrencies;
  setChosenCurrencies: (field: 'from' | 'to', currency: string) => void;
  swapCurrencies: () => void;
  conversionResult: number | null;
}

export const useCurrencyConverter = (): UseCurrencyConverterRes => {
  const { showError } = useError();
  const { currencies, baseCurrency } = useCurrencyContext();
  const { cachedCurrancy, setCachedData } = useCache();

  const [amount, setAmount] = useState<string>('');
  const debouncedAmount = useDebouncedValue(amount, 250);

  const [chosenCurrencies, setChosenCurrencies] = useState<IChosenCurrencies>({
    from: null,
    to: null,
  });

  const normalizeNumber = (value: string): number => {
    return +value.replace(',', '.');
  };

  const conversionResult = useMemo(() => {
    if (!chosenCurrencies.from || !chosenCurrencies.to || !currencies) {
      return null;
    }

    if (chosenCurrencies.from.rate < 0 || chosenCurrencies.to.rate < 0) {
      return null;
    }

    if (chosenCurrencies.from.code === chosenCurrencies.to.code) {
      return normalizeNumber(debouncedAmount);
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

  const swapCurrencies = () => {
    setChosenCurrencies(prev => {
      if (prev.from && prev.to) {
        setCachedData({
          fromCurrency: prev.to.code,
          toCurrency: prev.from.code,
        });
        return { from: prev.to, to: prev.from };
      }
      return prev;
    });
  };

  const handleAmountChange = (value: string) => {
    if (value === '' || /^[0-9]*[.,]?[0-9]*$/.test(value)) {
      setAmount(value);
      setCachedData({ amount: value });
    }
  };

  const handleCurrencyChange = (field: 'from' | 'to', currency: string) => {
    const newValue = currencies?.[currency];
    if (!newValue)
      showError(
        `Currency ${currency} not found. The convertion will be canceled`
      );
    else {
      setChosenCurrencies(prev => {
        const newCurrencies = { ...prev, [field]: currency };

        setCachedData({
          [field]: currency,
        });

        return newCurrencies;
      });
    }
  };

  useEffect(() => {
    if (cachedCurrancy.amount) {
      setAmount(cachedCurrancy.amount);
    }
  }, [cachedCurrancy.amount]);

  useEffect(() => {
    if (currencies && baseCurrency) {
      if (cachedCurrancy.fromCurrency && cachedCurrancy.toCurrency) {
        const fromCurrency = currencies[cachedCurrancy.fromCurrency];
        const toCurrency = currencies[cachedCurrancy.toCurrency];

        if (fromCurrency && toCurrency) {
          setChosenCurrencies({
            from: fromCurrency,
            to: toCurrency,
          });
          return;
        }
      }

      const baseCurrencyObj = currencies[baseCurrency];
      if (baseCurrencyObj) {
        setChosenCurrencies({
          from: baseCurrencyObj,
          to: baseCurrencyObj,
        });
      }
    }
  }, [
    currencies,
    baseCurrency,
    cachedCurrancy.fromCurrency,
    cachedCurrancy.toCurrency,
  ]);

  return {
    amount,
    setAmount: handleAmountChange,
    chosenCurrencies,
    setChosenCurrencies: handleCurrencyChange,
    swapCurrencies,
    conversionResult,
  };
};
