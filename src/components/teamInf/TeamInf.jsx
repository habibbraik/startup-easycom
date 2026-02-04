import React from 'react';
import HeaderTeamInf from './headerTeamInf/HeaderTeamInf';
import styles from './teamInf.module.css';
import Image from 'next/image';

const TeamInf = ({team}) => {
  const teamInf = [
    {
      img: '/general/testImage.png',
      userName: 'john doe',
      role: 'admin',
      email: 'johnDoe@gmail.com',
      password: '*********',
    },
    {
      img: '/general/testImage.png',
      userName: 'john doe',
      role: 'admin',
      email: 'johnDoe@gmail.com',
      password: '*********',
    },
    {
      img: '/general/testImage.png',
      userName: 'john doe',
      role: 'admin',
      email: 'johnDoe@gmail.com',
      password: '*********',
    },
  ];

  return (
    <div className={styles.teamInf}>
      <h1>{team?.name}</h1>
      <HeaderTeamInf />
      <div className={styles.contentTeamInf}>
        <div className={styles.TitlesContentTeamInf}>
          <span id={styles.TitlesContentFullName} className={styles.TitlesContentFullName}>
            full name
          </span>
          <span>role</span>
          <span>email</span>
          <span>password</span>
          <span>action</span>
        </div>
        <div className={styles.contentContentTeamInf}>
          {teamInf.map((user, index) => (
            <div className={styles.parentContentMemberTeamInf} key={index}>
              <div className={styles.contentMemberTeamInf}>
                <div className={styles.contentMemberUsernameImg}>
                  <Image
                    src={user.img}
                    alt={user.userName}
                    width={27}
                    height={27}
                    className={styles.contentMemberUsernameImg_img}
                  />
                  <span>{user.userName}</span>
                </div>
                <span>{user.role}</span>
                <span>{user.email}</span>
                <span>{user.password}</span>
                <div className={styles.membersTeamActions}>
                  <span>
                    <img src="/general/editMember.png" alt="Edit"  />
                  </span>
                  <span>
                    <img src="/general/deleteNotification.png" alt="Delete"  />
                  </span>
                  <span>
                    <img src="/general/showMember.png" alt="Show"  />
                  </span>
                </div>
              </div>
              <hr id={styles.membersTeamInfLine} className={styles.membersTeamInfLine} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamInf;