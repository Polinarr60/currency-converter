import { useEffect, useMemo, useRef, useState } from 'react';
import { useCurrencyContext } from 'contexts';
import { IDopCurrency } from 'types';

interface UseCurrencySelectorProps {
  search: string;
  onClick: (item: string) => void;
}

interface UseCurrencySelectorReturn {
  focusedIndex: number;
  handleKeyDown: (e: React.KeyboardEvent) => void;
  filteredCurrencies: IDopCurrency[];
  itemRefs: React.RefObject<(HTMLLIElement | null)[]>;
}

export const useCurrencySelector = ({
  search,
  onClick,
}: UseCurrencySelectorProps): UseCurrencySelectorReturn => {
  const { currenciesMap } = useCurrencyContext();
  const [focusedIndex, setFocusedIndex] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const currenciesArray = Array.from(currenciesMap.values());

  const filteredCurrencies = useMemo(() => {
    return currenciesArray.filter(currency => {
      if (!search.trim()) return true;

      const searchLower = search.toLowerCase();
      const codeMatch = currency.code.toLowerCase().includes(searchLower);
      const nameMatch = currency.name.toLowerCase().includes(searchLower);

      return codeMatch || nameMatch;
    });
  }, [search, currenciesArray]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex(prev =>
          prev < filteredCurrencies.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex(prev =>
          prev > 0 ? prev - 1 : filteredCurrencies.length - 1
        );
        break;
      case 'Enter':
        if (filteredCurrencies[focusedIndex]) {
          onClick(filteredCurrencies[focusedIndex].code);
        }
        break;
    }
  };

  useEffect(() => {
    if (itemRefs.current[focusedIndex]) {
      itemRefs.current[focusedIndex]?.focus();
    }
  }, [focusedIndex]);

  return {
    focusedIndex,
    handleKeyDown,
    filteredCurrencies,
    itemRefs,
  };
};
