import React from 'react'
import ProductsStatics from '@/components/productsStatics/ProductsStatics'
import styles from  './productStaticsPage.module.css'

const ProductStaticsPage = () => {
    return (
        <div className={styles.ProductStaticsPage}>
            <ProductsStatics />
        </div>
    )
}

export default ProductStaticsPage