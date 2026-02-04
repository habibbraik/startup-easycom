"use client"
import React, { useState } from 'react';
import styles from './aiApp.module.css';
import axios from 'axios';
import { toast } from 'sonner';

const aiAppNotifications = [
  {
    id: 1,
    ntf: 'Artificial intelligence did not understand',
    state: true,
  },
  {
    id: 2,
    ntf: 'Not all product data is filled in',
    state: true,
  },
  {
    id: 3,
    ntf: 'Not all store data filled in',
    state: true,
  },
];

const AiApp = ({prefs}) => {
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

export default AiApp;
