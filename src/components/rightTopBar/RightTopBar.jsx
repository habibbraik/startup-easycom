import React from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import styles from './rightTopBar.module.css';

import { onCurrentUser } from '@/actions/user';

const RightTopBar = async() => {
  const user = await onCurrentUser()
  return (
    <div className={styles.rightTopBar}>
      <div className={styles.topBarIcon}>
        <img src="/general/notification.png" alt="notification" />
      </div>
      <div className={styles.topBarIcon}>
        <img src="/general/report.png" alt="report" />
      </div>
      <div className={styles.topBarIcon}>
        <img src="/general/night.png" alt="night" />
      </div>
      <div className={styles.userInformation}>
        <div className={styles.userPersonnelInformation}>
          <img src="/general/testImage.png" alt="user" />
          <div className={styles.detailsUser}>
            <h3>{`${user?.firstname} ${user?.lastname}`}</h3>
            <span>{user?.email}</span>
          </div>
        </div>
        <IoIosArrowDown />
      </div>
    </div>
  );
};

export default RightTopBar;
