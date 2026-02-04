import React from 'react';
import Link from 'next/link';
import styles from './headerTeamInf.module.css';

const HeaderTeamInf = () => {
  return (
    <div className={styles.headerTeamInf}>
      <input type="text" placeholder="Search" id={styles.searchForTeamMember} className={styles.searchForTeamMember} />
      <div className={styles.actionsAddingTeamTasks}>
        <Link href={'/home/teamCreation'}>
          <button id={styles.addRole} className={styles.addRole}>
            add role
          </button>
        </Link>
        <Link href={'/home/teamMembers/addEmployee'}>
          <button id={styles.addEmployee} className={styles.addEmployee}>
            add employee
          </button>
        </Link>
      </div>
    </div>
  );
};

export default HeaderTeamInf;