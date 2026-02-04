import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import styles from './filterCustomersOpinion.module.css';

interface FilterCustomersOpinionProps {
  goToSlide: (index: number) => void;
  currentIndex: number;
}

const filterCustomersOpinion = ['all', 'positive opinions', 'negative opinions'];

const FilterCustomersOpinion: React.FC<FilterCustomersOpinionProps> = ({ goToSlide, currentIndex }) => {
  const responsive = {
    mobile: {
      breakpoint: { max: 768, min: 0 }, // Only for mobile devices
      items: 2.5,
      partialVisibilityGutter: 10, // Space for the half-visible button
    },
  };

  return (
    <>
      <div className={styles.filterCustomersOpinion}>
        {filterCustomersOpinion.map((opinion, index) => (
          <div key={index} className={styles.opinion}>
            <button
              onClick={() => goToSlide(index)}
              className={`${styles.filteredOpinion} ${index === currentIndex ? styles.active : ''}`}
            >
              {opinion}
            </button>
          </div>
        ))}
      </div>
      <div className={styles.filterCustomersOpinionPhoneSize}>
        <Carousel
          responsive={responsive}
          infinite={false}
          autoPlay={false}
          arrows={false}
          draggable
          swipeable
          itemClass="carouselFilterCustomersOpinionPhone"
        >
          {filterCustomersOpinion.map((opinion, index) => (
            <div key={index} className={styles.opinion}>
              <button
                onClick={() => goToSlide(index)}
                className={`${styles.filteredOpinion} ${index === currentIndex ? styles.active : ''}`}
              >
                {opinion}
              </button>
            </div>
          ))}
        </Carousel>
      </div>
    </>
  );
};

export default FilterCustomersOpinion;
