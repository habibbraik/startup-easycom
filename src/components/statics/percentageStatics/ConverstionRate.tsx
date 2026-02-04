import React from 'react';
import styles from './percentageStatics.module.css';

interface ConversionRateProps {
  numberOfReaction?: number;
  orders?: number;
}

const ConverstionRate: React.FC<ConversionRateProps> = ({
  numberOfReaction = 0,
  orders = 0,
}) => {
  // avoid division by zero
  const percentage = numberOfReaction > 0 ? (orders / numberOfReaction) * 100 : 0;

  return (
    <div className={styles.percentageStatics}>
      <div className={styles.topPercentageContent}>
        <h1>Conversion rate</h1>
        <div className={styles.topPercentageNumberRating}>
          <h5>
            Number of reactions: <span>{numberOfReaction}</span>
          </h5>
          <h5>
            Number of orders: <span>{orders}</span>
          </h5>
        </div>
      </div>
      <span>{percentage.toFixed(0)}%</span>
    </div>
  );
};

export default ConverstionRate;
