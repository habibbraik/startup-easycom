"use client";
import React from "react";
import ProductsAiCom from "@/components/productsAiCom/ProductsAiCom";
import styles from "../productsAi.module.css"; // استيراد ملف CSS module

const ProductsAi= () => {

  return (
    <div className={styles.productsAi}>
      <ProductsAiCom />
    </div>
  )
};

export default ProductsAi;
