import React from 'react';
import styles from './percentageStatics.module.css';

const ROI = ({mony}) => {
  const formatted = mony ? parseFloat(mony.toFixed(2)) : 0;
  const profits =200;
  const roi = ((profits / formatted) * 100).toFixed(2);

  return (
    <div className={styles.percentageStatics}>
      <div className={styles.topPercentageContent}>
        <h1>Return on investment</h1>
        <div className={styles.topPercentageNumberRating}>
          <h5>
            Money spent: <span>{formatted} DA</span>
          </h5>
          <h5>
            Profits: <span>{profits.toFixed(0)} DA</span>
          </h5>
        </div>
      </div>
      <span>{roi}%</span>
    </div>
  );
};

export default ROI;
