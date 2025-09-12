import clsx from 'clsx';
import styles from './Conversion.module.css';
import { IChosenCurrencies } from 'types';
import { useCurrencyContext } from 'contexts';
import Skeleton from 'components/ui/Skeleton/Skeleton';

interface ConversionProps {
  amount: string;
  chosenCurrencies: IChosenCurrencies;
  conversionResult: number | null;
}

export default function Conversion({
  amount,
  chosenCurrencies,
  conversionResult,
}: ConversionProps) {
  const { isLoading, currenciesMap } = useCurrencyContext();
  const { from: fromCurrency, to: toCurrency } = chosenCurrencies;

  return (
    <>
      {isLoading || !fromCurrency || !toCurrency ? (
        <Skeleton className={styles.skeleton} />
      ) : (
        <div className={styles.root}>
          <h3 className="h2">Conversion result</h3>

          <div className={styles.result}>
            <div className="h0">
              ${currenciesMap.get(toCurrency.code)?.symbol}$
              {conversionResult || 0}
            </div>
            <div className={clsx('h5', styles.currency)}>
              {amount || 0} {fromCurrency.code} =
            </div>
          </div>

          <div className={styles.rates}>
            <div className={styles.rateItem}>
              <span className="h4">Exchange Rate</span>
              <span className="h4">
                1 {fromCurrency.code} = {toCurrency.rate} {toCurrency.code}
              </span>
            </div>
            <div className={styles.rateItem}>
              <span className="h4">Inverse Rate</span>
              <span className="h4">
                1 {toCurrency.code} = {fromCurrency.rate} {fromCurrency.code}
              </span>
            </div>
          </div>

          <div className={clsx('h7', styles.info)}>
            Rates are for informational purposes only and may not reflect
            real-time market rates
          </div>
        </div>
      )}
    </>
  );
}
