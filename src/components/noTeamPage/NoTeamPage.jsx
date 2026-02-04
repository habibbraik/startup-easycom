'use client'; // Only required if you're using Next.js 13's App Router

import Link from 'next/link';
import styles from './noTeamPage.module.css';
import { createTeam } from '@/actions/team';
import { redirect } from 'next/navigation';

const NoTeamPage =  ({team}) => {
  console.log(team,'team')
  if(team){
    redirect('/home/teamMembers')
  }
  return (
    <div className={styles.noTeamPage}>
      <div className={styles.noTeamPageContent}>
        <div className={styles.noTeamContentHeader}>
          <img src="/general/noTeam.png" alt="No Team" />
          <h1>team</h1>
        </div>
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
        </p>
        <a>
        <form action={createTeam}>
          <button type="submit">create you team</button>
        </form>
        </a>
      </div>
    </div>
  );
};

export default NoTeamPage;
