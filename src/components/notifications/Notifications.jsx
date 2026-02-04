import React from 'react';
import NotificationsPage from '@/components/notification/notificationsPage/NotificationsPage';
import styles from './notifications.module.css';

const Notifications = () => {
  return (
    <div className={styles.notifications}>
      <NotificationsPage />
    </div>
  );
};

export default Notifications;