"use client";
import React, { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import styles from './performanceByTargetGroup.module.css';

/**
 * Component to display ad performance segmented by age group.
 * @param {{ numberOfReaction: number, comments: number, shares: number, data: any }} props
 */
export default function PerformanceByTargetGroup({ numberOfReaction = 0, comments = 0, shares = 0, data }) {
  // Ensure we have the raw array of entries
  const rawData = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
    ? data.data
    : Array.isArray(data?.data?.data)
    ? data.data.data
    : [];

  // Define age brackets mapping from specific API ages to broader groups
  const ageGroupsMap = {
    '0-18': ['0-17', '0-18'],
    '18-35': ['18-24', '25-34'],
    '35-50': ['35-44', '45-50'],
    '50-80': ['51-60', '61-65', '65+', '66-80'],
  };

  // Compute grouped clicks per age bracket
  const barData = useMemo(() => {
    // initialize counts
    const grouped = Object.keys(ageGroupsMap).reduce((acc, group) => {
      acc[group] = 0;
      return acc;
    }, {});

    // sum up clicks
    rawData.forEach(entry => {
      const ageKey = entry.age;
      const clicks = Number(entry.clicks) || 0;

      for (const [group, ages] of Object.entries(ageGroupsMap)) {
        if (ages.includes(ageKey)) {
          grouped[group] += clicks;
          break;
        }
      }
    });

    // total for percentage calculation
    const total = Object.values(grouped).reduce((sum, v) => sum + v, 0);

    // map to array for recharts
    return Object.entries(grouped).map(([ageGroup, count]) => ({
      ageGroup,
      percentage: total ? Math.round((count / total) * 100) : 0
    }));
  }, [rawData]);

  return (
    <div className={styles.performanceByTargetGroup}>
      <h3 className={styles.chartTitle}>Ad performance by target group</h3>

      <div className={styles.stats}>
        <span>Reaction: <b>{Number(numberOfReaction).toLocaleString()}</b></span>
        <span>Comments: <b>{Number(comments).toLocaleString()}</b></span>
        <span>Share: <b>{Number(shares).toLocaleString()}</b></span>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
          <CartesianGrid vertical={false} horizontal stroke="#191919" />
          <XAxis
            dataKey="ageGroup"
            tick={{ fill: '#C3C3C3', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            dataKey="percentage"
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tickFormatter={tick => `${tick}%`}
            tick={{ fill: '#C3C3C3', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip cursor={{ fill: 'rgba(255,255,255,0.1)' }} />
          <Bar dataKey="percentage" fill="#A78BFA" radius={[20, 20, 0, 0]} barSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
