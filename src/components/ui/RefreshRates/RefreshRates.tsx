import clsx from 'clsx';
import styles from './RefreshRates.module.css';
import { RefreshRatesIcon } from 'components/ui/icons';

interface RefreshRatesProps {
  onRefresh: () => void;
}

export default function RefreshRates({ onRefresh }: RefreshRatesProps) {
  return (
    <div className={clsx('h4', styles.root)} onClick={onRefresh}>
      <RefreshRatesIcon />
      <span className={styles.text}>Refresh rates</span>
    </div>
  );
}
