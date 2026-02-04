"use client";
import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import styles from './totalSales.module.css';

/**
 * Component to display total confirmed sales over different time intervals.
 * @param {{ orders: import('@prisma/client').Contact[] }} props
 */
const TotalSales = ({ orders = [] }) => {
  const [filter, setFilter] = useState('daily');
  // filter only confirmed orders
  const confirmedOrders = orders?.filter(order => order.status === 'confirmed');

  // helper to get week of month
  const getWeekOfMonth = date => Math.ceil(date.getDate() / 7);

  // Prepare daily data (Sun-Sat)
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dailyCounts = dayNames.reduce((acc, day) => ({ ...acc, [day]: 0 }), {});
  confirmedOrders.forEach(o => {
    const date = new Date(o.createdAt);
    const day = dayNames[date.getDay()];
    dailyCounts[day]++;
  });
  const dataDaily = dayNames.map(day => ({ name: day, value: dailyCounts[day] }));

  // Prepare weekly data (Week1-Week4)
  const weeklyCounts = { Week1: 0, Week2: 0, Week3: 0, Week4: 0 };
  confirmedOrders.forEach(o => {
    const date = new Date(o.createdAt);
    const wk = getWeekOfMonth(date);
    const key = `Week${wk}`;
    if (weeklyCounts.hasOwnProperty(key)) {
      weeklyCounts[key]++;
    }
  });
  const dataWeekly = Object.entries(weeklyCounts).map(([name, value]) => ({ name, value }));

  // Prepare monthly data (Jan-Dec)
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const monthlyCounts = monthNames.reduce((acc, m) => ({ ...acc, [m]: 0 }), {});
  confirmedOrders.forEach(o => {
    const date = new Date(o.createdAt);
    const m = monthNames[date.getMonth()];
    monthlyCounts[m]++;
  });
  const dataMonthly = monthNames.map(m => ({ name: m, value: monthlyCounts[m] }));

  const selectedData =
    filter === 'daily' ? dataDaily : filter === 'weekly' ? dataWeekly : dataMonthly;

  return (
    <div className={styles.totalSales}>
      <div className={styles.totalSalesHeaderContent}>
        <h1 className={styles.totalSalesTitle}>Total Sales (Orders)</h1>
        <div className={styles.filterSalesDWM}>
          {['daily','weekly','monthly'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={filter === f ? styles.filtered : ''}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200} className={styles.areaChartNormalScreen}>
        <AreaChart data={selectedData} margin={{ top: 20, right: 0, left: 1, bottom: 0 }}>
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1C1A38" stopOpacity={1} />
              <stop offset="95%" stopColor="#111111" stopOpacity={1} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} className={styles['grid-lines']} />
          <XAxis dataKey="name" className={styles['axis-text']} axisLine={false} tickLine={false} dy={10} />
          <YAxis dataKey="value" className={styles['axis-text']} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1E1E1E', borderRadius: '8px', border: 'none', color: '#ffffff' }}
          />
          <Area type="monotone" dataKey="value" stroke="#665DF5" strokeWidth={2} fill="url(#colorGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TotalSales;
