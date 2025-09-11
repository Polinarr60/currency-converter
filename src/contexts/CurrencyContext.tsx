import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react';
import { CurrenciesObject, ICurrency } from 'types';
import { getCurrencies } from 'utils/handleCurrencies';
import { useError } from './ErrorContext';

interface CurrencyContextType {
  currencies: CurrenciesObject | null;
  updatedDate: string | null;
  getNewCurrencies: () => Promise<void>;
  setCurrencies: (currencies: CurrenciesObject) => void;
  baseCurrency: string | null;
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

  const getNewCurrencies = async () => {
    try {
      const newCurrencies = await getCurrencies(baseCurrency || '');
      const currenciesObject = Object.entries(newCurrencies.rates).reduce(
        (acc, [currency, rate]) => {
          acc[currency] = {
            abbr: currency,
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
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};
