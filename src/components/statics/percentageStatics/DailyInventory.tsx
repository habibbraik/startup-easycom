
import React from 'react';
import styles from './percentageStatics.module.css';
import { Contact, Order } from '@prisma/client';

// interface Order {
//   status: string;
//   createdAt: string | Date;
// }

interface DailyInventoryProps {
  initialStock?: number;
  orders?: Contact[];
time: Date;
}

const DailyInventory: React.FC<DailyInventoryProps> = ({
  initialStock,
  orders = [],
  time,
}) => {
  // Calculate the start of today
  const todayStart = new Date(time);
  
  // Count only confirmed orders created since todayStart
  const soldToday = orders.filter(order =>
    order.status === 'confirmed' && new Date(order.createdAt) >= todayStart
  ).length;

  // Compute remaining stock, never go below zero
  const remaining = Math.max(initialStock - soldToday, 0);

  return (
    <div className={styles.percentageStatics}>
      <div className={styles.topPercentageContent}>
        <h1>Daily Inventory</h1>
        <div className={styles.topPercentageNumberRating}>
          <h5>
            Quantity sold: <span>{soldToday}</span>
          </h5>
          <h5>
            Remaining quantity: <span>{remaining}</span>
          </h5>
        </div>
      </div>
      <span>
        {soldToday}
        <span id={styles.subTitleDailyInventory}> Order / day</span>
      </span>
    </div>
  );
};

export default DailyInventory;
