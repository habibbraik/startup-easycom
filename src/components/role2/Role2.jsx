'use client'; // Only needed if you're using Next.js 13's App Router


import MainTitlePages from '@/components/mainTitlePages/MainTitlePages';
import styles from './role2.module.css';
import EditRole from '../editRole/EditRole';

const Role2 = ({team,role}) => {
  return (
    <div className={styles.role}>
      <MainTitlePages title="edit role" link="/home/teamCreation" />
      <EditRole team={team} role={role}/>
    </div>
  );
};

export default Role2;
