import { ClockIcon } from 'components/ui/icons';
import styles from './UpdateInfo.module.css';
import clsx from 'clsx';
import { formatDate } from 'utils';
import Skeleton from 'components/ui/Skeleton/Skeleton';

interface UpdateInfoProps {
  updatedDate: string | null;
  isOnline: boolean;
}

export default function UpdateInfo({ updatedDate, isOnline }: UpdateInfoProps) {
  const getDisplayText = () => {
    if (!isOnline && updatedDate)
      return `Using cached rates from ${formatDate(updatedDate)}`;

    if (updatedDate) {
      return `Last updated: ${formatDate(updatedDate)}`;
    }

    return <Skeleton className={styles.skeleton} />;
  };

  return (
    <div className={clsx('h5', styles.root)}>
      <div className={styles.icon}>
        <ClockIcon />
      </div>
      {getDisplayText()}
    </div>
  );
}
