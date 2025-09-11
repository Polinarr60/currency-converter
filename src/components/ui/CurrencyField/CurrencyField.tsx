import clsx from 'clsx';
import styles from './CurrencyField.module.css';
import { useCurrencyContext, useModal } from 'contexts';
import CurrencySelector from 'components/ui/CurrencySelector/CurrencySelector';

interface CurrencyFieldProps {
  currencyCode: string;
  onChange: (currency: any) => void;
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
        onSelect={currency => {
          onChange(currency);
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
        <span className="h7">{currenciesMap.get(currencyCode)?.name}</span>
      </div>
    </div>
  );
}
