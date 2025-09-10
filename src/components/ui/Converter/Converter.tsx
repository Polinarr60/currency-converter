import clsx from 'clsx';
import styles from './Converter.module.css';
import Currencies from 'components/ui/Currencies/Currencies';

export default function Converter() {
  return (
    <div className={styles.root}>
      <div className={styles.amount}>
        <label className="h4">Amount</label>
        <input
          type="text"
          className={clsx('field', 'h6')}
          defaultValue="1"
          placeholder="Enter amount"
        />
      </div>

      <Currencies />
    </div>
  );
}
