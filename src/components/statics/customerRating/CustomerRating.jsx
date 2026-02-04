import React from 'react';
import Link from 'next/link';
import CustomerOpinion from '@/components/customerOpinion/CustomerOpinion';
import styles from './customerRating.module.css';

const CustomerRating = () => {
  return (
    <div className={styles.customerRating}>
      <h1>Customer rating and opinions</h1>
      <div className={styles.customersContent}>
        <CustomerOpinion />
      </div>
      <Link href="/statics/customersOpinion">
        <button>See More</button>
      </Link>
    </div>
  );
};

export default CustomerRating;