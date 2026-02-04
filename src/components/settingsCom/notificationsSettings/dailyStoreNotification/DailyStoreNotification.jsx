"use client"
import React, { useState } from 'react';
import styles from './dailyStoreNotification.module.css';
import axios from 'axios';
import { toast } from 'sonner';

const DailyStoreNotifications = [
  {
    id: 1,
    ntf: 'daily report',
    state: true
  },
  {
    id: 2,
    ntf: 'number of unconfirmed orders',
    state: true
  },
  {
    id: 3,
    ntf: 'best selling product',
    state: true
  },
  {
    id: 4,
    ntf: 'least selling product',
    state: true
  }
];

const DailyStoreNotification = ({prefs}) => {
  const ntfNames = DailyStoreNotifications.map((ntf) => ntf.ntf);
  const [isPending, setIsPending] = useState(false)
const filteredPrefs = prefs.filter((pref) =>
  ntfNames.includes(pref.notification)
);
  const [dailyStore, setDailyStore] = useState(filteredPrefs);

  const handleToggle = async (id) => {
    setIsPending(true)
    const originalState = dailyStore;
    const newEnabledState = !originalState.find(ntf => ntf.id === id).enabled;

    setDailyStore(prev =>
      prev.map(ntf =>
        ntf.id === id ? { ...ntf, enabled: newEnabledState } : ntf
      )
    );

    try {
      const res = await axios.post('/api/notifications/update', {
        id,
        newState: newEnabledState,
      });
if(res.status === 200){
      toast.success(`Successfully ${newEnabledState ? 'enabled' : 'disabled'} notification`);
      setIsPending(false)

    }else{
      toast.error(res.data.error);
      setDailyStore(originalState)
    }
    } catch (error) {
      setDailyStore(originalState); // Revert on error
      toast.error('Failed to update preference');
      console.log(error)
    }
  };
  return (
    <div
     className={styles.orderAndReturn}
     >
      <h1>order and return notifications</h1>
      <div
      className={styles.ordersAndReturnNotificationsContent}
      >
        {dailyStore.map((item) => (
          <div key={item.id}
           className={styles.singleItemOrderAndReturnNot}
           >
            <h3>{item.notification}</h3>
            <button
              onClick={() => handleToggle(item.id)}
              className={`${styles.toggleBtn} ${item.enabled ? styles.active : ''}`}
              disabled={isPending === item.id}
            >
              <div
              className={`${styles.toggleThumb} ${item.enabled ? styles.active : ''}`}
              ></div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyStoreNotification;
