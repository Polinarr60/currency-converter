import { SwapCurrenciesIcon } from 'components/ui/icons';
import styles from './Currencies.module.css';
import CurrencyField from 'components/ui/currency-converter/CurrencyField/CurrencyField';
import { IChosenCurrencies, ISetChosenCurrenciesProps } from 'types';
import { useCurrencyContext } from 'contexts';

interface CurrenciesProps {
  chosenCurrencies: IChosenCurrencies;
  setChosenCurrencies: ({ field, currency }: ISetChosenCurrenciesProps) => void;
  swapCurrencies: () => void;
}

export default function Currencies({
  chosenCurrencies,
  setChosenCurrencies,
  swapCurrencies,
}: CurrenciesProps) {
  const { currencies } = useCurrencyContext();

  const handleChange = (currency: string) => {
    const newCurrency = currencies?.[currency];
    return newCurrency || null;
  };

  return (
    <div className={styles.root}>
      <div className={styles.currencyField}>
        <span className="h4">From</span>
        {chosenCurrencies.fromCurrency && (
          <CurrencyField
            currencyCode={chosenCurrencies.fromCurrency.code}
            onChange={currency =>
              setChosenCurrencies({
                field: 'fromCurrency',
                currency: handleChange(currency),
              })
            }
          />
        )}
      </div>

      <button className={styles.swapButton} onClick={swapCurrencies}>
        <SwapCurrenciesIcon />
      </button>

      <div className={styles.currencyField}>
        <span className="h4">To</span>
        {chosenCurrencies.toCurrency && (
          <CurrencyField
            currencyCode={chosenCurrencies.toCurrency.code}
            onChange={currency =>
              setChosenCurrencies({
                field: 'toCurrency',
                currency: handleChange(currency),
              })
            }
          />
        )}
      </div>
    </div>
  );
}
