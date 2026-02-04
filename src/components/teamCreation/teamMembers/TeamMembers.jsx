'use client'; // Ensures client-side rendering in Next.js 13 if using the app directory

import TeamInf from '../../../components/teamInf/TeamInf';
import styles from './teamMembers.module.css';

const TeamMembers = () => {
  return (
    <div className={styles.teamMembers}>
      <TeamInf />
    </div>
  );
};

export default TeamMembers;
