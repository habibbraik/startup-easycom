'use client'; // Required for client-side rendering in Next.js 13 app directory

import CTeam from '@/components/createTeam/CTeam';
import MainTitlePages from '@/components/mainTitlePages/MainTitlePages';
import styles from './teamCreation.module.css';

const TeamCreation = ({team}) => {

  return (  
    <div className={styles.teamCreation}>
      <MainTitlePages title="Create your team" link="/home/teamMembers" />
      <CTeam team={team} />
    </div>
  );
};

export default TeamCreation;
