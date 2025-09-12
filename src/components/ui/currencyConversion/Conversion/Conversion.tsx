import clsx from 'clsx';
import styles from './Conversion.module.css';
import { IChosenCurrencies } from 'types';
import { useCurrencyContext } from 'contexts';
import Skeleton from 'components/ui/shared/Skeleton/Skeleton';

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

  return (
    <>
      {isLoading ||
      !chosenCurrencies.fromCurrency ||
      !chosenCurrencies.toCurrency ? (
        <Skeleton className={styles.skeleton} />
      ) : (
        <div className={styles.root}>
          <h3 className="h2">Conversion result</h3>

          <div className={styles.result}>
            <div className={clsx('h0', styles.conversionResult)}>
              {currenciesMap.get(chosenCurrencies.toCurrency.code)?.symbol}
              {conversionResult || 0}
            </div>
            <div className={clsx('h3', styles.currency)}>
              {amount || 0} {chosenCurrencies.fromCurrency.code} =
            </div>
          </div>

          <div className={styles.rates}>
            <div className={styles.rateItem}>
              <span className={clsx('h4', styles.currency)}>Exchange Rate</span>
              <span className="h4">
                1 {chosenCurrencies.fromCurrency.code} ={' '}
                {chosenCurrencies.toCurrency.rate}{' '}
                {chosenCurrencies.toCurrency.code}
              </span>
            </div>
            <div className={styles.rateItem}>
              <span className={clsx('h4', styles.currency)}>Inverse Rate</span>
              <span className="h4">
                1 {chosenCurrencies.toCurrency.code} ={' '}
                {chosenCurrencies.fromCurrency.rate}{' '}
                {chosenCurrencies.fromCurrency.code}
              </span>
            </div>
          </div>

          <div className={clsx('h6', styles.info)}>
            Rates are for informational purposes only and may not reflect
            real-time market rates
          </div>
        </div>
      )}
    </>
  );
}
