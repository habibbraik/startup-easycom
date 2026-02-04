import React from 'react';
import ProductCards2 from '@/components/productCards/ProductCards2';
import styles from './productsStatics.module.css';
import AllProductCards2 from './_components/AllProductCards2';
import { getSales } from '@/actions/funnels';

const ProductsStatics = async () => {
  const sales = await getSales()
  return (
    <div className={styles.productsStatics}>
      <div className={styles.productsContent}>
        <h1>Products Statics</h1>
        <input type="text" placeholder="Search" className={styles.searchInput} />
        <AllProductCards2 sales={sales} />
      </div>  
    </div>
  );
};

export default ProductsStatics;
