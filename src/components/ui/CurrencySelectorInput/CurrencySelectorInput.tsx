import { useState } from 'react';
import styles from './CurrencySelectorInput.module.css';
import { SearchIcon } from 'components/ui/icons';
import clsx from 'clsx';

export default function CurrencySelectorInput() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className={styles.root}>
      <div className={styles.searchIcon}>
        <SearchIcon />
      </div>
      <input
        type="text"
        placeholder="Search currency"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className={clsx('h3', styles.searchInput)}
      />
    </div>
  );
}
