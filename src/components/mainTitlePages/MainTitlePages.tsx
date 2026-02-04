"use client";
import React from "react";
import Link from "next/link";
import styles from "./mainTitlePage.module.css";

interface MainTitlePagesProps {
  title: string;
  link?: string; // جعلها اختيارية
}

const MainTitlePages = ({ title, link }: MainTitlePagesProps) => {
  return (
    <div className={styles.mainTitlePages}>
      {link ? (
        <Link href={link}>
          <div className={styles.mainTitleArrowBack}>
            <img src="/general/Arrow 8.png" alt="Back Arrow" />
          </div>
        </Link>
      ) : (
        <div className={styles.mainTitleArrowBack}>
          <img src="/general/Arrow 8.png" alt="Back Arrow" />
        </div>
      )}
      <h1>{title}</h1>
    </div>
  );
};

export default MainTitlePages;
