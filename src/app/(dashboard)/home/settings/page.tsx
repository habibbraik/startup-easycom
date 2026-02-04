import React from 'react';
import SettingsCom from '@/components/settingsCom/SettingsCom';
import styles from './settings.module.css';
import { currentUser } from '@/lib/auth';
import { createNotification, getNotificationPreferences } from '@/actions/notification';

const Settings = async() => {
  const user = await currentUser()
  //  await createNotification(user?.id!)
  const prefs = await getNotificationPreferences(user?.id!);
  return (
    <div className={styles.settings}>
      <SettingsCom user={user} prefs={prefs} />
    </div>
  );
};

export default Settings;
