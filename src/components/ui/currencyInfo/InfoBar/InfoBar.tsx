import styles from './InfoBar.module.css';
import { useNetworkStatus } from 'hooks';
import { useCurrencyContext } from 'contexts';
import OnlineStatus from 'components/ui/currencyInfo/OnlineStatus/OnlineStatus';
import RefreshRates from 'components/ui/currencyInfo/RefreshRates/RefreshRates';
import UpdateInfo from 'components/ui/currencyInfo/UpdateInfo/UpdateInfo';
import { OfflineStatusIcon } from 'components/ui/icons';

export default function InfoBar() {
  const { updatedDate, getNewCurrencies } = useCurrencyContext();
  const { isOnline } = useNetworkStatus();
  return (
    <div className={styles.root}>
      {isOnline ? <OnlineStatus /> : <OfflineStatusIcon />}

      <UpdateInfo updatedDate={updatedDate} isOnline={isOnline} />

      <RefreshRates onRefresh={getNewCurrencies} />
    </div>
  );
}
