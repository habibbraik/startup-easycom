import React from 'react';
import styles from './applicationUsageGuide.module.css';

const educationalVideos = [
  {
    id: 1,
    src: '/educational/educational1.png',
    title: 'how to add your own team members and how to configure them',
    views: 123,
  },
  {
    id: 2,
    src: '/educational/educational2.png',
    title: 'how to add your own team members',
    views: 123,
  },
  {
    id: 3,
    src: '/educational/educational3.png',
    title: 'how to add your own team members',
    views: 123,
  },
  {
    id: 4,
    src: '/educational/educational3.png',
    title: 'how to add your own team members',
    views: 123,
  },
  {
    id: 5,
    src: '/educational/educational1.png',
    title: 'how to add your own team members',
    views: 123,
  },
  {
    id: 6,
    src: '/educational/educational2.png',
    title: 'how to add your own team members',
    views: 123,
  },
];

const ApplicationUsageGuide = () => {
  return (
    <div className={styles.applicationUsageGuide}>
      <h1>educational videos</h1>
      <div className={styles.contentVideosUsageGuide}>
        {educationalVideos.map((item) => (
          <div key={item.id} className={styles.singleVideoUsageGuide}>
            <img src={item.src} alt={item.title} />
            <div className={styles.additionalInformationAboutUsageVideo}>
              <h3>{item.title}</h3>
              <span>{item.views}k views</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApplicationUsageGuide;
