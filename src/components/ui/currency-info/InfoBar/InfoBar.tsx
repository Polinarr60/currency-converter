import styles from './InfoBar.module.css';
import { useNetworkStatus } from 'hooks';
import { useCurrencyContext } from 'contexts';
import OnlineStatus from 'components/ui/currency-info/OnlineStatus/OnlineStatus';
import OfflineStatus from 'components/ui/currency-info/OfflineStatus/OfflineStatus';
import UpdateInfo from 'components/ui/currency-info/UpdateInfo/UpdateInfo';
import RefreshRates from 'components/ui/currency-info/RefreshRates/RefreshRates';

export default function InfoBar() {
  const { updatedDate, getNewCurrencies } = useCurrencyContext();
  const { isOnline } = useNetworkStatus();
  return (
    <div className={styles.root}>
      {isOnline ? <OnlineStatus /> : <OfflineStatus />}

      <UpdateInfo updatedDate={updatedDate} isOnline={isOnline} />

      <RefreshRates onRefresh={getNewCurrencies} />
    </div>
  );
}
