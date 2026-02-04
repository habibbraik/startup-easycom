import React from 'react';
import Link from 'next/link';
import styles from './productCards.module.css';

const ProductCards = () => {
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
            <span>11/12/2025</span>
          </div>
          <div className={`${styles.cardDetail} ${styles.confirmed}`}>
            <p>Confirmed Orders</p>
            <span>856</span>
          </div>
          <div className={`${styles.cardDetail} ${styles.return}`}>
            <p>Return Orders</p>
            <span>12</span>
          </div>
        </div>
      </div>
      <Link href="#">
        <button>Browse Data</button>
      </Link>
    </div>
  );
};

export default ProductCards;
