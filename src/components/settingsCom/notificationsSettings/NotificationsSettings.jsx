import React from 'react';
import OrderAndReturn from './orderAndReturn/OrderAndReturn';
import DailyStoreNotification from './dailyStoreNotification/DailyStoreNotification';
import AiApp from './aiAppNotifications/AiApp';
import AdvertisingNotification from './advertesingNotification/AdvertisingNotification';
import StoreNotification from './storeNotifications/StoreNotification';
import styles from './notificationsSettings.module.css';

const NotificationsSettings = ({prefs}) => {
  return (
    <div className={styles.notificationsSettings}>
        <OrderAndReturn prefs={prefs} />
        <DailyStoreNotification prefs={prefs} />
      <AiApp prefs={prefs} />
      <AdvertisingNotification prefs={prefs} />
      <StoreNotification prefs={prefs} />
    </div>
  );
};

export default NotificationsSettings;
