"use client"
import { useRef, useState } from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import FilterCustomersOpinion from '../filterCustomersOpinion/FilterCustomersOpinion';
import styles from './customersOpinion.module.css';

interface Customer {
  img: string;
  name: string;
  date: string;
  comment: string;
  opinion: boolean;
}

interface CustomersOpinionComProps {
  filteredOpinion: string;
}

const CustomersOpinionCom: React.FC<CustomersOpinionComProps> = ({ filteredOpinion }) => {
  const carouselRef = useRef<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index: number) => {
    if (carouselRef.current) {
      carouselRef.current.goToSlide(index);
    }
  };

  // FILTERING DATA
  const customerTrueOpinion = customers.filter((customer) => customer.opinion !== false);
  const customerFalseOpinion = customers.filter((customer) => customer.opinion !== true);

  const filteredDataPos = customers.filter((item) => item.opinion === true);
  const filteredDataNeg = customers.filter((item) => item.opinion === false);

  const filteredData =
    filteredOpinion === 'positive opinions'
      ? customerTrueOpinion
      : filteredOpinion === 'negative opinions'
      ? customerFalseOpinion
      : customers;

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
      <FilterCustomersOpinion goToSlide={goToSlide} currentIndex={currentIndex} />
      <div className={styles.carouselContainer}>
        <Carousel
          ref={carouselRef}
          responsive={responsive}
          arrows={false}
          afterChange={(previousSlide: any, { currentSlide }: { currentSlide: number }) =>
            setCurrentIndex(currentSlide)
          }
        >
          <div className={styles.parentCustomersOpinion}>
            <div className={styles.childCustomersOpinion}>
              {filteredData.map((customer, index) => (
                <div
                  key={index}
                  className={styles.customersOpinion}
                  style={{ gridRowEnd: `span ${Math.ceil(customer.comment.length / 100)}` }}
                >
                  <div className={styles.customerOpinionHeader}>
                    <img src={customer.img} alt="user" />
                    <div className={styles.customerOpinionHeaderInformation}>
                      <h3>{customer.name}</h3>
                      <span>{customer.date}</span>
                    </div>
                  </div>
                  <p>{customer.comment}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.parentCustomersOpinion}>
            <div className={styles.childCustomersOpinion}>
              {filteredDataPos.map((customer, index) => (
                <div
                  key={index}
                  className={styles.customersOpinion}
                  style={{ gridRowEnd: `span ${Math.ceil(customer.comment.length / 100)}` }}
                >
                  <div className={styles.customerOpinionHeader}>
                    <img src={customer.img} alt="user" />
                    <div className={styles.customerOpinionHeaderInformation}>
                      <h3>{customer.name}</h3>
                      <span>{customer.date}</span>
                    </div>
                  </div>
                  <p>{customer.comment}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.parentCustomersOpinion}>
            <div className={styles.childCustomersOpinion}>
              {filteredDataNeg.map((customer, index) => (
                <div
                  key={index}
                  className={styles.customersOpinion}
                  style={{ gridRowEnd: `span ${Math.ceil(customer.comment.length / 100)}` }}
                >
                  <div className={styles.customerOpinionHeader}>
                    <img src={customer.img} alt="user" />
                    <div className={styles.customerOpinionHeaderInformation}>
                      <h3>{customer.name}</h3>
                      <span>{customer.date}</span>
                    </div>
                  </div>
                  <p>{customer.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </Carousel>
      </div>
    </>
  );
};

export default CustomersOpinionCom;

const customers: Customer[] = [
  {
    img: '/general/testImage.png',
    name: 'Hicham Haloune',
    date: '3/12/2025',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus.',
    opinion: false,
  },
  {
    img: '/general/testImage.png',
    name: 'Hicham Haloune',
    date: '3/12/2025',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus.',
    opinion: true,
  },
  {
    img: '/general/testImage.png',
    name: 'John Doe',
    date: '3/12/2025',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus.',
    opinion: true,
  },
  {
    img: '/general/testImage.png',
    name: 'Hicham Haloune',
    date: '3/12/2025',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus.',
    opinion: true,
  },
  {
    img: '/general/testImage.png',
    name: 'Hicham Haloune',
    date: '3/12/2025',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus.',
    opinion: true,
  },
  {
    img: '/general/testImage.png',
    name: 'John Doe',
    date: '3/12/2025',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus.',
    opinion: true,
  },
  {
    img: '/general/testImage.png',
    name: 'John Doe',
    date: '3/12/2025',
    comment:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente vero ex qui beatae vitae facilis consectetur magni autem deleniti deserunt, ut dignissimos quo possimus enim dolorem molestiae. Doloribus illo provident quae minus.',
    opinion: true,
  },
];
