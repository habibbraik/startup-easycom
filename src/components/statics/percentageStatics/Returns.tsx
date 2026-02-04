import React from 'react';
import styles from './percentageStatics.module.css';
import { Contact } from '@prisma/client';



interface ReturnsProps {
  orders?: Contact[];
}

const Returns: React.FC<ReturnsProps> = ({ orders = [] }) => {
  // Count confirmed and returned orders
  const confirmedCount = orders.filter(order => order.status === 'confirmed').length;
  const returnedCount = orders.filter(order => order.status === 'returned').length;

  // Calculate return rate percentage
  const totalCount = confirmedCount + returnedCount;
  const returnRate = totalCount > 0 ? (returnedCount / totalCount) * 100 : 0;

  return (
    <div className={styles.percentageStatics}>
      <div className={styles.topPercentageContent}>
        <h1>Returns percentage</h1>
        <div className={styles.topPercentageNumberRating}>
          <h5>
            Confirmed orders: <span>{confirmedCount}</span>
          </h5>
          <h5>
            Returned orders: <span>{returnedCount}</span>
          </h5>
        </div>
      </div>
      <span>{returnRate.toFixed(0)}%</span>
    </div>
  );
};

export default Returns;
