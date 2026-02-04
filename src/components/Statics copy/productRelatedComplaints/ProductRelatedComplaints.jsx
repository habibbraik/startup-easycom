import React from 'react';
import DetailedProductRelatedComplaints from '@/components/detailedProductRelaterComplaints/DetailedProductRelatedComplaints.module';
// import DetailedProductRelatedComplaints from '@/components/';
import MainTitlePages from '@/components/mainTitlePages/MainTitlePages';
import styles from './productRelatedComplaints.module.css';

const ProductRelatedComplaints = () => {
  return (
    <div className={styles.productRelatedComplaintsPage}>
      <MainTitlePages
        title="Camera canon / Product Related Complaints"
        link="/statics"
      />
      <DetailedProductRelatedComplaints />
    </div>
  );
};

export default ProductRelatedComplaints;
