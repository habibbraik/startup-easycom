"use client";
import React from "react";
import styles from "./detailedFilterSection.module.css";

const detailedFilter: string[] = [
  "full name",
  "product",
  "price",
  "date",
  "credibility",
  "confirmed.o",
  "returned.o",
  "params",
];

const DetailedFilterSection = () => {
  return (
    <div className={styles.detailedFilterSection}>
      {detailedFilter.map((item, index) => (
        <h3 key={index}>{item}</h3>
      ))}
    </div>
  );
};

export default DetailedFilterSection;
