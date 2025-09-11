import styles from './CurrencySelector.module.css';
import clsx from 'clsx';
import { CrossIcon } from 'components/ui/icons';
import CurrencySelectorInput from 'components/ui/CurrencySelectorInput/CurrencySelectorInput';
import { useState } from 'react';

interface Currency {
  code: string;
  name: string;
  symbol: string;
}

interface CurrencySelectorProps {
  onSelect?: (currency: Currency) => void;
  onClose?: () => void;
  selectedCurrency?: string;
}

export default function CurrencySelector({
  onSelect,
  onClose,
  selectedCurrency,
}: CurrencySelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <p className={clsx('h2', styles.title)}>Select currency</p>
        <button className={styles.closeButton} onClick={onClose}>
          <CrossIcon />
        </button>
      </div>
      <p className={clsx('h3', styles.description)}>
        Choose a currency from the list below or use the search bar to find a
        specific currency.
      </p>
      <CurrencySelectorInput value={searchTerm} onChange={setSearchTerm} />{' '}
    </div>
  );
}
