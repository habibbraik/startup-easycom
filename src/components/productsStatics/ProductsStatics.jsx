
import HeaderStaticsCard from './headerStaticsCard/HeaderStaticsCard';
import ProductDetailsRight from './productDetailsRight/ProductDetailsRight';
import ProductPerformanceByLocation from './productPerformanceByLocation/ProductPerformanceByLocation';
import ProductPerformanceByTargetGroup from './productPerformanceByTargetGroup/ProductPerformanceByTargetGroup';
import styles from './productsStatics.module.css';

const ProductsStatics = () => {
  return (
    <div className={styles.productsStatics}>
      <div className={styles.leftProductsStaticsLeft}>
        <div className={styles.headerProductsStaticsLeft}>
          <HeaderStaticsCard />
          <HeaderStaticsCard />
        </div>
        <ProductPerformanceByTargetGroup />
        <ProductPerformanceByLocation />
      </div>
      <div className={styles.rightProductsStatics}>
        <ProductDetailsRight />
        <ProductDetailsRight />
      </div>
    </div>
  );
};

export default ProductsStatics;
