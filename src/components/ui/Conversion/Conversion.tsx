import clsx from 'clsx';
import styles from './Conversion.module.css';
import { ICurrency } from 'types';

interface ConversionProps {
  amount: string;
  fromCurrency: ICurrency;
  toCurrency: ICurrency;
  conversionResult: number;
}

export default function Conversion({
  amount,
  fromCurrency,
  toCurrency,
  conversionResult,
}: ConversionProps) {
  return (
    <div className={styles.root}>
      <h3 className="h2">Conversion result</h3>

      <div className={styles.result}>
        <div className="h0">€{conversionResult}</div>
        <div className={clsx('h5', styles.currency)}>
          {amount || 0} {fromCurrency.abbr} =
        </div>
      </div>

      <div className={styles.rates}>
        <div className={styles.rateItem}>
          <span className="h4">Exchange Rate</span>
          <span className="h4">
            1 {fromCurrency.abbr} = {toCurrency.rate} {toCurrency.abbr}
          </span>
        </div>
        <div className={styles.rateItem}>
          <span className="h4">Inverse Rate</span>
          <span className="h4">
            1 {toCurrency.abbr} = {fromCurrency.rate} {fromCurrency.abbr}
          </span>
        </div>
      </div>

      <div className={clsx('h7', styles.info)}>
        Rates are for informational purposes only and may not reflect real-time
        market rates
      </div>
    </div>
  );
}
