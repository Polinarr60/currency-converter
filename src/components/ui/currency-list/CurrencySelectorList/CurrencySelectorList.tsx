import styles from './CurrencySelectorList.module.css';
import CurrencySelectorListItem from 'components/ui/currency-list/CurrencySelectorListItem/CurrencySelectorListItem';
import { useCurrencySelector } from 'hooks';

interface CurrencySelectorListProps {
  selectedCurrency: string;
  onClick: (currency: string) => void;
  search: string;
}

export default function CurrencySelectorList({
  selectedCurrency,
  onClick,
  search,
}: CurrencySelectorListProps) {
  const { focusedIndex, handleKeyDown, filteredCurrencies, itemRefs } =
    useCurrencySelector({
      search,
      onClick,
    });

  return (
    <ul className={styles.root} onKeyDown={handleKeyDown} tabIndex={0}>
      {filteredCurrencies.length > 0 ? (
        filteredCurrencies.map((currency, index) => (
          <li
            key={currency.code}
            ref={el => {
              itemRefs.current[index] = el;
            }}
            className={styles.currencyItem}
            onClick={() => onClick(currency.code)}
            tabIndex={-1}
            data-focused={index === focusedIndex}
          >
            <CurrencySelectorListItem
              isActive={currency.code === selectedCurrency}
              selectedCurrency={currency.code}
              currencyIcon={currency.symbol}
            />
          </li>
        ))
      ) : (
        <li className={styles.noResults}>
          <p className="h4">No currencies found</p>
        </li>
      )}
    </ul>
  );
}
