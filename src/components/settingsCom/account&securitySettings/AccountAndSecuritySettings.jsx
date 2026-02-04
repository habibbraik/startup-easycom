import React from 'react';
import Input from '../../inputFields/Input';
import styles from './accountAndSecuritySettings.module.css';
import NotificationPersonnel from './notificationPersonnel/NotificationPersonnel';
import Image from 'next/image';
const AccountAndSecuritySettings = ({user,prefs}) => {
  return (
    <div className={styles.mainContentAccountAndSecuritySettings}>
      <div className={styles.accountAndSecuritySettings}>
        <div className={styles.userInfSettingsHeader}>
          <span id={styles.userSpanInfSettingsHeader} className={styles.userSpanInfSettingsHeader}>
            <Image src={userAccount[0].img} alt="" width={66} height={66} style={{ objectFit: 'cover', borderRadius: '100%' }} />
          </span>
          <div className={styles.userNameField}>
            <h1>{`${user.firstname} ${user.lastname}`}</h1>
            <span>{userAccount[0].fieldOfWork}</span>
          </div>
        </div>
        <form action="" className={styles.formAccountAndSecuritySettings}>
          <div className={styles.contentFormAccountSecuritySettings}>
            <Input
              className={styles.contentFieldInputSettingsAccountAndSecurity}
              label={'first name'}
              type={'text'}
              value={user.firstname}
            />
            <Input
              className={styles.contentFieldInputSettingsAccountAndSecurity}
              label={'last name'}
              type={'text'}
              value={user.lastname}
            />
            <Input
              className={styles.contentFieldInputSettingsAccountAndSecurity}
              label={'email'}
              type={'email'}
              value={user.email}
            />
            <Input
              className={styles.contentFieldInputSettingsAccountAndSecurity}
              label={'password'}
              type={'password'}
              value={userAccount[0].password}
            />
            <Input
              className={styles.contentFieldInputSettingsAccountAndSecurity}
              label={'field of work'}
              type={'text'}
              value={userAccount[0].fieldOfWork}
            />
            <Input
              className={styles.contentFieldInputSettingsAccountAndSecurity}
              label={'phone'}
              type={'text'}
              value={user.phone}
            />
            <Input
              className={styles.contentFieldInputSettingsAccountAndSecurity}
              label={'country'}
              type={'text'}
              value={user.country}
            />
            <Input
              className={styles.contentFieldInputSettingsAccountAndSecurity}
              label={'city'}
              type={'text'}
              value={user.city}
            />
          </div>
        </form>
      </div>
      <NotificationPersonnel prefs={prefs} />
    </div>
  );
};

export default AccountAndSecuritySettings;