import React from 'react';
import clsx from 'clsx';
import styles from './CurrencyField.module.css';
import { useModal } from 'contexts';
import CurrencySelector from 'components/ui/CurrencySelector/CurrencySelector';
import { ICurrency } from 'types';

interface CurrencyFieldProps {
  currency: ICurrency;
  currencyIcon: React.ReactNode;
}

export default function CurrencyField({
  currency,
  currencyIcon,
}: CurrencyFieldProps) {
  const { openModal } = useModal();

  const handleClick = () => {
    // openModal(
    //   'currency-selector',
    //   <CurrencySelector
    //     onSelect={currency => {
    //       onCurrencyChange?.(currency);
    //       closeModal();
    //     }}
    //     selectedCurrency={currency}
    //   />
    // );
  };
  return (
    <div className={clsx('field', styles.root)} onClick={handleClick}>
      <div className={styles.currencyIcon}>{currencyIcon}</div>
      <div className={styles.currencyInfo}>
        <span className={clsx('h4', styles.currencyAbbr)}>{currency.abbr}</span>
        <span className="h7">{currency.abbr}</span>
      </div>
    </div>
  );
}
