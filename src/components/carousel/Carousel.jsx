"use client";
import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import CustomersOpinion from "@/components/Statics copy/customersOpinion/CustomersOpinion";
import styles from "./carousel.module.css";

// مثال على بيانات، إذا كنت بحاجة لاستخدامها لاحقًا
const data = {
  Nature: [
    "https://via.placeholder.com/600x300/008000",
    "https://via.placeholder.com/600x300/00FF00",
  ],
  City: [
    "https://via.placeholder.com/600x300/0000FF",
    "https://via.placeholder.com/600x300/000080",
  ],
  Animals: [
    "https://via.placeholder.com/600x300/800000",
    "https://via.placeholder.com/600x300/FF0000",
  ],
};

const CarouselFilter = () => {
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
    <div className={styles.carouselContainer}>
      <Carousel
        responsive={responsive}
        containerClass={styles.carousel}
        itemClass={styles.carouselItem}
      >
        <CustomersOpinion />
        <CustomersOpinion />
        <div className={styles.carouselItem2}>Item 2</div>
        <div className={styles.carouselItem}>Item 3</div>
        <div className={styles.carouselItem}>Item 4</div>
      </Carousel>
    </div>
  );
};

export default CarouselFilter;
