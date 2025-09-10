import clsx from 'clsx';
import styles from './Conversion.module.css';

export default function Conversion() {
  return (
    <div className={styles.root}>
      <h3 className="h2">Conversion result</h3>

      <div className={styles.result}>
        <div className="h0">€0.92</div>
        <div className={clsx('h5', styles.currency)}>1 USD =</div>
      </div>

      <div className={styles.rates}>
        <div className={styles.rateItem}>
          <span className="h4">Exchange Rate</span>
          <span className="h4">1 USD = 0.920000 EUR</span>
        </div>
        <div className={styles.rateItem}>
          <span className="h4">Inverse Rate</span>
          <span className="h4">1 EUR = 1.086957 USD</span>
        </div>
      </div>

      <div className={clsx('h7', styles.info)}>
        Rates are for informational purposes only and may not reflect real-time
        market rates
      </div>
    </div>
  );
}
