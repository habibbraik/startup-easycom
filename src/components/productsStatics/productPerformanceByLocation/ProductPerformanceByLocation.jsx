import React from 'react';
import Link from 'next/link';
import styles from './productPerformanceByLocation.module.css';

const data = [
  { location: "Alger", value: 43 },
  { location: "Boumerdes", value: 10 },
  { location: "Bouira", value: 4 },
  { location: "Tizi Ouzou", value: 45 },
  { location: "Blida", value: 20 }
];

const ProductPerformanceByLocation = () => {
  return (
    <div className={styles.productPerformanceByLocation}>
      <h3 className={styles.title}>Performance by location</h3>
      <div className={styles.performanceList}>
        {data.map((item, index) => (
          <div key={index} className={styles.performanceItem}>
            <span className={styles.location}>{item.location}</span>
            <div className={styles.progressBar}>
              <div
                className={styles.progress}
                style={{
                  width: `${item.value}%`,
                  backgroundColor: '#A78BFA'
                }}
              ></div>
            </div>
            <span className={styles.percentage}>{item.value}%</span>
          </div>
        ))}
      </div>
      <Link href="/statics/performanceByLocation">
        <button className={styles.seeMore}>See More</button>
      </Link>
    </div>
  );
};

export default ProductPerformanceByLocation;
