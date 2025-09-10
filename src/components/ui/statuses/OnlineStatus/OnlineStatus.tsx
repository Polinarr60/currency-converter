import { OnlineStatusIcon } from 'components/ui/icons';
import styles from './OnlineStatus.module.css';
import clsx from 'clsx';

export default function OnlineStatus() {
  return (
    <div className={clsx('h4', styles.root)}>
      <OnlineStatusIcon />
      <div className={styles.text}>Online</div>
    </div>
  );
}
