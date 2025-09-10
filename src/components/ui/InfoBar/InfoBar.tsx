import styles from './InfoBar.module.css';
import OnlineStatus from 'components/ui/statuses/OnlineStatus/OnlineStatus';
import OfflineStatus from 'components/ui/statuses/OfflineStatus/OfflineStatus';
import RefreshRates from 'components/ui/RefreshRates/RefreshRates';
import UpdateInfo from 'components/ui/UpdateInfo/UpdateInfo';

interface InfoBarProps {
  isOnline: boolean;
  lastUpdated: string | null;
  onRefresh: () => void;
  isLoading?: boolean;
}

export default function InfoBar({
  isOnline,
  lastUpdated,
  onRefresh,
  isLoading = false,
}: InfoBarProps) {
  return (
    <div className={styles.root}>
      {isOnline ? <OnlineStatus /> : <OfflineStatus />}

      <UpdateInfo lastUpdated={lastUpdated} />

      <RefreshRates onRefresh={onRefresh} />
    </div>
  );
}
