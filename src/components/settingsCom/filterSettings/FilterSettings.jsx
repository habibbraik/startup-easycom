import React from 'react';
import styles from './filterSettings.module.css';

const filterSettingsOptions = [
  'Account && Security',
  'Notifications',
  'Subscription && Management',
  'Application usage guide',
  'Help'
];

const FilterSettings = ({ goToSlide, currentIndex }) => {
  return (
    <div className={styles.filterSettings}>
      {filterSettingsOptions.map((item, index) => (
        <span
          key={index}
          onClick={() => goToSlide(index)}
          className={`${styles.filterSettingsItem} ${index === currentIndex ? styles.active : ''}`}
        >
          {item}
        </span>
      ))}
    </div>
  );
};

export default FilterSettings;
