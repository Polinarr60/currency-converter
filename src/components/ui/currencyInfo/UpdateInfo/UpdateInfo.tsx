import { ClockIcon } from 'components/ui/icons';
import styles from './UpdateInfo.module.css';
import clsx from 'clsx';
import { formatDate } from 'utils';
import Skeleton from 'components/ui/shared/Skeleton/Skeleton';

interface UpdateInfoProps {
  updatedDate: string | null;
  isOnline: boolean;
}

export default function UpdateInfo({ updatedDate, isOnline }: UpdateInfoProps) {
  const getDisplayText = () => {
    console.log('updatedDate', updatedDate, isOnline);
    if (!isOnline && updatedDate)
      return <span>Using cached rates from {formatDate(updatedDate)}</span>;

    if (updatedDate) {
      return <span>Last updated: {formatDate(updatedDate)}</span>;
    }

    return <Skeleton className={styles.skeleton} />;
  };

  return (
    <div className={clsx('h3', styles.root)}>
      <div className={styles.icon}>
        <ClockIcon />
      </div>
      {getDisplayText()}
    </div>
  );
}
