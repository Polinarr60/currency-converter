import clsx from 'clsx';
import styles from './Converter.module.css';
import Currencies from 'components/ui/Currencies/Currencies';
import { IChosenCurrencies } from 'types';
import { useCurrencyContext } from 'contexts';
import Skeleton from 'components/ui/Skeleton/Skeleton';

interface ConverterProps {
  amount: string;
  setAmount: (value: string) => void;
  chosenCurrencies: IChosenCurrencies;
  setChosenCurrencies: (field: 'from' | 'to', currency: string) => void;
  swapCurrencies: () => void;
}

export default function Converter({
  amount,
  setAmount,
  chosenCurrencies,
  setChosenCurrencies,
  swapCurrencies,
}: ConverterProps) {
  const { isLoading } = useCurrencyContext();
  const { from: fromCurrency, to: toCurrency } = chosenCurrencies;

  return (
    <>
      {isLoading || !fromCurrency || !toCurrency ? (
        <Skeleton className={styles.skeleton} />
      ) : (
        <div className={styles.root}>
          <div className={styles.amount}>
            <label htmlFor="amount-input" className="h4">
              Amount
            </label>
            <input
              id="amount-input"
              type="text"
              className={clsx('field', 'h6')}
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="Enter amount"
            />
          </div>

          <Currencies
            chosenCurrencies={chosenCurrencies}
            setChosenCurrencies={setChosenCurrencies}
            swapCurrencies={swapCurrencies}
          />
        </div>
      )}
    </>
  );
}
