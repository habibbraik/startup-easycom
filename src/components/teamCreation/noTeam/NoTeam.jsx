'use client'; // Only required if you're using the App Router in Next.js 13+

import NoTeamPage from '@/components/noTeamPage/NoTeamPage';
import styles from './noTeam.module.css';

const NoTeam = () => {
  return (
    <div className={styles.noTeam}>
      <NoTeamPage />
    </div>
  );
};

export default NoTeam;
