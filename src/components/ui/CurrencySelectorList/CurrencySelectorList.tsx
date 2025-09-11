import styles from './CurrencySelectorList.module.css';
import { useCurrencyContext } from 'contexts';
import CurrencySelectorListItem from 'components/ui/CurrencySelectorListItem/CurrencySelectorListItem';

interface CurrencySelectorListProps {
  selectedCurrency: string;
  onClick: (currency: string) => void;
}

export default function CurrencySelectorList({
  selectedCurrency,
  onClick,
}: CurrencySelectorListProps) {
  const { currenciesMap } = useCurrencyContext();

  const currenciesArray = Array.from(currenciesMap.values());

  return (
    <ul className={styles.root}>
      {currenciesArray.map(currency => (
        <li
          key={currency.code}
          className={styles.currencyItem}
          onClick={() => onClick(currency.code)}
        >
          <CurrencySelectorListItem
            selectedCurrency={currency.code}
            currencyIcon={currency.symbol}
            isActive={currency.code === selectedCurrency}
          />
        </li>
      ))}
    </ul>
  );
}
