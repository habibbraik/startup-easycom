'use client'; // Only needed if you're using Next.js 13's App Router

import AddRole from '@/components/addRole/AddRole';
import MainTitlePages from '@/components/mainTitlePages/MainTitlePages';
import styles from './role.module.css';

const Role = ({team}) => {
  return (
    <div className={styles.role}>
      <MainTitlePages title="add role" link="/home/teamCreation" />
      <AddRole team={team} />
    </div>
  );
};

export default Role;
