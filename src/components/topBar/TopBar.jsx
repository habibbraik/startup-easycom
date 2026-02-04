import React from 'react';
import RightTopBar from '../rightTopBar/RightTopBar';
import styles from './TopBar.module.css';

const TopBar = () => {
  return (
    <div className={styles.topBar}>
      <div className={styles.content}>
        <input type="text" placeholder="Search" />
        <div>
          <RightTopBar />
        </div>
      </div>
    </div>
  );
};

export default TopBar;
