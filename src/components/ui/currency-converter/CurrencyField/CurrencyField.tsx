import clsx from 'clsx';
import styles from './CurrencyField.module.css';
import { useCurrencyContext, useModal } from 'contexts';
import { lazy } from 'react';

const CurrencySelector = lazy(
  () => import('components/ui/currency-list/CurrencySelector/CurrencySelector')
);

interface CurrencyFieldProps {
  currencyCode: string;
  onChange: (currency: string) => void;
}

export default function CurrencyField({
  currencyCode,
  onChange,
}: CurrencyFieldProps) {
  const { openModal, closeModal } = useModal();
  const { currenciesMap } = useCurrencyContext();

  const handleClick = () => {
    openModal(
      'currency-selector',
      <CurrencySelector
        onSelect={currencyCode => {
          onChange(currencyCode);
          closeModal();
        }}
        onClose={closeModal}
        selectedCurrency={currencyCode}
      />
    );
  };
  return (
    <div className={clsx('field', styles.root)} onClick={handleClick}>
      <div className={clsx('h4', styles.currencyIcon)}>
        {currenciesMap.get(currencyCode)?.symbol}
      </div>
      <div className={styles.currencyInfo}>
        <span className={clsx('h4', styles.currencyCode)}>{currencyCode}</span>
        <span className={clsx('h6', styles.name)}>
          {currenciesMap.get(currencyCode)?.name}
        </span>
      </div>
    </div>
  );
}
