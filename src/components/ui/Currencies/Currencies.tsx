import { SwapCurrenciesIcon } from 'components/ui/icons';
import styles from './Currencies.module.css';
import CurrencyField from 'components/ui/CurrencyField/CurrencyField';
import { IChosenCurrencies } from 'types';
import { useCurrencyContext, useError } from 'contexts';

interface CurrenciesProps {
  chosenCurrencies: IChosenCurrencies;
  setChosenCurrencies: (value: IChosenCurrencies) => void;
  swapCurrencies: () => void;
}

export default function Currencies({
  chosenCurrencies,
  setChosenCurrencies,
  swapCurrencies,
}: CurrenciesProps) {
  const { from: fromCurrency, to: toCurrency } = chosenCurrencies;
  const { currencies } = useCurrencyContext();
  const { showError } = useError();

  const handleChange = (currency: string) => {
    const newValue = currencies?.[currency];
    if (newValue) return newValue;
    showError(
      `Currency ${currency} not found. The convertion will be canceled`
    );
    return { code: currency, rate: -1 };
  };

  return (
    <div className={styles.root}>
      <div className={styles.currencyField}>
        <span className="h4">From</span>
        {fromCurrency && (
          <CurrencyField
            currencyCode={fromCurrency.code}
            onChange={currency =>
              setChosenCurrencies({
                ...chosenCurrencies,
                from: handleChange(currency),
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
        {toCurrency && (
          <CurrencyField
            currencyCode={toCurrency.code}
            onChange={currency =>
              setChosenCurrencies({
                ...chosenCurrencies,
                to: handleChange(currency),
              })
            }
          />
        )}
      </div>
    </div>
  );
}
