"use client"
import React from 'react';
import styles from './filterPostLink.module.css';

// قائمة روابط الفلترة
const filterPostLink = ['all', 'ads', 'reels', 'posts','stories'];

const FilterPostLink = ({ state, setState }) => {
  return (
    <div className={styles.filterPostLink}>
      {filterPostLink.map((item) => (
        <button
          key={item}
          onClick={() => {
            setState(item);
            console.log('Current state:', item);
          }}
          className={state === item ? styles.clicked : ''}
          type="button"
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default FilterPostLink;
