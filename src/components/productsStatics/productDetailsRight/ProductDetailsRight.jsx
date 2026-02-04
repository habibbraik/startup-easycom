import React from 'react';
import Link from 'next/link';
import styles from './productDetailsRight.module.css';

const returnsCustomer = [
  {
    img: '/general/testImage.png',
    productName: 'iphone 15 pro max',
    sale: 294,
    return: 2,
    stock: 999,
  },
  {
    img: '/general/testImage.png',
    productName: 'iphone 15 pro max',
    sale: 294,
    return: 2,
    stock: 999,
  },
  {
    img: '/general/testImage.png',
    productName: 'iphone 15 pro max',
    sale: 294,
    return: 2,
    stock: 999,
  },
  {
    img: '/general/testImage.png',
    productName: 'iphone 15 pro max',
    sale: 294,
    return: 2,
    stock: 999,
  },
  {
    img: '/general/testImage.png',
    productName: 'iphone 15 pro max',
    sale: 294,
    return: 2,
    stock: 999,
  },
];

const ProductDetailsRight = () => {
  return (
    <div className={styles.ProductDetailsRight}>
      <h1>list of customers who have made the most returns</h1>
      <div className={styles.productsDetailReturns}>
        <div className={styles.titlesReturnsProduct}>
          <h2>product name</h2>
          <span>sales</span>
          <span>returns</span>
          <span>stock</span>
          <span>action</span>
        </div>
        <div className={styles.detailsOfDetailsProduct}>
          {returnsCustomer.map((item, index) => (
            <div key={index} className={styles.theRealInformation}>
              <div className={styles.personnelDetailsProduct}>
                <img src={item.img} alt={item.productName} />
                <p>{item.productName}</p>
              </div>
              <span>{item.sale}</span>
              <span className={styles.itemReturnedDetails}>{item.return}</span>
              <span>{item.stock}</span>
              <button>Explore</button>
            </div>
          ))}
        </div>
      </div>
      <Link href="">
        <button>See All</button>
      </Link>
    </div>
  );
};

export default ProductDetailsRight;
