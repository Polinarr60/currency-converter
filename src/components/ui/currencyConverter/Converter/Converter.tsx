import clsx from 'clsx';
import styles from './Converter.module.css';
import Currencies from 'components/ui/currencyConverter/Currencies/Currencies';
import { IChosenCurrencies, ISetChosenCurrenciesProps } from 'types';
import { useCurrencyContext } from 'contexts';
import Skeleton from 'components/ui/shared/Skeleton/Skeleton';

interface ConverterProps {
  amount: string;
  setAmount: (value: string) => void;
  chosenCurrencies: IChosenCurrencies;
  setChosenCurrencies: ({ field, currency }: ISetChosenCurrenciesProps) => void;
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

  return (
    <>
      {isLoading ||
      !chosenCurrencies.fromCurrency ||
      !chosenCurrencies.toCurrency ? (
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
              className={clsx('field', 'h5', styles.input)}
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
