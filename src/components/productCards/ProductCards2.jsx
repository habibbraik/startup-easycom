import React from 'react';
import Link from 'next/link';
import styles from './productCards.module.css';

const ProductCards2 = ({id,sales,createdTime}) => {
  const inventory = 10
  const date = new Date(createdTime);
const formatted = date.toLocaleDateString('en-US');
  return (
    <div className={styles.productCards}>
      <div className={styles.imgProductContainer}>
        <img src="/general/productTest.png" alt="Product Test" />
      </div>
      <div className={styles.cardDetails}>
        <h3>Iphone 15 pro max</h3>
        <div className={styles.additionalCardDetails}>
          <div className={`${styles.cardDetail} ${styles.launch}`}>
            <p>Launch Data</p>
            <span>{formatted}</span>
          </div>
          <div className={`${styles.cardDetail} ${styles.confirmed}`}>
            <p>Quantity sold</p>
            <span>{sales}</span>
          </div>
          <div className={`${styles.cardDetail} ${styles.return}`}>
            <p>Remaining quantity</p>
            <span>{inventory - sales}</span>
          </div>
        </div>
      </div>
      <Link href={`/home/productsStatics/${id}`}>
        <button>Browse Data</button>
      </Link>
    </div>
  );
};

export default ProductCards2;
