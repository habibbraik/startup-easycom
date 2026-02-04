import React from 'react';
import styles from './percentageStatics.module.css';

const Acquisition = ({ moneySpent, numberOfSales }) => {
  const costOfAcquisition = numberOfSales > 0 ? (moneySpent / numberOfSales).toFixed(2) : 0;
  const formatted = moneySpent ? parseFloat(moneySpent.toFixed(2)) : 0;
  return (
    <div className={styles.percentageStatics}>
      <div className={styles.topPercentageContent}>
        <h1>Cost of Acquisition</h1>
        <div className={styles.topPercentageNumberRating}>
          <h5>Money spent: <span>{formatted} DA</span></h5>
          <h5>Sales: <span>{numberOfSales}</span></h5>
        </div>
      </div>
      <span>{costOfAcquisition} DA</span>
    </div>
  );
};

export default Acquisition;
