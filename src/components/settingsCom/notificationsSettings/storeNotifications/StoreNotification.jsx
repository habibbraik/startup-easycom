"use client"
import React, { useState } from 'react';
import styles from './storeNotification.module.css';
import { toast } from 'sonner';
import axios from 'axios';

const aiAppNotifications = [
  {
    id: 1,
    ntf: 'New update to the application',
    state: true
  },
  {
    id: 2,
    ntf: 'Request direct technical support',
    state: true
  },
  {
    id: 3,
    ntf: 'Notice of technical problem',
    state: true
  },
  {
    id: 4,
    ntf: 'Your opinion on the application',
    state: true
  }
];

const StoreNotification = ({prefs}) => {
   const ntfNames = aiAppNotifications.map((ntf) => ntf.ntf);
     const [isPending, setIsPending] = useState(false)
    const filteredPrefs = prefs.filter((pref) =>
      ntfNames.includes(pref.notification)
    );
  const [aiApp, setAiApp] = useState(filteredPrefs);

  const handleToggle = async (id) => {
    setIsPending(true)
    const originalState = aiApp;
    const newEnabledState = !originalState.find(ntf => ntf.id === id).enabled;

    setAiApp(prev =>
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
      setAiApp(originalState)
    }
    } catch (error) {
      setAiApp(originalState); // Revert on error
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
        {aiApp.map((item) => (
          <div key={item.id}
           className={styles.singleItemOrderAndReturnNot}
           >
            <h3>{item.ntf}</h3>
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

export default StoreNotification;
