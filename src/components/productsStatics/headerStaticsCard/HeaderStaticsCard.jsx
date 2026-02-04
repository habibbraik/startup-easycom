import React from 'react';
import styles from './headerStaticsCard.module.css';

const HeaderStaticsCard = () => {
  return (
    <div className={styles.headerStaticsCard}>
      <div className={styles.headerStaticsCardTitles}>
        <h2>Percentage of new customers</h2>
        <p>
          total customers: <span>(2148)</span>
        </p>
        <p>
          new customers: <span>(200)</span>
        </p>
      </div>
      <span>68%</span>
    </div>
  );
};

export default HeaderStaticsCard;
