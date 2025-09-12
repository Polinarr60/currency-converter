import styles from './CurrencySelectorInput.module.css';
import { SearchIcon } from 'components/ui/icons';
import clsx from 'clsx';

interface CurrencySelectorInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CurrencySelectorInput({
  value,
  onChange,
}: CurrencySelectorInputProps) {
  return (
    <div
      className={clsx(styles.root, {
        [styles.fullfilled]: value,
      })}
    >
      <div className={styles.searchIcon}>
        <SearchIcon />
      </div>
      <input
        type="text"
        placeholder="Search currency"
        value={value}
        onChange={e => onChange(e.target.value)}
        className={clsx('h3', styles.searchInput)}
        autoFocus
      />
    </div>
  );
}
