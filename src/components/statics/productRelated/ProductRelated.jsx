"use client";
import React from 'react';
import Link from 'next/link';
import { Cell, Pie, PieChart } from 'recharts';
import styles from './productRelated.module.css';

const data = [
  { name: "Price", value: 30, color: "#864AE1" },
  { name: "Quality", value: 25, color: "#534AE1" },
  { name: "Delivery delayed", value: 20, color: "#1B1878" },
  { name: "Customer behavior", value: 25, color: "#ABA6F8" },
];

const ProductRelated = () => {
  return (
    <div className={styles.productRelated}>
      <div className={styles.productRelatedContent}>
        <h1>Product related complaints</h1>
        <div className={styles.pieChartProduct}>
          <PieChart width={210} height={210}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={105}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
              cornerRadius={20}
              paddingAngle={2}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              className={styles.chartTextRelatedProduct}
            >
              Analysis based on <tspan x="50%" dy="1.5em">580 clients</tspan>
            </text>
          </PieChart>
        </div>
        <div className={styles["pieChartProduct-bigScreen"]}>
          <PieChart width={250} height={250}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={100}
              outerRadius={125}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
              cornerRadius={20}
              paddingAngle={2}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              className={styles.chartTextRelatedProduct}
            >
              Analysis based on <tspan x="50%" dy="1.5em">580 clients</tspan>
            </text>
          </PieChart>
        </div>
        <div className={styles.legend}>
          {data.map((entry, index) => (
            <div key={index} className={styles.legendItem}>
              <span className={styles.dot} style={{ backgroundColor: entry.color }}></span>
              {entry.name}
            </div>
          ))}
        </div>
      </div>
      <Link href="/statics/productRelatedComplaints">
        <button className={styles["see-more-btn"]}>See More</button>
      </Link>
    </div>
  );
};

export default ProductRelated;
