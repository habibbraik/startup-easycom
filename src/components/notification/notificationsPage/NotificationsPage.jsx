"use client";
import React, { useRef, useState } from 'react';
import Carousel from 'react-multi-carousel';
import FilterNotifications from '../filterNotifications/FilterNotifications';
import Header from '../header/Header';
import Notification from '../Notification';
import styles from './notificationsPage.module.css';

const notificationsArray = [
  {
    id: 1,
    message: 'Ahmed just order one t-shirt',
    verified: true,
    createdAt: '16/02/2025',
    favor: true,
  },
  {
    id: 2,
    message: 'Riadh just added an opinion about you table',
    verified: true,
    createdAt: '16/02/2025',
    favor: true,
  },
  {
    id: 3,
    message: 'new Customer just ordered a t-shirt ',
    verified: false,
    createdAt: '16/02/2025',
    favor: false,
  },
  {
    id: 4,
    message: 'verify now you customer progress!!',
    verified: false,
    createdAt: '16/02/2025',
    favor: false,
  },
];

const NotificationsPage = () => {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index) => {
    if (carouselRef.current) {
      carouselRef.current.goToSlide(index);
    }
  };

  const oldNotification = notificationsArray.filter((item) => {
    return item.verified === false;
  });

  const newNotifications = notificationsArray.filter((item) => {
    return item.verified === true;
  });

  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <>
      <Header />
      <div className={styles.notificationsPage}>
        <FilterNotifications goToSlide={goToSlide} currentIndex={currentIndex} />
        <div className={styles.carouselContainer}>
          <Carousel
            ref={carouselRef}
            responsive={responsive}
            arrows={false}
            afterChange={(previousSlide, { currentSlide }) => setCurrentIndex(currentSlide)} // Update on slide change
          >
            <>
              <div className={styles.notificationLine}>
                <span>New notifications</span>
              </div>
              <div className={styles.displayNotification}>
                {newNotifications.map((msg) => (
                  <Notification key={msg.id} msg={msg} />
                ))}
              </div>
              <div className={styles.notificationLine}>
                <span>Old notifications</span>
              </div>
              <div className={styles.displayNotification}>
                {oldNotification.map((msg) => (
                  <Notification key={msg.id} msg={msg} />
                ))}
              </div>
            </>
            <>
              <p>hello world</p>
            </>
            <>
              <p>hello again developers</p>
            </>
          </Carousel>
        </div>
      </div>
    </>
  );
};

export default NotificationsPage;