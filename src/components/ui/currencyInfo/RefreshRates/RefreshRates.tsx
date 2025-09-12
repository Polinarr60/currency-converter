import clsx from 'clsx';
import styles from './RefreshRates.module.css';
import { RefreshRatesIcon } from 'components/ui/icons';
import { useThrottle } from 'hooks';
import { useError } from 'contexts';
import React from 'react';

interface RefreshRatesProps {
  onRefresh: () => void;
}

const RefreshRates = ({ onRefresh }: RefreshRatesProps) => {
  const { showError } = useError();

  const throttledRefresh = useThrottle<() => void>(onRefresh, 3000, () =>
    showError('Please wait before refreshing again')
  );

  return (
    <div className={clsx('h4', styles.root)} onClick={throttledRefresh}>
      <RefreshRatesIcon />
      <span className={styles.text}>Refresh rates</span>
    </div>
  );
};

export default React.memo(RefreshRates);
