'use client';  // Add this directive if you are using Next.js 13 app directory and need a client component

import styles from './detailedProductRelatedComplaints.module.css';

const DetailedProductRelatedComplaints = () => {
  return (
    <div className={styles.detailedProductRelatedComplaints}>
      {detailedProduct.map((item, index) => (
        <div key={index} className={styles.singleDetailsRelatedProduct}>
          <div className={styles.headerSingleDetailsRelatedProduct}>
            <div
              className={styles.circleEachItemDetail}
              style={{ backgroundColor: item.color }}
            ></div>
            <h1>
              {item.title} ({item.percentage}%)
            </h1>
          </div>
          <h5>Rating based on {item.people} people</h5>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  );
};

export default DetailedProductRelatedComplaints;

const detailedProduct = [
  {
    title: 'price',
    percentage: 34,
    people: 216,
    content:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus accusantium natus ipsum debitis nihil illo non sint asperiores, reiciendis, beatae perspiciatis explicabo. Saepe, ab aliquam. Tempore blanditiis labore quia obcaecati provident placeat? Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus accusantium natus ipsum debitis nihil illo non sint asperiores, reiciendis, beatae perspiciatis explicabo. Saepe, ab aliquam. Tempore blanditiis labore quia obcaecati provident placeat?',
    color: '#ABA6F8',
  },
  {
    title: 'delivery',
    percentage: 34,
    people: 216,
    content:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus accusantium natus ipsum debitis nihil illo non sint asperiores, reiciendis, beatae perspiciatis ',
    color: '#908DF9',
  },
  {
    title: 'quality',
    percentage: 34,
    people: 216,
    content:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus accusantium natus ipsum debitis nihil illo non sint asperiores, reiciendis, beatae perspiciatis ',
    color: '#534AE1',
  },
  {
    title: 'customer behavior',
    percentage: 34,
    people: 216,
    content:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus accusantium natus ipsum debitis nihil illo non sint asperiores, reiciendis, beatae perspiciatis ',
    color: '#864AE1',
  },
];
