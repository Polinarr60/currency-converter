import clsx from 'clsx';
import styles from './Header.module.css';
import InfoBar from 'components/ui/InfoBar/InfoBar';

export default function Header() {
  return (
    <div className={styles.root}>
      <div className={styles.details}>
        <h1 className="h1">Currency Converter</h1>
        <p className={clsx('h3', styles.description)}>
          Get real-time exchange rates
        </p>
      </div>

      <InfoBar
        isOnline={true}
        lastUpdated="2023-05-01 12:00:00"
        onRefresh={() => {}}
        isLoading={false}
      />
    </div>
  );
}
