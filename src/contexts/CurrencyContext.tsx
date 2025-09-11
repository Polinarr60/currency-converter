import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react';
import { CurrenciesObject, ICurrency, IDopCurrency } from 'types';
import { getCurrencies } from 'utils/handleCurrencies';
import { useError } from 'contexts/ErrorContext';
import currenciesData from 'data/currencies.json';

interface CurrencyContextType {
  currencies: CurrenciesObject | null;
  updatedDate: string | null;
  getNewCurrencies: () => Promise<void>;
  setCurrencies: (currencies: CurrenciesObject) => void;
  baseCurrency: string | null;
  isLoading: boolean;
  currenciesMap: Map<string, IDopCurrency>;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined
);

export const useCurrencyContext = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error(
      'useCurrencyContext must be used within a CurrencyProvider'
    );
  }
  return context;
};

interface CurrencyProviderProps {
  children: ReactNode;
}

export const CurrencyProvider = ({ children }: CurrencyProviderProps) => {
  const { showError } = useError();
  const [currencies, setCurrencies] = useState<CurrenciesObject | null>(null);
  const [updatedDate, setUpdatedDate] = useState<string | null>(null);
  const [baseCurrency, setBaseCurrency] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const currenciesMap = new Map();
  currenciesData.forEach(currency => {
    currenciesMap.set(currency.code, currency);
  });

  const getNewCurrencies = async () => {
    try {
      setIsLoading(true);
      const newCurrencies = await getCurrencies(baseCurrency || '');
      const currenciesObject = Object.entries(newCurrencies.rates).reduce(
        (acc, [currency, rate]) => {
          acc[currency] = {
            code: currency,
            rate: rate,
          };
          return acc;
        },
        {} as Record<string, ICurrency>
      );

      setCurrencies(currenciesObject);
      setUpdatedDate(newCurrencies.date);
      setBaseCurrency(newCurrencies.base);
    } catch (error) {
      showError(error as string);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getNewCurrencies();
  }, []);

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
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};
