import styles from './InfoBar.module.css';
import { useNetworkStatus } from 'hooks';
import { useCurrencyContext } from 'contexts';
import { lazy } from 'react';
import OnlineStatus from 'components/ui/currencyInfo/OnlineStatus/OnlineStatus';
import RefreshRates from 'components/ui/currencyInfo/RefreshRates/RefreshRates';
import UpdateInfo from 'components/ui/currencyInfo/UpdateInfo/UpdateInfo';

const OfflineStatus = lazy(
  () => import('components/ui/currencyInfo/OfflineStatus/OfflineStatus')
);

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
