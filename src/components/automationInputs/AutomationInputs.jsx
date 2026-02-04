import React from 'react';
import AddAutomation from '../../components/addAutomation/AddAutomation';
import styles from './automationInputs.module.css';

const AutomationInputs = () => {
  return (
    <div className={styles.automationInputs}>
      <AddAutomation />
    </div>
  );
};

export default AutomationInputs;
