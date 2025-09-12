import { useState, useEffect, useMemo } from 'react';
import { useCurrencyContext, useError } from 'contexts';
import { IChosenCurrencies, ISetChosenCurrenciesProps } from 'types';
import { useDebouncedValue, useNetworkStatus } from 'hooks';

interface UseCurrencyConverterRes {
  amount: string;
  setAmount: (value: string) => void;
  chosenCurrencies: IChosenCurrencies;
  setChosenCurrencies: ({ field, currency }: ISetChosenCurrenciesProps) => void;
  swapCurrencies: () => void;
  conversionResult: number | null;
}

export const useCurrencyConverter = (): UseCurrencyConverterRes => {
  const { showError } = useError();
  const {
    currencies,
    baseCurrency,
    cachedCurrancy,
    setCachedData,
    isCacheLoaded,
  } = useCurrencyContext();
  const { isOnline } = useNetworkStatus();

  const [amount, setAmount] = useState<string>('');
  const debouncedAmount = useDebouncedValue(amount, 250);

  const [chosenCurrencies, setChosenCurrencies] = useState<IChosenCurrencies>({
    fromCurrency: null,
    toCurrency: null,
  });

  const normalizeNumber = (value: string): number => {
    return +value.replace(',', '.');
  };

  const conversionResult = useMemo(() => {
    if (
      !chosenCurrencies.fromCurrency ||
      !chosenCurrencies.toCurrency ||
      !currencies
    ) {
      return null;
    }

    if (
      chosenCurrencies.fromCurrency.rate < 0 ||
      chosenCurrencies.toCurrency.rate < 0
    ) {
      return null;
    }

    if (
      chosenCurrencies.fromCurrency.code === chosenCurrencies.toCurrency.code
    ) {
      return normalizeNumber(debouncedAmount);
    }

    if (!debouncedAmount) {
      return null;
    }

    let rate: number;

    if (chosenCurrencies.fromCurrency.code === baseCurrency) {
      rate = currencies[chosenCurrencies.toCurrency.code].rate || 1;
    } else if (chosenCurrencies.toCurrency.code === baseCurrency) {
      rate = 1 / (currencies[chosenCurrencies.fromCurrency.code].rate || 1);
    } else {
      const fromRate = currencies[chosenCurrencies.fromCurrency.code].rate || 1;
      const toRate = currencies[chosenCurrencies.toCurrency.code].rate || 1;
      rate = toRate / fromRate;
    }

    return normalizeNumber(debouncedAmount) * rate;
  }, [debouncedAmount, chosenCurrencies, currencies, baseCurrency]);

  const swapCurrencies = () => {
    setChosenCurrencies(prev => {
      if (prev.fromCurrency && prev.toCurrency) {
        setCachedData({
          fromCurrency: prev.toCurrency.code,
          toCurrency: prev.fromCurrency.code,
        });
        return { fromCurrency: prev.toCurrency, toCurrency: prev.fromCurrency };
      }
      return prev;
    });
  };

  const handleAmountChange = (value: string) => {
    if (value === '' || /^[0-9]*[.,]?[0-9]*$/.test(value)) {
      setAmount(value);
      // setCachedData({ amount: value });
    }
  };

  useEffect(() => {
    if (debouncedAmount !== '') setCachedData({ amount: debouncedAmount });
  }, [debouncedAmount]);

  const handleCurrencyChange = ({
    field,
    currency,
  }: ISetChosenCurrenciesProps) => {
    if (!currency) showError(`Currency not found. The convertion is canceled`);
    else {
      setChosenCurrencies(prev => {
        const newCurrencies = { ...prev, [field]: currency };

        setCachedData({
          [field]: currency.code,
        });

        return newCurrencies;
      });
    }
  };

  useEffect(() => {
    if (!isOnline) {
      setAmount(cachedCurrancy.amount);
      if (currencies)
        setChosenCurrencies({
          fromCurrency: currencies[cachedCurrancy.fromCurrency as string],
          toCurrency: currencies[cachedCurrancy.toCurrency as string],
        });
    }
  }, [isCacheLoaded]);

  useEffect(() => {
    if (currencies && baseCurrency) {
      const baseCurrencyObj = currencies[baseCurrency];
      if (baseCurrencyObj) {
        setChosenCurrencies({
          fromCurrency: baseCurrencyObj,
          toCurrency: baseCurrencyObj,
        });
        setCachedData({
          fromCurrency: baseCurrencyObj.code,
          toCurrency: baseCurrencyObj.code,
        });
      }
    }
  }, [currencies, baseCurrency]);

  return {
    amount,
    setAmount: handleAmountChange,
    chosenCurrencies,
    setChosenCurrencies: handleCurrencyChange,
    swapCurrencies,
    conversionResult,
  };
};
