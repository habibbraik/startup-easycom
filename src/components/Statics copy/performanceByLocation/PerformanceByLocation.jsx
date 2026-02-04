import React from 'react';
import MainTitlePages from '@/components/mainTitlePages/MainTitlePages';
import PerformanceByLocationCom from '@/components/performanceByLocation/PerformanceByLocationCom';
import styles from './performanceByLocation.module.css';

const PerformanceByLocation = () => {
  return (
    <div className={styles.performanceByLocationPage}>
      <MainTitlePages
        title="Camera canon / Performance by location"
        link="/statics"
      />
      <PerformanceByLocationCom />
    </div>
  );
};

export default PerformanceByLocation;
