"use client";
import React from "react";
import Link from "next/link";
import styles from "./singleProductAiCard.module.css";
import { Automation } from "@prisma/client";
import { usePaths } from "@/hooks/user-nav";

// تعريف نوع بيانات المنتج

// تمرير `props` مباشرة بدون `React.FC`
const SingleProductAiCard = ({product}) => {
  const { pathname } = usePaths()
  return (
    <div className={styles.singleProductAiCard}>
      <img src={'/educational/educational2.png'} alt={'Headset Gaming'} className={styles.productImage} />
      <div className={styles.infSingleProductAiCard}>
        <h3>Mechanical Keyboard</h3>
        <p>Noise-canceling headphones with 7.1 surround sound.</p>
      </div>
      <Link   href={`${pathname}/${product.id}`}>
        <button className={styles.browseButton}>Browse data</button>
      </Link>
    </div>
  );
};

export default SingleProductAiCard;
