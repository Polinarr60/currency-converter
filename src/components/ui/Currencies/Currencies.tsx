import { useState } from 'react';
import { SwapCurrenciesIcon } from 'components/ui/icons';
import styles from './Currencies.module.css';
import CurrencyField from 'components/ui/CurrencyField/CurrencyField';

interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export default function Currencies() {
  const [fromCurrency, setFromCurrency] = useState<Currency>({
    code: 'USD',
    name: 'United States Dollar',
    symbol: '$',
  });

  const [toCurrency, setToCurrency] = useState<Currency>({
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
  });

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className={styles.root}>
      <div className={styles.currencyField}>
        <span className="h4">From</span>
        <CurrencyField
          currencyAbbr={fromCurrency.code}
          currencyName={fromCurrency.name}
          currencyIcon={fromCurrency.symbol}
          onCurrencyChange={setFromCurrency}
          selectedCurrency={fromCurrency.code}
        />
      </div>

      <button className={styles.swapButton} onClick={handleSwap}>
        <SwapCurrenciesIcon />
      </button>

      <div className={styles.currencyField}>
        <span className="h4">To</span>
        <CurrencyField
          currencyAbbr={toCurrency.code}
          currencyName={toCurrency.name}
          currencyIcon={toCurrency.symbol}
          onCurrencyChange={setToCurrency}
          selectedCurrency={toCurrency.code}
        />
      </div>
    </div>
  );
}
