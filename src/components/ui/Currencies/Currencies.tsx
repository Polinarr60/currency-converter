import { DollarIcon, EuroIcon, SwapCurrenciesIcon } from 'components/ui/icons';
import styles from './Currencies.module.css';
import CurrencyField from 'components/ui/CurrencyField/CurrencyField';
import { ICurrency } from 'types';

interface CurrenciesProps {
  fromCurrency: ICurrency | null;
  toCurrency: ICurrency | null;
  swapCurrencies: () => void;
}

export default function Currencies({
  fromCurrency,
  toCurrency,
  swapCurrencies,
}: CurrenciesProps) {
  return (
    <div className={styles.root}>
      <div className={styles.currencyField}>
        <span className="h4">From</span>
        {fromCurrency && (
          <CurrencyField
            currency={fromCurrency}
            currencyIcon={<DollarIcon />}
          />
        )}
      </div>

      <button className={styles.swapButton} onClick={swapCurrencies}>
        <SwapCurrenciesIcon />
      </button>

      <div className={styles.currencyField}>
        <span className="h4">To</span>
        {toCurrency && (
          <CurrencyField currency={toCurrency} currencyIcon={<EuroIcon />} />
        )}
      </div>
    </div>
  );
}
