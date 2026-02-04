'use client';

import CustomersOpinionCom from '@/components/customersOpinion/CustomersOpinionCom';
import MainTitlePages from '@/components/mainTitlePages/MainTitlePages';
import styles from './customersOpinion.module.css';

const CustomersOpinion = () => {
  return (
    <div className={styles.customersOpinionPage}>
      <MainTitlePages title="Camera canon / Customer rating and opinions" link="/statics" />
      <CustomersOpinionCom />
    </div>
  );
};

export default CustomersOpinion;
