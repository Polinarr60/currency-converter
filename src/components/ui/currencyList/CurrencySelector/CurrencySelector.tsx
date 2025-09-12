import styles from './CurrencySelector.module.css';
import clsx from 'clsx';
import { CrossIcon } from 'components/ui/icons';
import CurrencySelectorInput from 'components/ui/currencyList/CurrencySelectorInput/CurrencySelectorInput';
import { useState } from 'react';
import CurrencySelectorList from 'components/ui/currencyList/CurrencySelectorList/CurrencySelectorList';
import { useDebouncedValue } from 'hooks';

interface CurrencySelectorProps {
  onSelect: (currency: string) => void;
  onClose: () => void;
  selectedCurrency: string;
}

export default function CurrencySelector({
  onSelect,
  onClose,
  selectedCurrency,
}: CurrencySelectorProps) {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue<string>(search, 300);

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
      <CurrencySelectorInput value={search} onChange={setSearch} />
      <CurrencySelectorList
        selectedCurrency={selectedCurrency}
        onClick={onSelect}
        search={debouncedSearch}
      />
    </div>
  );
}
