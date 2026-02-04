"use client"
import React, { useState } from 'react';
import styles from './orderAndReturn.module.css';
import { toast } from 'sonner';
import axios from 'axios';

const orderAndReturnNotifications = [
  {
    id: 1,
    ntf: 'new order',
    state: true,
  },
  {
    id: 2,
    ntf: 'returned orders',
    state: true,
  },
  {
    id: 3,
    ntf: 'order not confirmed',
    state: true,
  },
  {
    id: 4,
    ntf: 'receiving the order',
    state: true,
  },
  {
    id: 5,
    ntf: 'cancel an order',
    state: true,
  },
];

const OrderAndReturn = ({prefs}) => {
  const ntfNames = orderAndReturnNotifications.map((ntf) => ntf.ntf);
const filteredPrefs = prefs.filter((pref) =>
  ntfNames.includes(pref.notification)
);
  const [orderAndReturnNotification, setOrderAndReturnNotification] = useState(filteredPrefs);
    const [isPending, setIsPending] = useState(false)
    const handleToggle = async (id) => {
      setIsPending(true)
      const originalState = orderAndReturnNotification;
      const newEnabledState = !originalState.find(ntf => ntf.id === id).enabled;

      setOrderAndReturnNotification(prev =>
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
        setOrderAndReturnNotification(originalState)
      }
      } catch (error) {
        setOrderAndReturnNotification(originalState); // Revert on error
        toast.error('Failed to update preference');
        console.log(error)
      }
    };



  return (
    <div className={styles.orderAndReturn}>
      <h1>order and return notifications</h1>
      <div className={styles.ordersAndReturnNotificationsContent}>
        {orderAndReturnNotification.map((item) => (
          <div key={item.id} className={styles.singleItemOrderAndReturnNot}>
            <h3>{item.notification}</h3>
            <button
                onClick={() => handleToggle(item.id)}
              className={`${styles.toggleBtn} ${item.enabled ? styles.active : ''}`}
              disabled={isPending === item.id}
            >
              <div className={`${styles.toggleThumb} ${item.enabled ? styles.active : ''}`}></div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderAndReturn;
