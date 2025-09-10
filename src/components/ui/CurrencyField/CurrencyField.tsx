import React from 'react';
import clsx from 'clsx';
import styles from './CurrencyField.module.css';
import CurrencySelector from 'components/ui/CurrencySelector/CurrencySelector';
import { useModal } from 'contexts';

interface Currency {
  code: string;
  name: string;
  symbol: string;
}

interface CurrencyFieldProps {
  currencyAbbr: string;
  currencyName: string;
  currencyIcon: React.ReactNode;
  onCurrencyChange?: (currency: Currency) => void;
  selectedCurrency?: string;
}

export default function CurrencyField({
  currencyAbbr,
  currencyName,
  currencyIcon,
  onCurrencyChange,
  selectedCurrency,
}: CurrencyFieldProps) {
  const { openModal, closeModal } = useModal();

  const handleClick = () => {
    openModal(
      'currency-selector',
      <CurrencySelector
        onSelect={currency => {
          onCurrencyChange?.(currency);
          closeModal();
        }}
        onClose={closeModal}
        selectedCurrency={selectedCurrency}
      />
    );
  };

  return (
    <div className={clsx('field', styles.root)} onClick={handleClick}>
      <div className={styles.currencyIcon}>{currencyIcon}</div>
      <div className={styles.currencyInfo}>
        <span className={clsx('h4', styles.currencyAbbr)}>{currencyAbbr}</span>
        <span className="h7">{currencyName}</span>
      </div>
    </div>
  );
}
