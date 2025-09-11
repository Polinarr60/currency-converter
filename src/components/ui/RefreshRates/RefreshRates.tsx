import clsx from 'clsx';
import styles from './RefreshRates.module.css';
import { RefreshRatesIcon } from 'components/ui/icons';
import { useThrottle } from 'hooks';

interface RefreshRatesProps {
  onRefresh: () => void;
}

export default function RefreshRates({ onRefresh }: RefreshRatesProps) {
  const throttledRefresh = useThrottle(onRefresh, 3000);
  return (
    <div className={clsx('h4', styles.root)} onClick={throttledRefresh}>
      <RefreshRatesIcon />
      <span className={styles.text}>Refresh rates</span>
    </div>
  );
}
