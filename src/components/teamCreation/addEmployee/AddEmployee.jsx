'use client'; // Only required if you're using the App Router in Next.js 13+

import MainTitlePages from '@/components/mainTitlePages/MainTitlePages';
import NewEmployee from '@/components/newEmployee/NewEmployee';
import styles from './addEmployee.module.css';

const AddEmployee = ({team}) => {
  return (
    <div className={styles.addEmployee}>
      <MainTitlePages title="create new employee" link='/home/teamMembers' />
      <NewEmployee team={team} />
    </div>
  );
};

export default AddEmployee;
