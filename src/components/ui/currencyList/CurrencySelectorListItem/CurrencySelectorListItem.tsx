import { useCurrencyContext } from 'contexts';
import styles from './CurrencySelectorListItem.module.css';
import clsx from 'clsx';
import TickIcon from 'components/ui/icons/TickIcon';
import React from 'react';

interface CurrencySelectorListItemProps {
  selectedCurrency: string;
  currencyIcon: string;
  isActive?: boolean;
}

const CurrencySelectorListItem = ({
  selectedCurrency,
  currencyIcon,
  isActive = false,
}: CurrencySelectorListItemProps) => {
  const { currenciesMap } = useCurrencyContext();
  return (
    <div className={styles.root}>
      <div className={styles.leftSide}>
        <div className={clsx('h4', styles.currencyIcon)}>{currencyIcon}</div>
        <div className={styles.currencyInfo}>
          <span className={clsx('h4', styles.currencyCode)}>
            {selectedCurrency}
          </span>
          <span className="h6">
            {currenciesMap.get(selectedCurrency)?.name}
          </span>
        </div>
      </div>
      {isActive && (
        <div className={styles.icon}>
          <TickIcon />
        </div>
      )}
    </div>
  );
};

export default React.memo(CurrencySelectorListItem);
