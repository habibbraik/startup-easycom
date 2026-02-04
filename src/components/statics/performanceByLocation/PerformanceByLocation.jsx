// components/statics/performanceByLocation/PerformanceByLocation.tsx
"use client";

import React, { useMemo } from 'react';
import Link from 'next/link';
import styles from './performanceByLocation.module.css';



const PerformanceByLocation = ({ orders }) => {
  const performanceData = useMemo(() => {
    // 1. صفي الطلبات المؤكدة فقط
    const confirmed = orders.filter(o => o.status === 'confirmed');

    // 2. احسب عدد الطلبات لكل عنوان
    const counts  = {};
    confirmed.forEach(o => {
      const loc = (o.address ?? 'Unknown').toUpperCase();
      counts[loc] = (counts[loc] || 0) + 1;
    });

    // 3. إجمالي الطلبات المؤكدة
    const total = Object.values(counts).reduce((sum, c) => sum + c, 0) || 1;

    // 4. حوّل الـ counts إلى مصفوفة مع حساب النسب المئوية
    return Object.entries(counts)
      .map(([location, value]) => ({
        location,
        value,
        // حسب المثال: ( value ÷ total ) × 100
        percent: Math.round((value / total) * 1000) / 10, // مع منزل عشرية واحدة
      }))
      // 5. رتب تنازلياً حسب النسبة
      .sort((a, b) => b.percent - a.percent);
  }, [orders]);

  return (
    <div className={styles.performanceByLocation}>
      <h3 className={styles.title}>Performance by location</h3>
      <div className={styles.performanceList}>
        {performanceData.map((item, i) => (
          <div key={i} className={styles.performanceItem}>
            <span className={styles.location}>{item.location}</span>
            <div className={styles.progressBar}>
              <div
                className={styles.progress}
                style={{ width: `${item.percent}%`, backgroundColor: '#A78BFA' }}
              />
            </div>
            <span className={styles.percentage}>{item.percent}%</span>
          </div>
        ))}
      </div>
      <Link href="/statics/performanceByLocation">
        <button className={styles.seeMore}>See More</button>
      </Link>
    </div>
  );
};

export default PerformanceByLocation;

// import React from 'react';
// import Link from 'next/link';
// import styles from './performanceByLocation.module.css';

// const PerformanceByLocation = ({orders}) => {
//   const data = [
//     { location: "Alger", value: 43 },
//     { location: "Boumerdes", value: 10 },
//     { location: "Bouira", value: 4 },
//     { location: "Tizi Ouzou", value: 45 },
//     { location: "Blida", value: 20 }
//   ];

//   return (
//     <div className={styles.performanceByLocation}>
//       <h3 className={styles.title}>Performance by location</h3>
//       <div className={styles.performanceList}>
//         {data.map((item, index) => (
//           <div key={index} className={styles.performanceItem}>
//             <span className={styles.location}>{item.location}</span>
//             <div className={styles.progressBar}>
//               <div
//                 className={styles.progress}
//                 style={{
//                   width: `${item.value}%`,
//                   backgroundColor: '#A78BFA'
//                 }}
//               ></div>
//             </div>
//             <span className={styles.percentage}>{item.value}%</span>
//           </div>
//         ))}
//       </div>
//       <Link href="/statics/performanceByLocation">
//         <button className={styles.seeMore}>See More</button>
//       </Link>
//     </div>
//   );
// };

// export default PerformanceByLocation;
