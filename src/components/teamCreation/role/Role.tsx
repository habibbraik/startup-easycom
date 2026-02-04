'use client'; // إذا كنت تستخدم App Router في Next.js 13+

import AddRole from '@/components/addRole/AddRole';
import MainTitlePages from '@/components/mainTitlePages/MainTitlePages';
import styles from './role.module.css';
const Role = ({
    team,
    role,
  }: {
    team: {
      roles: {
        id: string;
        name: string;
        tasks: string[];
        teamId: string;
      }[];
    } & {
      id: string;
      name: string;
      ownerId: string;
    };
    role?: {
      id: string;
      name: string;
      tasks: string[];
      teamId: string;
    };
  }) => {
    return (
        <div className={styles.role}>
            <MainTitlePages title="add role" link="/teamCreation" />
            <AddRole team={team} role={role} />
        </div>
    );
};

export default Role;
