import { useState, ReactNode, useEffect, useMemo } from 'react';
import currenciesData from 'data/currencies.json';
import { useNetworkStatus, useCache } from 'hooks';
import { useError, CurrencyContext } from 'contexts';
import { CurrenciesObject, IDopCurrency } from 'types';
import { getCurrencies } from 'services';

interface CurrencyProviderProps {
  children: ReactNode;
}

export const CurrencyProvider = ({ children }: CurrencyProviderProps) => {
  const { cachedCurrancy, setCachedData, isCacheLoaded } = useCache();
  const { isOnline } = useNetworkStatus();
  const { showError } = useError();
  const [currencies, setCurrencies] = useState<CurrenciesObject | null>(null);
  const [updatedDate, setUpdatedDate] = useState<string | null>(null);
  const [baseCurrency, setBaseCurrency] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const currenciesMap = useMemo(() => {
    const map = new Map<string, IDopCurrency>();
    (currenciesData as IDopCurrency[]).forEach(currency => {
      map.set(currency.code, currency);
    });
    return map;
  }, []);

  const getNewCurrencies = async () => {
    try {
      setIsLoading(true);
      const newCurrencies = await getCurrencies();
      const currenciesObject = Object.entries(newCurrencies.rates).reduce(
        (acc, [currency, rate]) => {
          acc[currency] = {
            code: currency,
            rate: rate,
          };
          return acc;
        },
        {} as CurrenciesObject
      );

      setCurrencies(currenciesObject);
      setUpdatedDate(newCurrencies.date);
      setBaseCurrency(newCurrencies.base);

      setCachedData({
        timestamp: newCurrencies.date,
        rates: newCurrencies.rates,
        base: newCurrencies.base,
      });
    } catch {
      showError('Error loading currency data, data was loaded from cache');
      if (cachedCurrancy && cachedCurrancy.rates) {
        setCurrencies(
          Object.entries(cachedCurrancy.rates).reduce(
            (acc, [currency, rate]) => {
              acc[currency] = {
                code: currency,
                rate: rate,
              };
              return acc;
            },
            {} as CurrenciesObject
          )
        );
        setBaseCurrency(cachedCurrancy.base);
        setUpdatedDate(cachedCurrancy.timestamp);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isCacheLoaded) return;

    if (isOnline) {
      getNewCurrencies();
    } else if (cachedCurrancy.rates) {
      setCurrencies(
        Object.entries(cachedCurrancy.rates).reduce((acc, [currency, rate]) => {
          acc[currency] = {
            code: currency,
            rate: rate,
          };
          return acc;
        }, {} as CurrenciesObject)
      );
      setBaseCurrency(cachedCurrancy.base);
      setUpdatedDate(cachedCurrancy.timestamp);
    }
  }, [isCacheLoaded]);

  useEffect(() => {
    const interval = setInterval(
      () => {
        if (isOnline) {
          getNewCurrencies();
        }
      },
      5 * 60 * 1000
    );

    return () => clearInterval(interval);
  }, [isOnline]);

  return (
    <CurrencyContext.Provider
      value={{
        currencies,
        updatedDate,
        getNewCurrencies,
        setCurrencies,
        baseCurrency,
        isLoading,
        currenciesMap,
        cachedCurrancy,
        setCachedData,
        isCacheLoaded,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};
