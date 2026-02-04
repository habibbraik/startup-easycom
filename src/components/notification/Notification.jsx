import React from 'react';
import styles from './notification.module.css';

const Notification = ({ msg, key }) => {
  return (
    <div key={key} className={styles.notification}>
      <div className={styles.notificationDetails}>
        <h1>new order</h1>
        <p>{msg.message}</p>
      </div>
      <div className={styles.notificationBtns}>
        <div className={styles['icons-action-button']}>
          <button id={styles.favorNotification}>
            <img src="/general/favorNotification.png" alt="" />
          </button>
          <button id={styles.deleteNotification}>
            <img src="/general/deleteNotification.png" alt="" />
          </button>
        </div>
        <div className={styles['notification-action-button']}>
          <button id={styles.createdAtNotification}>16 min ago</button>
          <button id={styles.viewMoreNotification}>view more</button>
        </div>
      </div>
    </div>
  );
};

export default Notification;