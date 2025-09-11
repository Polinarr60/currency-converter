import clsx from 'clsx';
import styles from './Converter.module.css';
import Currencies from 'components/ui/Currencies/Currencies';
import { ICurrency } from 'types';

interface ConverterProps {
  amount: string;
  setAmount: (value: string) => void;
  fromCurrency: ICurrency;
  toCurrency: ICurrency;
  swapCurrencies: () => void;
}

export default function Converter({
  amount,
  setAmount,
  fromCurrency,
  toCurrency,
  swapCurrencies,
}: ConverterProps) {
  return (
    <div className={styles.root}>
      <div className={styles.amount}>
        <label htmlFor="amount-input" className="h4">
          Amount
        </label>
        <input
          id="amount-input"
          type="text"
          className={clsx('field', 'h6', { fullfilled: amount })}
          value={amount}
          onChange={e => {
            const value = e.target.value;
            if (value === '' || /^[0-9]+([.,][0-9]+)?$/.test(value))
              setAmount(value);
          }}
          placeholder="Enter amount"
        />
      </div>

      <Currencies
        fromCurrency={fromCurrency}
        toCurrency={toCurrency}
        swapCurrencies={swapCurrencies}
      />
    </div>
  );
}
