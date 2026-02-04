"use client"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import styles from './productPerformanceByTargetGroup.module.css';

const data = [
  { ageGroup: "0-18", percentage: 20 },
  { ageGroup: "18-35", percentage: 80 },
  { ageGroup: "35-50", percentage: 40 },
  { ageGroup: "50-80", percentage: 10 }
];

const ProductPerformanceByTargetGroup = () => {
  return (
    <div className={styles.productPerformanceByTargetGroup}>
      <h3 className={styles.chartTitle}>Ad performance by target group</h3>
      <div className={styles.stats}>
        <span>Reaction: <b>14,756</b></span>
        <span>Comments: <b>3,756</b></span>
        <span>Share: <b>756</b></span>
      </div>
      <ResponsiveContainer width={500} height={165}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
          <CartesianGrid vertical={false} horizontal={true} stroke="#191919" />
          <XAxis
            dataKey="ageGroup"
            tick={{ fill: "#C3C3C3", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            dataKey="percentage"
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tickFormatter={(tick) => `${tick}%`}
            tick={{ fill: "#C3C3C3", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip cursor={{ fill: "rgba(255,255,255,0.1)" }} />
          <Bar
            dataKey="percentage"
            fill="#A78BFA"
            radius={[20, 20, 0, 0]}
            barSize={30}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductPerformanceByTargetGroup;
