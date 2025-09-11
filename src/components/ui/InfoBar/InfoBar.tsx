import styles from './InfoBar.module.css';
import OnlineStatus from 'components/ui/statuses/OnlineStatus/OnlineStatus';
import OfflineStatus from 'components/ui/statuses/OfflineStatus/OfflineStatus';
import RefreshRates from 'components/ui/RefreshRates/RefreshRates';
import UpdateInfo from 'components/ui/UpdateInfo/UpdateInfo';
import { useNetworkStatus } from 'hooks';
import { useCurrencyContext } from 'contexts';

export default function InfoBar() {
  const { getNewCurrencies, updatedDate } = useCurrencyContext();
  const { isOnline } = useNetworkStatus();
  return (
    <div className={styles.root}>
      {isOnline ? <OnlineStatus /> : <OfflineStatus />}

      <UpdateInfo updatedDate={updatedDate} isOnline={isOnline} />

      <RefreshRates onRefresh={getNewCurrencies} />
    </div>
  );
}
