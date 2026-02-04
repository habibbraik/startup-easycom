import React from 'react';
import TeamInf from '@/components/teamInf/TeamInf';
import styles from './teamMembers.module.css';
import { findTeam } from '@/actions/team';

const TeamMembers = async () => {
  const team = await findTeam()
  return (
    <div className={styles.teamMembers}>
      <TeamInf team={team} />
    </div>
  );
};

export default TeamMembers;
