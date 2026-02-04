"use client"
import React, { useState} from 'react';
import styles from './notificationPersonnel.module.css';
import { toast } from 'sonner';
import axios from 'axios';

const personnelNotifications = [
  {
    id: 1,
    notification: 'notification of failed login attempts',
    enabled: true
  },
  {
    id: 2,
    notification: 'alert when email or password are changed',
    enabled: true
  },
  {
    id: 3,
    notification: 'notification when logged in from a new device',
    enabled: true
  }
];

const NotificationPersonnel = ({ prefs }) => {
const ntfNames = personnelNotifications.map((ntf) => ntf.notification);
const filteredPrefs = prefs.filter((pref) =>
  ntfNames.includes(pref.notification)
);
  const [notifications, setNotifications] = useState(filteredPrefs);
  const [isPending, setIsPending] = useState(false)
  const handleToggle = async (id) => {
    setIsPending(true)
    const originalState = notifications;
    const newEnabledState = !originalState.find(ntf => ntf.id === id).enabled;

    setNotifications(prev =>
      prev.map(ntf =>
        ntf.id === id ? { ...ntf, enabled: newEnabledState } : ntf
      )
    );

    try {
      console.log(id,newEnabledState)
      const res = await axios.post('/api/notifications/update', {
        id,
        newState: newEnabledState,
      });
if(res.status === 200){
      toast.success(`Successfully ${newEnabledState ? 'enabled' : 'disabled'} notification`);
      setIsPending(false)

    }else{
      toast.error(res.data.error);
      setNotifications(originalState)
    }
    } catch (error) {
      setNotifications(originalState); // Revert on error
      toast.error('Failed to update preference');
      console.log(error)
    }
  };

  return (
    <div className={styles.notificationPersonnel}>
      <h1>Personnel Notifications</h1>
      <div className={styles.itemsPersonnelNotifications}>
        {notifications.map((item) => (
          <div key={item.id} className={styles.singleItemPersonnelNotification}>
            <h3>{item.notification}</h3>
            <button
              onClick={() => handleToggle(item.id)}
              className={`${styles.toggleBtn} ${item.enabled ? styles.active : ""}`}
              disabled={isPending === item.id}
            >
              <div className={`${styles.toggleThumb} ${item.enabled ? styles.active : ""}`}></div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationPersonnel;
