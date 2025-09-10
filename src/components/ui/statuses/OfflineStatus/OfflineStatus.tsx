import clsx from 'clsx';
import styles from './OfflineStatus.module.css';
import { OfflineStatusIcon } from 'components/ui/icons';

export default function OfflineStatus() {
  return (
    <div className={clsx('h4', styles.root)}>
      <OfflineStatusIcon />
      <span className={styles.text}>Offline</span>
    </div>
  );
}
