import { SwapCurrenciesIcon } from 'components/ui/icons';
import styles from './Currencies.module.css';
import CurrencyField from 'components/ui/CurrencyField/CurrencyField';
import { IChosenCurrencies } from 'types';

interface CurrenciesProps {
  chosenCurrencies: IChosenCurrencies;
  setChosenCurrencies: (field: 'from' | 'to', currency: string) => void;
  swapCurrencies: () => void;
}

export default function Currencies({
  chosenCurrencies,
  setChosenCurrencies,
  swapCurrencies,
}: CurrenciesProps) {
  const { from: fromCurrency, to: toCurrency } = chosenCurrencies;

  return (
    <div className={styles.root}>
      <div className={styles.currencyField}>
        <span className="h4">From</span>
        {fromCurrency && (
          <CurrencyField
            currencyCode={fromCurrency.code}
            onChange={currency => setChosenCurrencies('from', currency)}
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
            onChange={currency => setChosenCurrencies('to', currency)}
          />
        )}
      </div>
    </div>
  );
}
