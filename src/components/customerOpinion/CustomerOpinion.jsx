
// app/components/CustomerOpinion.js
// 'use client'; // Needed for Math.random if aiming for client-side shuffling consistency

// import React from 'react';
// import Image from 'next/image'; // Import Next.js Image component for optimization


// Note: The CSS for this component is now in app/globals.css
// const customerData = [
//   {
//       img: '/general/testImage.png', // Path relative to the public folder
//       name: 'Hicham Halouane',
//       date: '3/12/2025', // Note: Consider using Date objects for better handling
//       comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
//   },
//   {
//       img: '/general/testImage.png',
//       name: 'John Doe',
//       date: '3/12/2025',
//       comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
//   },
//   {
//       img: '/general/testImage.png',
//       name: 'Jofasdfasdf',
//       date: '3/12/2025',
//       comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
//   },
//   {
//       img: '/general/testImage.png',
//       name: 'gerrehe',
//       date: '3/12/2025',
//       comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
//   },
//   {
//       img: '/general/testImage.png',
//       name: 'tywrtre4',
//       date: '3/12/2025',
//       comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
//   },
// ];
// const CustomerOpinion = () => {

//     // Function to get random customers (consider using useEffect for client-side only execution if needed)
//     const getRandomCustomers = (arr, num) => {
//         if (!arr || arr.length === 0) return []; // Handle empty array
//         if (arr.length <= num) return arr;
//         // Basic shuffle (consider Fisher-Yates for better randomness if critical)
//         const shuffled = [...arr].sort(() => 0.5 - Math.random());
//         return shuffled.slice(0, num);
//     };

//     // Get random customers - this will run on every render
//     const randomTwoCustomers = getRandomCustomers(customerData, 2);
//     const randomThreeCustomers = getRandomCustomers(customerData, 3);

//     // --- Alternative using useState and useEffect for client-side shuffling ---
//     // import { useState, useEffect } from 'react';
//     // const [randomTwoCustomers, setRandomTwoCustomers] = useState([]);
//     // const [randomThreeCustomers, setRandomThreeCustomers] = useState([]);

//     // useEffect(() => {
//     //   // Shuffle only once after the component mounts on the client
//     //   setRandomTwoCustomers(getRandomCustomers(customerData, 2));
//     //   setRandomThreeCustomers(getRandomCustomers(customerData, 3));
//     // }, []); // Empty dependency array ensures it runs only once on mount
//     // --- End Alternative ---


//     return (
//         <>
//             {/* This div will be shown based on CSS media queries */}
//             <div className='customersNormalScreen'>
//                 {randomTwoCustomers.map((customer, index) => (
//                     <div key={index} className='customerOpinion'>
//                         <div className='headerCustomerContent'>
//                             {/* Use Next.js Image component */}
//                             <Image
//                                 src={customer.img}
//                                 alt="user avatar"
//                                 width={36} // Provide width
//                                 height={36} // Provide height
//                                 style={{ borderRadius: '50%', backgroundColor: '#C3C3C3' }} // Keep inline styles if needed
//                             />
//                             <div className='userPersonnelInformationCustomer'>
//                                 <h3>{customer.name}</h3>
//                                 <span>{customer.date}</span>
//                             </div>
//                         </div>
//                         <p>{customer.comment}</p>
//                     </div>
//                 ))}
//             </div>
//             {/* This div will be shown based on CSS media queries */}
//             <div className='customersBigScreen'>
//                 {randomThreeCustomers.map((customer, index) => (
//                     <div key={index} className='customerOpinion'>
//                         <div className='headerCustomerContent'>
//                              {/* Use Next.js Image component */}
//                              <Image
//                                 src={customer.img}
//                                 alt="user avatar"
//                                 width={36} // Provide width
//                                 height={36} // Provide height
//                                 style={{ borderRadius: '50%', backgroundColor: '#C3C3C3' }} // Keep inline styles if needed
//                             />
//                             <div className='userPersonnelInformationCustomer'>
//                                 <h3>{customer.name}</h3>
//                                 <span>{customer.date}</span>
//                             </div>
//                         </div>
//                         <p>{customer.comment}</p>
//                     </div>
//                 ))}
//             </div>
//         </>
//     )
// }

// export default CustomerOpinion;// app/components/CustomerOpinion.js
// 'use client'; // Needed for Math.random if aiming for client-side shuffling consistency





import React from 'react';
import styles from './customerOpinion.module.css';

const CustomerOpinion = () => {
  const getRandomCustomers = (arr, num) => {
    if (arr.length <= num) return arr; // If array has fewer than `num` elements, return all
    const shuffled = arr.sort(() => 0.5 - Math.random()); // Shuffle array
    return shuffled.slice(0, num); // Get first `num` elements
  };

  const randomTwoCustomers = getRandomCustomers(customer, 2);
  const randomThreeCustomers = getRandomCustomers(customer, 3);

  return (
    <>
      <div className={styles.customersNormalScreen}>
        {randomTwoCustomers.map((customer, index) => (
          <div key={index} className={styles.customerOpinion}>
            <div className={styles.headerCustomerContent}>
              <img src={customer.img} alt="user" />
              <div className={styles.userPersonnelInformationCustomer}>
                <h3>{customer.name}</h3>
                <span>{customer.date}</span>
              </div>
            </div>
            <p>{customer.comment}</p>
          </div>
        ))}
      </div>
      <div className={styles.customersBigScreen}>
        {randomThreeCustomers.map((customer, index) => (
          <div key={index} className={styles.customerOpinion}>
            <div className={styles.headerCustomerContent}>
              <img src={customer.img} alt="user" />
              <div className={styles.userPersonnelInformationCustomer}>
                <h3>{customer.name}</h3>
                <span>{customer.date}</span>
              </div>
            </div>
            <p>{customer.comment}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default CustomerOpinion;

const customer = [
  {
    img: '/general/testImage.png',
    name: 'Hicham Halouane',
    date: '3/12/2025',
    comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!',
  },
  {
    img: '/general/testImage.png',
    name: 'John Doe',
    date: '3/12/2025',
    comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!',
  },
  {
    img: '/general/testImage.png',
    name: 'Jofasdfasdf',
    date: '3/12/2025',
    comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!',
  },
  {
    img: '/general/testImage.png',
    name: 'gerrehe',
    date: '3/12/2025',
    comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!',
  },
  {
    img: '/general/testImage.png',
    name: 'tywrtre4',
    date: '3/12/2025',
    comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!',
  },
];