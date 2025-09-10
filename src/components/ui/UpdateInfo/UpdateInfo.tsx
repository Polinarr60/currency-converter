import { ClockIcon } from 'components/ui/icons';
import styles from './UpdateInfo.module.css';
import clsx from 'clsx';

interface UpdateInfoProps {
  lastUpdated: string | null;
}

export default function UpdateInfo({ lastUpdated }: UpdateInfoProps) {
  return (
    <>
      {lastUpdated && (
        <div className={clsx('h5', styles.root)}>
          <ClockIcon />
          Last updated: {lastUpdated}
        </div>
      )}
    </>
  );
}
