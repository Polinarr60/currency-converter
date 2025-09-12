import styles from './CurrencySelectorList.module.css';
import { useCurrencyContext } from 'contexts';
import CurrencySelectorListItem from 'components/ui/CurrencySelectorListItem/CurrencySelectorListItem';
import { useEffect, useRef } from 'react';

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
  const { currenciesMap } = useCurrencyContext();
  const selectedItemRef = useRef<HTMLLIElement>(null);
  const focusedItemRef = useRef<HTMLLIElement>(null);

  const currenciesArray = Array.from(currenciesMap.values());

  const filteredCurrencies = currenciesArray.filter(currency => {
    if (!search) return true;

    const searchLower = search.toLowerCase();
    const codeMatch = currency.code.toLowerCase().includes(searchLower);
    const nameMatch = currency.name.toLowerCase().includes(searchLower);

    return codeMatch || nameMatch;
  });

  const handleListKeyDown = (e: React.KeyboardEvent, currencyCode: string) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        break;
      case 'ArrowUp':
        e.preventDefault();
        break;
      case 'Enter':
        e.preventDefault();
        onClick(currencyCode);
        break;
    }
  };

  useEffect(() => {
    if (focusedItemRef.current) {
      focusedItemRef.current.focus();
    }
  }, []);

  return (
    <ul className={styles.root}>
      {filteredCurrencies.length > 0 ? (
        filteredCurrencies.map(currency => (
          <li
            key={currency.code}
            ref={currency.code === selectedCurrency ? selectedItemRef : null}
            className={styles.currencyItem}
            onClick={() => onClick(currency.code)}
            onKeyDown={e => handleListKeyDown(e, currency.code)}
            tabIndex={0}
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
