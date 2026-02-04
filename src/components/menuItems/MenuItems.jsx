// "use client"
// import { useState } from 'react';
// import { IoIosArrowDown } from "react-icons/io";
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import styles from './menuItems.module.css';

// const MenuItems = ({permissions,role}) => {
//     console.log(role,"role")
//     const router = useRouter();
//     const [openProducts, setOpenProducts] = useState(false);
//     const [openEasyComAi, setOpenEasyComAi] = useState(false);
//     const [openStatics, setOpenStatics] = useState(false);

//     const handleOpenProducts = () => {
//         setOpenEasyComAi(() => false);
//         setOpenStatics(() => false);
//         setOpenProducts((prev) => !prev);
//     };

//     const handleOpenEasyComAi = () => {
//         setOpenProducts(() => false);
//         setOpenStatics(() => false);
//         setOpenEasyComAi((prev) => !prev);
//     };

//     const handleOpenStatics = () => {
//         setOpenProducts(() => false);
//         setOpenEasyComAi(() => false);
//         setOpenStatics((prev) => !prev);
//     };

//     const isActive = (path) => router.pathname === path ? styles.activePath : "";
//     const isActiveParent = (path) => router.pathname === path ? styles.activePathChild : "";

//     return (
//         <div className={styles.menuItems}>
//             <div className={styles.content}>
//                 <div className={`${styles.menuItem} ${styles.nDropD}`}>

//                     {role === "ADMIN" ? (  <Link href={'/home'}>
//                         <div className={`${styles.item} ${isActiveParent('/')}`}>
//                             <img src='/general/dashboard.png' alt='' />
//                             <h3>Dashboard</h3>
//                         </div>
//                     </Link>) :(permissions.includes("Dashboard") && (
//                  <Link href={'/home'}>
//                         <div className={`${styles.item} ${isActiveParent('/')}`}>
//                             <img src='/general/dashboard.png' alt='' />
//                             <h3>Dashboard</h3>
//                         </div>
//                     </Link>
//                     ))}

//                 </div>
//                 <div>
//                     <div
//                         className={openEasyComAi ? `${styles.menuItem} ${styles.clicked} ${isActiveParent('/productsAi')}` : `${styles.menuItem} ${isActiveParent('/productsAi')}`}
//                         onClick={handleOpenEasyComAi}
//                     >
//                         <div className={styles.item}>
//                             <img src='/general/settings (3).png' alt='' />
//                             <h3>EasyCom AI</h3>
//                         </div>
//                         <IoIosArrowDown />
//                     </div>
//                     {/* Dropdown with animation */}
//                     <div className={`${styles.dropDownProducts} ${openEasyComAi ? styles.open : ""}`}>
//                         <Link href="#">Store AI</Link>
//                         <Link href="/home/productsAi" className={isActive('/productsAi')}>Products AI</Link>
//                     </div>
//                 </div>
//                 <div className={`${styles.menuItem} ${styles.nDropD}`}>
//                     <Link href={'/home/orders'}>
//                         <div className={`${styles.item} ${isActiveParent('productsAi')}`}>
//                             <img src='/general/command.png' alt='' />
//                             <h3>Commands</h3>
//                         </div>
//                     </Link>
//                 </div>
//                 <div>
//                     <div
//                         className={openStatics ? `${styles.menuItem} ${styles.clicked} ${isActiveParent('/productStatics') || isActiveParent('/addStoreAi')}` : `${styles.menuItem} ${isActiveParent('/productStatics')}`}
//                         onClick={handleOpenStatics}
//                     >
//                         <div className={styles.item}>
//                             <img src='/general/statics.png' alt='' />
//                             <h3>Statics</h3>
//                         </div>
//                         <IoIosArrowDown />
//                     </div>
//                     {/* Dropdown with animation */}
//                     <div className={`${styles.dropDownProducts} ${openStatics ? styles.open : ""}`}>
//                         <Link href="/home/addStoreAi" className={isActive('/addStoreAi')}>Store AI</Link>
//                         <Link href="/home/productStatics" className={isActive('/productStatics')}>Products</Link>
//                     </div>
//                 </div>
//                 <div>
//                     <div
//                         className={openProducts ? `${styles.menuItem} ${styles.clicked} ${isActiveParent('/productsStatics')}` : `${styles.menuItem} ${isActiveParent('/productsStatics')}`}
//                         onClick={handleOpenProducts}
//                     >
//                         <div className={styles.item}>
//                             <img src='/general/products.png' alt='' />
//                             <h3>Products</h3>
//                         </div>
//                         <IoIosArrowDown />
//                     </div>
//                     {/* Dropdown with animation */}
//                     <div className={`${styles.dropDownProducts} ${openProducts ? styles.open : ""}`}>
//                         <Link href="/home/productsStatics" className={isActive('/productsStatics')}>Products Statics</Link>
//                         <Link href="#">Products AI</Link>
//                     </div>
//                 </div>
//                 <div className={`${styles.menuItem} ${styles.nDropD}`}>
//                     <Link href={'/home/addStoreAi'}>
//                     <div className={styles.item}>
//                         <img src='/general/store.png' alt='' />
//                         <h3>Store</h3>
//                     </div>
//                     </Link>
//                 </div>
//                 <div className={`${styles.menuItem} ${styles.nDropD}`}>
//                     <Link href={'/home/teamCreation/noTeam'}>
//                         <div className={`${styles.item} ${isActiveParent('/teamMembers')}`}>
//                             <img src='/general/team.png' alt='' />
//                             <h3>Team</h3>
//                         </div>
//                     </Link>
//                 </div>
//                 <div className={`${styles.menuItem} ${styles.nDropD}`}>
//                     <Link href={'/home/settings'}>
//                         <div className={`${styles.item} ${isActiveParent('/settings')}`}>
//                             <img src='/general/settings (3).png' alt='' />
//                             <h3>Settings</h3>
//                         </div>
//                     </Link>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default MenuItems;



// // import { IoIosArrowDown } from 'react-icons/io';
// // import Link from 'next/link';
// // import { usePathname } from 'next/navigation';
// // // import { useRouter } from 'next/router';
// // import Image from 'next/image';
// // import styles from './menuItems.module.css';

// // const MenuItems = () => {
// // //   const { pathname } = useRouter();
// //   const pathname = usePathname();
// //   const [openProducts,    setOpenProducts]    = useState(false);
// //   const [openEasyComAi,   setOpenEasyComAi]   = useState(false);
// //   const [openStatics,     setOpenStatics]     = useState(false);
// //   const [openClients,     setOpenClients]     = useState(false);
// //   const [userSign,        setUserSign]        = useState(true);

// //   const resetAll = () => {
// //     setOpenProducts(false);
// //     setOpenEasyComAi(false);
// //     setOpenStatics(false);
// //     setOpenClients(false);
// //   };

// //   const handleToggle = useCallback((setter) => {
// //     resetAll();
// //     setter(prev => !prev);
// //   }, []);

// //   const isActive       = (path) => pathname.includes(path)            ? styles.activePath       : '';
// //   const isActiveChild  = (path) => pathname.includes(path)            ? styles.activePathChild  : '';
// //   const isHome         = ()   => pathname === '/'                     ? styles.activePathChild  : '';

// //   return (
// //     <div className={styles.menuItems}>
// //       <div className={styles.content}>

// //         {/* Dashboard */}
// //         <Link href="/">
// //           <a className={styles.menuItem}>
// //             <div className={`${styles.item} ${isHome()}`}>
// //               <Image src="/general/dashboard.png" width={20} height={20} alt="Dashboard" />
// //               <h3>Dashboard</h3>
// //             </div>
// //           </a>
// //         </Link>

// //         {/* EasyCom AI */}
// //         <div
// //           className={`${styles.menuItem} ${openEasyComAi ? styles.clicked : ''} ${isActiveChild('/addStoreAi') || isActiveChild('/productsAi')}`}
// //           onClick={() => handleToggle(setOpenEasyComAi)}
// //         >
// //           <div className={styles.item}>
// //             <Image src="/general/settings (3).png" width={20} height={20} alt="EasyCom AI" />
// //             <h3>EasyCom AI</h3>
// //           </div>
// //           <IoIosArrowDown />
// //         </div>
// //         <div className={`${styles.dropDown} ${openEasyComAi ? styles.open : ''}`}>
// //           <Link href="/addStoreAi"><a className={isActive('/addStoreAi')}>Store AI</a></Link>
// //           <Link href="/productsAi"><a className={isActive('/productsAi')}>Products AI</a></Link>
// //         </div>

// //         {/* Commands */}
// //         <Link href="/orders">
// //           <a className={styles.menuItem}>
// //             <div className={`${styles.item} ${isActiveChild('/orders')}`}>
// //               <Image src="/general/command.png" width={20} height={20} alt="Commands" />
// //               <h3>Commands</h3>
// //             </div>
// //           </a>
// //         </Link>

// //         {/* Statics */}
// //         <div
// //           className={`${styles.menuItem} ${openStatics ? styles.clicked : ''} ${isActiveChild('/storeStatics') || isActiveChild('/advertising')}`}
// //           onClick={() => handleToggle(setOpenStatics)}
// //         >
// //           <div className={styles.item}>
// //             <Image src="/general/statics.png" width={20} height={20} alt="Statics" />
// //             <h3>Statics</h3>
// //           </div>
// //           <IoIosArrowDown />
// //         </div>
// //         <div className={`${styles.dropDown} ${openStatics ? styles.open : ''}`}>
// //           <Link href="/storeStatics"><a className={isActive('/storeStatics')}>Store</a></Link>
// //           <Link href="/advertising"><a className={isActive('/advertising')}>Advertisement</a></Link>
// //         </div>

// //         {/* Products */}
// //         <div
// //           className={`${styles.menuItem} ${openProducts ? styles.clicked : ''} ${isActiveChild('/productsStatics')}`}
// //           onClick={() => handleToggle(setOpenProducts)}
// //         >
// //           <div className={styles.item}>
// //             <Image src="/general/products.png" width={20} height={20} alt="Products" />
// //             <h3>Products</h3>
// //           </div>
// //           <IoIosArrowDown />
// //         </div>
// //         <div className={`${styles.dropDown} ${openProducts ? styles.open : ''}`}>
// //           <Link href="/productsStatics"><a className={isActive('/productsStatics')}>Products Statics</a></Link>
// //           <Link href="/conversionStatics"><a className={isActive('/conversionStatics')}>Conversion Statics</a></Link>
// //         </div>

// //         {/* Clients */}
// //         <div
// //           className={`${styles.menuItem} ${openClients ? styles.clicked : ''} ${isActiveChild('/potentialCustomers') || isActiveChild('/criticalCustomers') || isActiveChild('/loyalCustomers')}`}
// //           onClick={() => handleToggle(setOpenClients)}
// //         >
// //           <div className={styles.item}>
// //             <Image src="/general/statics.png" width={20} height={20} alt="Clients" />
// //             <h3>Clients</h3>
// //           </div>
// //           <IoIosArrowDown />
// //         </div>
// //         <div className={`${styles.dropDown} ${openClients ? styles.open : ''}`}>
// //           <Link href="/potentialCustomers"><a className={isActive('/potentialCustomers')}>Potential Customers</a></Link>
// //           <Link href="/criticalCustomers"><a className={isActive('/criticalCustomers')}>Critics Customers</a></Link>
// //           <Link href="/loyalCustomers"><a className={isActive('/loyalCustomers')}>Loyal Customers</a></Link>
// //         </div>

// //         {/* Store (no dropdown) */}
// //         <div className={styles.menuItem}>
// //           <div className={styles.item}>
// //             <Image src="/general/store.png" width={20} height={20} alt="Store" />
// //             <h3>Store</h3>
// //           </div>
// //         </div>

// //         {/* Team */}
// //         <Link href="/teams">
// //           <a className={styles.menuItem}>
// //             <div className={`${styles.item} ${isActiveChild('/teams')}`}>
// //               <Image src="/general/team.png" width={20} height={20} alt="Team" />
// //               <h3>Team</h3>
// //             </div>
// //           </a>
// //         </Link>

// //         {/* Notifications & Support on small */}
// //         <Link href="/notifications">
// //           <a className={styles.smallScreen}>
// //             <div className={styles.menuItem}>
// //               <div className={styles.item}>
// //                 <Image src="/general/team.png" width={20} height={20} alt="Notifications" />
// //                 <h3>Notification</h3>
// //               </div>
// //             </div>
// //           </a>
// //         </Link>
// //         <Link href="/support">
// //           <a className={styles.smallScreen}>
// //             <div className={styles.menuItem}>
// //               <div className={styles.item}>
// //                 <Image src="/general/team.png" width={20} height={20} alt="Support" />
// //                 <h3>Support</h3>
// //               </div>
// //             </div>
// //           </a>
// //         </Link>

// //         {/* Settings / Login-Logout */}
// //         <Link href="/settings">
// //           <a className={styles.menuItem}>
// //             <div className={`${styles.item} ${isActiveChild('/settings')}`}>
// //               <Image src="/general/settings (3).png" width={20} height={20} alt="Settings" />
// //               <h3>Settings</h3>
// //             </div>
// //           </a>
// //         </Link>
// //         <div className={`${styles.smallScreen} ${styles.menuItem}`}>
// //           <div className={styles.item}>
// //             <Image src="/general/settings (3).png" width={20} height={20} alt="Auth" />
// //             <h3>{userSign ? 'Logout' : 'Login'}</h3>
// //           </div>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }
// // export default MenuItems;


// "use client"
// import { useState } from 'react';
// import { useRouter } from 'next/router';
// import Link from 'next/link';
// import { IoIosArrowDown } from 'react-icons/io';
// import './menuItems.css';

// const MenuItems = () => {
//   const { pathname } = useRouter();
//   const [openProducts, setOpenProducts] = useState(false);
//   const [openEasyComAi, setOpenEasyComAi] = useState(false);
//   const [openStatics, setOpenStatics] = useState(false);
//   const [openClients, setOpenClients] = useState(false);
//   const [userSign, setUserSign] = useState(true);

//   const handleOpenProducts = () => {
//     setOpenEasyComAi(false);
//     setOpenStatics(false);
//     setOpenClients(false);
//     setOpenProducts(prev => !prev);
//   };

//   const handleOpenEasyComAi = () => {
//     setOpenProducts(false);
//     setOpenStatics(false);
//     setOpenClients(false);
//     setOpenEasyComAi(prev => !prev);
//   };

//   const handleOpenStatics = () => {
//     setOpenProducts(false);
//     setOpenEasyComAi(false);
//     setOpenClients(false);
//     setOpenStatics(prev => !prev);
//   };

//   const handleOpenClients = () => {
//     setOpenProducts(false);
//     setOpenEasyComAi(false);
//     setOpenStatics(false);
//     setOpenClients(prev => !prev);
//   };

//   const isActive = path => pathname.includes(path) ? 'activePath' : '';
//   const isActiveParent = path => pathname.includes(path) ? 'activePathChild' : '';
//   const isActiveMainPage = () => pathname === '/' ? 'activePathChild' : '';

//   return (
//     <div className="menuItems">
//       <div className="content">
//         <Link href="/">
//           <div className="menuItem nDropD">
//             <div className={`item ${isActiveMainPage()}`}>
//               <img src="/general/dashboard.png" alt="" />
//               <h3>Dashboard</h3>
//             </div>
//           </div>
//         </Link>

//         <div>
//           <div
//             className={`menuItem ${openEasyComAi ? 'clicked' : ''} ${isActiveParent('/addStoreAi') || isActiveParent('/productsAi')}`}
//             onClick={handleOpenEasyComAi}
//           >
//             <div className="item">
//               <img src="/general/settings (3).png" alt="" />
//               <h3>EasyCom AI</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`dropDownProducts ${openEasyComAi ? 'open' : ''}`}>
//             <Link href="/addStoreAi"><a className={isActive('/addStoreAi')}>Store AI</a></Link>
//             <Link href="/productsAi"><a className={isActive('/productsAi')}>Products AI</a></Link>
//           </div>
//         </div>

//         <Link href="/orders">
//           <div className="menuItem nDropD">
//             <div className={`item ${isActiveParent('/orders')}`}>
//               <img src="/general/command.png" alt="" />
//               <h3>Commands</h3>
//             </div>
//           </div>
//         </Link>

//         <div>
//           <div
//             className={`menuItem ${openStatics ? 'clicked' : ''} ${isActiveParent('/storeStatics') || isActiveParent('/advertising')}`}
//             onClick={handleOpenStatics}
//           >
//             <div className="item">
//               <img src="/general/statics.png" alt="" />
//               <h3>Statics</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`dropDownProducts ${openStatics ? 'open' : ''}`}>
//             <Link href="/storeStatics"><a className={isActive('/storeStatics')}>Store</a></Link>
//             <Link href="/advertising"><a className={isActive('/advertising')}>Advertisement</a></Link>
//           </div>
//         </div>

//         <div>
//           <div
//             className={`menuItem ${openProducts ? 'clicked' : ''} ${isActiveParent('/productsStatics')}`}
//             onClick={handleOpenProducts}
//           >
//             <div className="item">
//               <img src="/general/products.png" alt="" />
//               <h3>Products</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`dropDownProducts ${openProducts ? 'open' : ''}`}>
//             <Link href="/productsStatics"><a className={isActive('/productsStatics')}>Products Statics</a></Link>
//             <Link href="/conversionStatics"><a className={isActive('/conversionStatics')}>Conversion Statics</a></Link>
//           </div>
//         </div>

//         <div>
//           <div
//             className={`menuItem ${openClients ? 'clicked' : ''} ${isActiveParent('/potentialCustomers') || isActiveParent('/criticalCustomers') || isActiveParent('/loyalCustomers')}`}
//             onClick={handleOpenClients}
//           >
//             <div className="item">
//               <img src="/general/statics.png" alt="" />
//               <h3>Clients</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`dropDownProducts ${openClients ? 'open' : ''}`}>
//             <Link href="/potentialCustomers"><a className={isActive('/potentialCustomers')}>Potential Customers</a></Link>
//             <Link href="/criticalCustomers"><a className={isActive('/criticalCustomers')}>Critics Customers</a></Link>
//             <Link href="/loyalCustomers"><a className={isActive('/loyalCustomers')}>Loyal Customers</a></Link>
//           </div>
//         </div>

//         <div className="menuItem nDropD">
//           <div className="item">
//             <img src="/general/store.png" alt="" />
//             <h3>Store</h3>
//           </div>
//         </div>

//         <Link href="/teams">
//           <div className="menuItem nDropD">
//             <div className={`item ${isActiveParent('/teams')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Team</h3>
//             </div>
//           </div>
//         </Link>

//         {/* mobile-only links */}
//         <Link href="/notifications">
//           <div className="menuItem nDropD smallScreenMenuItem">
//             <div className={`item ${isActiveParent('/notifications')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Notification</h3>
//             </div>
//           </div>
//         </Link>
//         <Link href="/support">
//           <div className="menuItem nDropD smallScreenMenuItem">
//             <div className={`item ${isActiveParent('/support')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Support</h3>
//             </div>
//           </div>
//         </Link>

//         <Link href="/settings">
//           <div className="menuItem nDropD">
//             <div className={`item ${isActiveParent('/settings')}`}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>Settings</h3>
//             </div>
//           </div>
//         </Link>

//         <div className="menuItem nDropD smallScreenMenuItem">
//           <div className="item" onClick={() => setUserSign(prev => !prev)}>
//             <img src="/general/settings (3).png" alt="" />
//             <h3>{userSign ? 'Logout' : 'Login'}</h3>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default MenuItems;

// "use client";
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { IoIosArrowDown } from 'react-icons/io';
// import styles from './menuItems.module.css';

// const MenuItems = () => {
//   const { pathname } = useRouter();
//   const [openProducts, setOpenProducts] = useState(false);
//   const [openEasyComAi, setOpenEasyComAi] = useState(false);
//   const [openStatics, setOpenStatics] = useState(false);
//   const [openClients, setOpenClients] = useState(false);
//   const [userSign, setUserSign] = useState(true);

//   const handleToggle = setter => {
//     // Close all
//     setOpenProducts(false);
//     setOpenEasyComAi(false);
//     setOpenStatics(false);
//     setOpenClients(false);
//     // Toggle target
//     setter(prev => !prev);
//   };

//   const isActive = path => pathname.includes(path) ? styles.activePath : '';
//   const isActiveParent = path => pathname.includes(path) ? styles.activePathChild : '';
//   const isActiveMainPage = () => pathname === '/' ? styles.activePathChild : '';

//   return (
//     <div className={styles.menuItems}>
//       <div className={styles.content}>
//         <Link href="/">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveMainPage()}`}>
//               <img src="/general/dashboard.png" alt="" />
//               <h3>Dashboard</h3>
//             </div>
//           </div>
//         </Link>

//         {/* EasyCom AI */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openEasyComAi ? styles.clicked : ''} ${isActiveParent('/addStoreAi') || isActiveParent('/productsAi')}`}
//             onClick={() => handleToggle(setOpenEasyComAi)}
//           >
//             <div className={styles.item}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>EasyCom AI</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openEasyComAi ? styles.open : ''}`}>
//             <Link href="/addStoreAi"><a className={isActive('/addStoreAi')}>Store AI</a></Link>
//             <Link href="/productsAi"><a className={isActive('/productsAi')}>Products AI</a></Link>
//           </div>
//         </div>

//         {/* Commands */}
//         <Link href="/orders">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/orders')}`}>
//               <img src="/general/command.png" alt="" />
//               <h3>Commands</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Statics */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openStatics ? styles.clicked : ''} ${isActiveParent('/storeStatics') || isActiveParent('/advertising')}`}
//             onClick={() => handleToggle(setOpenStatics)}
//           >
//             <div className={styles.item}>
//               <img src="/general/statics.png" alt="" />
//               <h3>Statics</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openStatics ? styles.open : ''}`}>
//             <Link href="/storeStatics"><a className={isActive('/storeStatics')}>Store</a></Link>
//             <Link href="/advertising"><a className={isActive('/advertising')}>Advertisement</a></Link>
//           </div>
//         </div>

//         {/* Products */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openProducts ? styles.clicked : ''} ${isActiveParent('/productsStatics')}`}
//             onClick={() => handleToggle(setOpenProducts)}
//           >
//             <div className={styles.item}>
//               <img src="/general/products.png" alt="" />
//               <h3>Products</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openProducts ? styles.open : ''}`}>
//             <Link href="/productsStatics"><a className={isActive('/productsStatics')}>Products Statics</a></Link>
//             <Link href="/conversionStatics"><a className={isActive('/conversionStatics')}>Conversion Statics</a></Link>
//           </div>
//         </div>

//         {/* Clients */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openClients ? styles.clicked : ''} ${isActiveParent('/potentialCustomers') || isActiveParent('/criticalCustomers') || isActiveParent('/loyalCustomers')}`}
//             onClick={() => handleToggle(setOpenClients)}
//           >
//             <div className={styles.item}>
//               <img src="/general/statics.png" alt="" />
//               <h3>Clients</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openClients ? styles.open : ''}`}>
//             <Link href="/potentialCustomers"><a className={isActive('/potentialCustomers')}>Potential Customers</a></Link>
//             <Link href="/criticalCustomers"><a className={isActive('/criticalCustomers')}>Critics Customers</a></Link>
//             <Link href="/loyalCustomers"><a className={isActive('/loyalCustomers')}>Loyal Customers</a></Link>
//           </div>
//         </div>

//         {/* Store */}
//         <div className={`${styles.menuItem} ${styles.nDropD}`}>
//           <div className={styles.item}>
//             <img src="/general/store.png" alt="" />
//             <h3>Store</h3>
//           </div>
//         </div>

//         {/* Team */}
//         <Link href="/teams">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/teams')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Team</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Mobile-only links */}
//         <Link href="/notifications">
//           <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//             <div className={`${styles.item} ${isActiveParent('/notifications')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Notification</h3>
//             </div>
//           </div>
//         </Link>
//         <Link href="/support">
//           <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//             <div className={`${styles.item} ${isActiveParent('/support')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Support</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Settings */}
//         <Link href="/settings">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/settings')}`}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>Settings</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Login/Logout Mobile */}
//         <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//           <div className={styles.item} onClick={() => setUserSign(prev => !prev)}>
//             <img src="/general/settings (3).png" alt="" />
//             <h3>{userSign ? 'Logout' : 'Login'}</h3>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MenuItems;
// "use client";

// // components/MenuItems.jsx
// import { useState } from 'react';
//   import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { IoIosArrowDown } from 'react-icons/io';
// import styles from './menuItems.module.css';

// const MenuItems = () => {
//   const { pathname } = useRouter();
//   const [openProducts, setOpenProducts] = useState(false);
//   const [openEasyComAi, setOpenEasyComAi] = useState(false);
//   const [openStatics, setOpenStatics] = useState(false);
//   const [openClients, setOpenClients] = useState(false);
//   const [userSign, setUserSign] = useState(true);

//   const handleToggle = setter => {
//     setOpenProducts(false);
//     setOpenEasyComAi(false);
//     setOpenStatics(false);
//     setOpenClients(false);
//     setter(prev => !prev);
//   };

//   const isActive = path => pathname.includes(path) ? styles.activePath : '';
//   const isActiveParent = path => pathname.includes(path) ? styles.activePathChild : '';
//   const isActiveMainPage = () => pathname === '/' ? styles.activePathChild : '';

//   return (
//     // <div className={styles.menuItems}>
//     //   <div className={styles.content}>
//     //     <Link href="/">
//     //       <div className={`${styles.menuItem} ${styles.nDropD}`}>
//     //         <div className={`${styles.item} ${isActiveMainPage()}`}>
//     //           <img src="/general/dashboard.png" alt="" />
//     //           <h3>Dashboard</h3>
//     //         </div>
//     //       </div>
//     //     </Link>

//     //     {/* ... rest of component unchanged ... */}
//     //   </div>
//     // </div>
//       <div className={styles.menuItems}>
//       <div className={styles.content}>
//          <Link href="/">
//            <div className={`${styles.menuItem} ${styles.nDropD}`}>
//              <div className={`${styles.item} ${isActiveMainPage()}`}>
//                <img src="/general/dashboard.png" alt="" />
//                <h3>Dashboard</h3>
//            </div>
//            </div>
//          </Link>

//          {/* EasyCom AI */}
//          <div>
//            <div
//              className={`${styles.menuItem} ${openEasyComAi ? styles.clicked : ''} ${isActiveParent('/addStoreAi') || isActiveParent('/productsAi')}`}
//              onClick={() => handleToggle(setOpenEasyComAi)}
//            >
//              <div className={styles.item}>
//                <img src="/general/settings (3).png" alt="" />
//                <h3>EasyCom AI</h3>
//              </div>
//              <IoIosArrowDown />
//            </div>
//            <div className={`${styles.dropDownProducts} ${openEasyComAi ? styles.open : ''}`}>
//              <Link href="/addStoreAi"><a className={isActive('/addStoreAi')}>Store AI</a></Link>
//              <Link href="/productsAi"><a className={isActive('/productsAi')}>Products AI</a></Link>
//            </div>
//          </div>

//          {/* Commands */}
//          <Link href="/orders">
//            <div className={`${styles.menuItem} ${styles.nDropD}`}>
//              <div className={`${styles.item} ${isActiveParent('/orders')}`}>
//                <img src="/general/command.png" alt="" />
//                <h3>Commands</h3>
//              </div>
//            </div>
//          </Link>

//          {/* Statics */}
//          <div>
//            <div
//              className={`${styles.menuItem} ${openStatics ? styles.clicked : ''} ${isActiveParent('/storeStatics') || isActiveParent('/advertising')}`}
//              onClick={() => handleToggle(setOpenStatics)}
//            >
//              <div className={styles.item}>
//                <img src="/general/statics.png" alt="" />
//                <h3>Statics</h3>
//              </div>
//            <IoIosArrowDown />
//          </div>
//          <div className={`${styles.dropDownProducts} ${openStatics ? styles.open : ''}`}>
//              <Link href="/storeStatics"><a className={isActive('/storeStatics')}>Store</a></Link>
//              <Link href="/advertising"><a className={isActive('/advertising')}>Advertisement</a></Link>
//            </div>
//          </div>

//          {/* Products */}
//          <div>
//            <div
//              className={`${styles.menuItem} ${openProducts ? styles.clicked : ''} ${isActiveParent('/productsStatics')}`}
//              onClick={() => handleToggle(setOpenProducts)}
//            >
//              <div className={styles.item}>
//                <img src="/general/products.png" alt="" />
//                <h3>Products</h3>
//              </div>
//              <IoIosArrowDown />
//            </div>
//            <div className={`${styles.dropDownProducts} ${openProducts ? styles.open : ''}`}>
//              <Link href="/productsStatics"><a className={isActive('/productsStatics')}>Products Statics</a></Link>
//              <Link href="/conversionStatics"><a className={isActive('/conversionStatics')}>Conversion Statics</a></Link>
//            </div>
//          </div>

//          {/* Clients */}
//          <div>
//            <div
//              className={`${styles.menuItem} ${openClients ? styles.clicked : ''} ${isActiveParent('/potentialCustomers') || isActiveParent('/criticalCustomers') || isActiveParent('/loyalCustomers')}`}
//              onClick={() => handleToggle(setOpenClients)}
//            >
//              <div className={styles.item}>
//                <img src="/general/statics.png" alt="" />
//                <h3>Clients</h3>
//              </div>
//              <IoIosArrowDown />
//            </div>
//            <div className={`${styles.dropDownProducts} ${openClients ? styles.open : ''}`}>
//              <Link href="/potentialCustomers"><a className={isActive('/potentialCustomers')}>Potential Customers</a></Link>
//              <Link href="/criticalCustomers"><a className={isActive('/criticalCustomers')}>Critics Customers</a></Link>
//              <Link href="/loyalCustomers"><a className={isActive('/loyalCustomers')}>Loyal Customers</a></Link>
//            </div>
//          </div>

//          {/* Store */}
//          <div className={`${styles.menuItem} ${styles.nDropD}`}>
//            <div className={styles.item}>
//              <img src="/general/store.png" alt="" />
//              <h3>Store</h3>
//            </div>
//          </div>

//          {/* Team */}
//          <Link href="/teams">
//            <div className={`${styles.menuItem} ${styles.nDropD}`}>
//              <div className={`${styles.item} ${isActiveParent('/teams')}`}>
//                <img src="/general/team.png" alt="" />
//                <h3>Team</h3>
//              </div>
//            </div>
//          </Link>

//          {/* Mobile-only links */}
//          <Link href="/notifications">
//            <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//              <div className={`${styles.item} ${isActiveParent('/notifications')}`}>
//                <img src="/general/team.png" alt="" />
//                <h3>Notification</h3>
//              </div>
//            </div>
//          </Link>
//          <Link href="/support">
//            <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//              <div className={`${styles.item} ${isActiveParent('/support')}`}>
//                <img src="/general/team.png" alt="" />
//                <h3>Support</h3>
//              </div>
//            </div>
//          </Link>

//          {/* Settings */}
//          <Link href="/settings">
//            <div className={`${styles.menuItem} ${styles.nDropD}`}>
//              <div className={`${styles.item} ${isActiveParent('/settings')}`}>
//                <img src="/general/settings (3).png" alt="" />
//                <h3>Settings</h3>
//              </div>
//            </div>
//          </Link>

//          {/* Login/Logout Mobile */}
//          <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//            <div className={styles.item} onClick={() => setUserSign(prev => !prev)}>
//              <img src="/general/settings (3).png" alt="" />
//              <h3>{userSign ? 'Logout' : 'Login'}</h3>
//            </div>
//          </div>
//        </div>
//      </div>
//   );
// };

// export default MenuItems;
// "use client";

// // components/MenuItems.jsx
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { IoIosArrowDown } from 'react-icons/io';
// import styles from './menuItems.module.css';

// const MenuItems = () => {
//   const { pathname } = useRouter();
//   const [openProducts, setOpenProducts] = useState(false);
//   const [openEasyComAi, setOpenEasyComAi] = useState(false);
//   const [openStatics, setOpenStatics] = useState(false);
//   const [openClients, setOpenClients] = useState(false);
//   const [userSign, setUserSign] = useState(true);

//   const handleToggle = setter => {
//     setOpenProducts(false);
//     setOpenEasyComAi(false);
//     setOpenStatics(false);
//     setOpenClients(false);
//     setter(prev => !prev);
//   };

//   const isActive = path => pathname.includes(path) ? styles.activePath : '';
//   const isActiveParent = path => pathname.includes(path) ? styles.activePathChild : '';
//   const isActiveMainPage = () => pathname === '/' ? styles.activePathChild : '';

//   return (
//     <div className={styles.menuItems}>
//       <div className={styles.content}>
//         <Link href="/">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveMainPage()}`}>
//               <img src="/general/dashboard.png" alt="" />
//               <h3>Dashboard</h3>
//             </div>
//           </div>
//         </Link>

//         {/* EasyCom AI */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openEasyComAi ? styles.clicked : ''} ${isActiveParent('/addStoreAi') || isActiveParent('/productsAi')}`}
//             onClick={() => handleToggle(setOpenEasyComAi)}
//           >
//             <div className={styles.item}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>EasyCom AI</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openEasyComAi ? styles.open : ''}`}>
//             <Link href="/addStoreAi"><a className={isActive('/addStoreAi')}>Store AI</a></Link>
//             <Link href="/productsAi"><a className={isActive('/productsAi')}>Products AI</a></Link>
//           </div>
//         </div>

//         {/* Commands */}
//         <Link href="/orders">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/orders')}`}>
//               <img src="/general/command.png" alt="" />
//               <h3>Commands</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Statics */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openStatics ? styles.clicked : ''} ${isActiveParent('/storeStatics') || isActiveParent('/advertising')}`}
//             onClick={() => handleToggle(setOpenStatics)}
//           >
//             <div className={styles.item}>
//               <img src="/general/statics.png" alt="" />
//               <h3>Statics</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openStatics ? styles.open : ''}`}>
//             <Link href="/storeStatics"><a className={isActive('/storeStatics')}>Store</a></Link>
//             <Link href="/advertising"><a className={isActive('/advertising')}>Advertisement</a></Link>
//           </div>
//         </div>

//         {/* Products */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openProducts ? styles.clicked : ''} ${isActiveParent('/productsStatics')}`}
//             onClick={() => handleToggle(setOpenProducts)}
//           >
//             <div className={styles.item}>
//               <img src="/general/products.png" alt="" />
//               <h3>Products</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openProducts ? styles.open : ''}`}>
//             <Link href="/productsStatics"><a className={isActive('/productsStatics')}>Products Statics</a></Link>
//             <Link href="/conversionStatics"><a className={isActive('/conversionStatics')}>Conversion Statics</a></Link>
//           </div>
//         </div>

//         {/* Clients */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openClients ? styles.clicked : ''} ${isActiveParent('/potentialCustomers') || isActiveParent('/criticalCustomers') || isActiveParent('/loyalCustomers')}`}
//             onClick={() => handleToggle(setOpenClients)}
//           >
//             <div className={styles.item}>
//               <img src="/general/statics.png" alt="" />
//               <h3>Clients</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openClients ? styles.open : ''}`}>
//             <Link href="/potentialCustomers"><a className={isActive('/potentialCustomers')}>Potential Customers</a></Link>
//             <Link href="/criticalCustomers"><a className={isActive('/criticalCustomers')}>Critics Customers</a></Link>
//             <Link href="/loyalCustomers"><a className={isActive('/loyalCustomers')}>Loyal Customers</a></Link>
//           </div>
//         </div>

//         {/* Store */}
//         <div className={`${styles.menuItem} ${styles.nDropD}`}>
//           <div className={styles.item}>
//             <img src="/general/store.png" alt="" />
//             <h3>Store</h3>
//           </div>
//         </div>

//         {/* Team */}
//         <Link href="/teams">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/teams')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Team</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Mobile-only links */}
//         <Link href="/notifications">
//           <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}
//           >
//             <div className={`${styles.item} ${isActiveParent('/notifications')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Notification</h3>
//             </div>
//           </div>
//         </Link>
//         <Link href="/support">
//           <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//             <div className={`${styles.item} ${isActiveParent('/support')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Support</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Settings */}
//         <Link href="/settings">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/settings')}`}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>Settings</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Login/Logout Mobile */}
//         <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//           <div className={styles.item} onClick={() => setUserSign(prev => !prev)}>
//             <img src="/general/settings (3).png" alt="" />
//             <h3>{userSign ? 'Logout' : 'Login'}</h3>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MenuItems;


// "use client";

// // components/MenuItems.jsx
// import { useState } from 'react';
// import { usePathname } from 'next/navigation';
// import Link from 'next/link';
// import { IoIosArrowDown } from 'react-icons/io';
// import styles from './menuItems.module.css';

// const MenuItems = () => {
//   const pathname = usePathname() || '';
//   const [openProducts, setOpenProducts] = useState(false);
//   const [openEasyComAi, setOpenEasyComAi] = useState(false);
//   const [openStatics, setOpenStatics] = useState(false);
//   const [openClients, setOpenClients] = useState(false);
//   const [userSign, setUserSign] = useState(true);

//   const handleToggle = setter => {
//     setOpenProducts(false);
//     setOpenEasyComAi(false);
//     setOpenStatics(false);
//     setOpenClients(false);
//     setter(prev => !prev);
//   };

//   const isActive = path => pathname.includes(path) ? styles.activePath : '';
//   const isActiveParent = path => pathname.includes(path) ? styles.activePathChild : '';
//   const isActiveMainPage = () => pathname === '/' ? styles.activePathChild : '';

//   return (
//     <div className={styles.menuItems}>
//       <div className={styles.content}>
//         <Link href="/">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveMainPage()}`}>
//               <img src="/general/dashboard.png" alt="" />
//               <h3>Dashboard</h3>
//             </div>
//           </div>
//         </Link>

//         {/* EasyCom AI */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openEasyComAi ? styles.clicked : ''} ${isActiveParent('/addStoreAi') || isActiveParent('/productsAi')}`}
//             onClick={() => handleToggle(setOpenEasyComAi)}
//           >
//             <div className={styles.item}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>EasyCom AI</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openEasyComAi ? styles.open : ''}`}>
//             <Link href="/addStoreAi" className={isActive('/addStoreAi')}>Store AI</Link>
//             <Link href="/productsAi" className={isActive('/productsAi')}>Products AI</Link>
//           </div>
//         </div>

//         {/* Commands */}
//         <Link href="/orders">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/orders')}`}>
//               <img src="/general/command.png" alt="" />
//               <h3>Commands</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Statics */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openStatics ? styles.clicked : ''} ${isActiveParent('/storeStatics') || isActiveParent('/advertising')}`}
//             onClick={() => handleToggle(setOpenStatics)}
//           >
//             <div className={styles.item}>
//               <img src="/general/statics.png" alt="" />
//               <h3>Statics</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openStatics ? styles.open : ''}`}>
//             <Link href="/storeStatics" className={isActive('/storeStatics')}>Store</Link>
//             <Link href="/advertising" className={isActive('/advertising')}>Advertisement</Link>
//           </div>
//         </div>

//         {/* Products */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openProducts ? styles.clicked : ''} ${isActiveParent('/productsStatics')}`}
//             onClick={() => handleToggle(setOpenProducts)}
//           >
//             <div className={styles.item}>
//               <img src="/general/products.png" alt="" />
//               <h3>Products</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div className={`${styles.dropDownProducts} ${openProducts ? styles.open : ''}`}>
//             <Link href="/productsStatics" className={isActive('/productsStatics')}>Products Statics</Link>
//             <Link href="/conversionStatics" className={isActive('/productsStatics')}>Conversion Statics</Link>
//           </div>
//         </div>

//         {/* Clients */}
//         <div>
//           <div
//             className={`${styles.menuItem} ${openClients ? styles.clicked : ''} ${isActiveParent('/potentialCustomers') || isActiveParent('/criticalCustomers') || isActiveParent('/loyalCustomers')}`}
//             onClick={() => handleToggle(setOpenClients)}
//           >
//             <div className={styles.item}>
//               <img src="/general/statics.png" alt="" />
//               <h3>Clients</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           {/* <div className={`${styles.dropDownProducts} ${openClients ? styles.open : ''}`}>
//             <Link href="/potentialCustomers"><span  className={isActive('/potentialCustomers')}>Potential Customers</span></Link>
//             <Link href="/criticalCustomers"><span className={isActive('/criticalCustomers')}>Critics Customers</span></Link>
//             <Link href="/loyalCustomers"><span className={isActive('/loyalCustomers')}>Loyal Customers</span></Link>
//           </div> */}
//         </div>

//         {/* Store */}
//         <div className={`${styles.menuItem} ${styles.nDropD}`}>
//           <div className={styles.item}>
//             <img src="/general/store.png" alt="" />
//             <h3>Store</h3>
//           </div>
//         </div>

//         {/* Team */}
//         <Link href="/teams">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/teams')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Team</h3>
//             </div>
//           </div>
//         </Link>

//         {/* Mobile-only links */}
//         {/* <Link href="/notifications">
//           <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//             <div className={`${styles.item} ${isActiveParent('/notifications')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Notification</h3>
//             </div>
//           </div>
//         </Link> */}
//         {/* <Link href="/support">
//           <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//             <div className={`${styles.item} ${isActiveParent('/support')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Support</h3>
//             </div>
//           </div>
//         </Link> */}

//         {/* Settings */}
//         {/* <Link href="/settings">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/settings')}`}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>Settings</h3>
//             </div>
//           </div>
//         </Link> */}

//         {/* Login/Logout Mobile */}
//         <div className={`${styles.menuItem} ${styles.nDropD} ${styles.smallScreenMenuItem}`}>
//           <div className={styles.item} onClick={() => setUserSign(prev => !prev)}>
//             <img src="/general/settings (3).png" alt="" />
//             <h3>{userSign ? 'Logout' : 'Login'}</h3>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MenuItems;
// "use client";
// import { useState } from 'react';
// import { IoIosArrowDown } from 'react-icons/io';
// import Link from 'next/link';
// import { useRouter } from 'next/router';
// import styles from './menuItems.module.css';

// const MenuItems = () => {
//   const router = useRouter();
//   const [openProducts, setOpenProducts] = useState(false);
//   const [openEasyComAi, setOpenEasyComAi] = useState(false);
//   const [openStatics, setOpenStatics] = useState(false);
//   const [openClients, setOpenClients] = useState(false);
//   const [userSign] = useState(true);

//   const handleOpenProducts = () => {
//     setOpenEasyComAi(false);
//     setOpenStatics(false);
//     setOpenClients(false);
//     setOpenProducts((prev) => !prev);
//   };

//   const handleOpenEasyComAi = () => {
//     setOpenProducts(false);
//     setOpenStatics(false);
//     setOpenClients(false);
//     setOpenEasyComAi((prev) => !prev);
//   };

//   const handleOpenStatics = () => {
//     setOpenProducts(false);
//     setOpenEasyComAi(false);
//     setOpenClients(false);
//     setOpenStatics((prev) => !prev);
//   };

//   const handleOpenClients = () => {
//     setOpenProducts(false);
//     setOpenEasyComAi(false);
//     setOpenStatics(false);
//     setOpenClients((prev) => !prev);
//   };

//   const isActive = (path) =>
//     router.pathname.includes(path) ? styles.activePath : '';
//   const isActiveParent = (path) =>
//     router.pathname.includes(path) ? styles.activePathChild : '';
//   const isActiveMainPage = () =>
//     router.pathname === '/' ? styles.activePathChild : '';

//   return (
//     <div className={styles.menuItems}>
//       <div className={styles.content}>
//         <Link href="/">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveMainPage()}`}>
//               <img src="/general/dashboard.png" alt="" />
//               <h3>Dashboard</h3>
//             </div>
//           </div>
//         </Link>

//         <div>
//           <div
//             className={`${styles.menuItem} ${
//               openEasyComAi ? styles.clicked : ''
//             } ${isActiveParent('/addStoreAi') || isActiveParent('/productsAi')}`}
//             onClick={handleOpenEasyComAi}
//           >
//             <div className={styles.item}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>EasyCom AI</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div
//             className={`${styles.dropDownProducts} ${
//               openEasyComAi ? styles.open : ''
//             }`}
//           >
//             <Link
//               href="/addStoreAi"
//               className={isActive('/addStoreAi')}
//             >
//               Store AI
//             </Link>
//             <Link
//               href="/productsAi"
//               className={isActive('/productsAi')}
//             >
//               Products AI
//             </Link>
//           </div>
//         </div>

//         <Link href="/orders">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/orders')}`}>
//               <img src="/general/command.png" alt="" />
//               <h3>Commands</h3>
//             </div>
//           </div>
//         </Link>

//         <div>
//           <div
//             className={`${styles.menuItem} ${
//               openStatics ? styles.clicked : ''
//             } ${isActiveParent('/productStatics')}`}
//             onClick={handleOpenStatics}
//           >
//             <div className={styles.item}>
//               <img src="/general/statics.png" alt="" />
//               <h3>Statics</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div
//             className={`${styles.dropDownProducts} ${
//               openStatics ? styles.open : ''
//             }`}
//           >
//             <Link
//               href="/storeStatics"
//               className={isActive('/storeStatics')}
//             >
//               Store
//             </Link>
//             <Link
//               href="/advertising"
//               className={isActive('/advertising')}
//             >
//               Advertisement
//             </Link>
//           </div>
//         </div>

//         <div>
//           <div
//             className={`${styles.menuItem} ${
//               openProducts ? styles.clicked : ''
//             } ${isActiveParent('/productsStatics')}`}
//             onClick={handleOpenProducts}
//           >
//             <div className={styles.item}>
//               <img src="/general/products.png" alt="" />
//               <h3>Products</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div
//             className={`${styles.dropDownProducts} ${
//               openProducts ? styles.open : ''
//             }`}
//           >
//             <Link
//               href="/productsStatics"
//               className={isActive('/productsStatics')}
//             >
//               Products Statics
//             </Link>
//             <Link
//               href="/conversionStatics"
//               className={isActive('/conversionStatics')}
//             >
//               Conversion Statics
//             </Link>
//           </div>
//         </div>

//         <div>
//           <div
//             className={`${styles.menuItem} ${
//               openClients ? styles.clicked : ''
//             } ${isActiveParent('/productStatics')}`}
//             onClick={handleOpenClients}
//           >
//             <div className={styles.item}>
//               <img src="/general/statics.png" alt="" />
//               <h3>Clients</h3>
//             </div>
//             <IoIosArrowDown />
//           </div>
//           <div
//             className={`${styles.dropDownProducts} ${
//               openClients ? styles.open : ''
//             }`}
//           >
//             <Link
//               href="/potentialCustomers"
//               className={isActive('/potentialCustomers')}
//             >
//               Potential Customers
//             </Link>
//             <Link
//               href="/criticalCustomers"
//               className={isActive('/criticalCustomers')}
//             >
//               Critics Customers
//             </Link>
//             <Link
//               href="/loyalCustomers"
//               className={isActive('/loyalCustomers')}
//             >
//               Loyal Customers
//             </Link>
//           </div>
//         </div>

//         <div className={`${styles.menuItem} ${styles.nDropD}`}>
//           <div className={styles.item}>
//             <img src="/general/store.png" alt="" />
//             <h3>Store</h3>
//           </div>
//         </div>

//         <Link href="/teams">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/teams')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Team</h3>
//             </div>
//           </div>
//         </Link>

//         <Link href="/notifications" className={styles.smallScreenMenuItem}>
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/teams')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Notification</h3>
//             </div>
//           </div>
//         </Link>

//         <Link href="/support" className={styles.smallScreenMenuItem}>
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/teams')}`}>
//               <img src="/general/team.png" alt="" />
//               <h3>Support</h3>
//             </div>
//           </div>
//         </Link>

//         <Link href="settings">
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/settings')}`}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>Settings</h3>
//             </div>
//           </div>
//         </Link>

//         <div className={styles.smallScreenMenuItem}>
//           <div className={`${styles.menuItem} ${styles.nDropD}`}>
//             <div className={`${styles.item} ${isActiveParent('/settings')}`}>
//               <img src="/general/settings (3).png" alt="" />
//               <h3>{userSign ? 'Logout' : 'Login'}</h3>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MenuItems;
'use client';
import { useState } from 'react';
import { IoIosArrowDown } from "react-icons/io";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './menuItems.module.css';

const MenuItems = () => {
  const router = useRouter();
  const [openProducts, setOpenProducts] = useState(false);
  const [openEasyComAi, setOpenEasyComAi] = useState(false);
  const [openStatics, setOpenStatics] = useState(false);
  const [openClients, setOpenClients] = useState(false);
  const [userSign] = useState(true);

  const handleOpenProducts = () => {
    setOpenEasyComAi(false);
    setOpenStatics(false);
    setOpenClients(false);
    setOpenProducts(prev => !prev);
  };

  const handleOpenEasyComAi = () => {
    setOpenProducts(false);
    setOpenStatics(false);
    setOpenClients(false);
    setOpenEasyComAi(prev => !prev);
  };

  const handleOpenStatics = () => {
    setOpenProducts(false);
    setOpenEasyComAi(false);
    setOpenClients(false);
    setOpenStatics(prev => !prev);
  };

  const handleOpenClients = () => {
    setOpenProducts(false);
    setOpenEasyComAi(false);
    setOpenStatics(false);
    setOpenClients(prev => !prev);
  };

  const isActive = (path) =>
    router.pathname.includes(path) ? styles.activePath : '';

  const isActiveParent = (path) =>
    router.pathname.includes(path) ? styles.activePathChild : '';

  const isActiveMainPage = () =>
    router.pathname === '/' ? styles.activePathChild : '';

  return (
    <div className={styles.menuItems}>
      <div className={styles.content}>
        <Link href="/" passHref>
          <div className={`${styles.menuItem} ${styles.nDropD}`}>
            <div className={`${styles.item} ${isActiveMainPage()}`}>
              <img src='/general/dashboard.png' alt='Dashboard' />
              <h3>Dashboard</h3>
            </div>
          </div>
        </Link>

        <div>
          <div
            className={`${styles.menuItem} ${
              openEasyComAi ? styles.clicked : ''
            } ${isActiveParent('/addStoreAi') || isActiveParent('/productsAi')}`}
            onClick={handleOpenEasyComAi}
          >
            <div className={styles.item}>
              <img src='/general/settings (3).png' alt='EasyCom AI' />
              <h3>EasyCom AI</h3>
            </div>
            <IoIosArrowDown />
          </div>
          <div
            className={`${styles.dropDownProducts} ${
              openEasyComAi ? styles.open : ''
            }`}
          >
            <Link
              href="/addStoreAi"
              className={isActive('/addStoreAi')}
            >
              Store AI
            </Link>
            <Link
              href="/productsAi"
              className={isActive('/productsAi')}
            >
              Products AI
            </Link>
          </div>
        </div>

        <Link href="/orders" passHref>
          <div className={`${styles.menuItem} ${styles.nDropD}`}>
            <div className={`${styles.item} ${isActiveParent('/orders')}`}>
              <img src='/general/command.png' alt='Commands' />
              <h3>Commands</h3>
            </div>
          </div>
        </Link>

        <div>
          <div
            className={`${styles.menuItem} ${
              openStatics ? styles.clicked : ''
            } ${isActiveParent('/productStatics')}`}
            onClick={handleOpenStatics}
          >
            <div className={styles.item}>
              <img src='/general/statics.png' alt='Statics' />
              <h3>Statics</h3>
            </div>
            <IoIosArrowDown />
          </div>
          <div
            className={`${styles.dropDownProducts} ${
              openStatics ? styles.open : ''
            }`}
          >
            <Link
              href="/storeStatics"
              className={isActive('/storeStatics')}
            >
              Store
            </Link>
            <Link
              href="/advertising"
              className={isActive('/advertising')}
            >
              Advertisement
            </Link>
          </div>
        </div>

        <div>
          <div
            className={`${styles.menuItem} ${
              openProducts ? styles.clicked : ''
            } ${isActiveParent('/productsStatics')}`}
            onClick={handleOpenProducts}
          >
            <div className={styles.item}>
              <img src='/general/products.png' alt='Products' />
              <h3>Products</h3>
            </div>
            <IoIosArrowDown />
          </div>
          <div
            className={`${styles.dropDownProducts} ${
              openProducts ? styles.open : ''
            }`}
          >
            <Link
              href="/productsStatics"
              className={isActive('/productsStatics')}
            >
              Products Statics
            </Link>
            <Link
              href="/conversionStatics"
              className={isActive('/conversionStatics')}
            >
              Conversion Statics
            </Link>
          </div>
        </div>

        <div>
          <div
            className={`${styles.menuItem} ${
              openClients ? styles.clicked : ''
            } ${isActiveParent('/productStatics')}`}
            onClick={handleOpenClients}
          >
            <div className={styles.item}>
              <img src='/general/statics.png' alt='Clients' />
              <h3>Clients</h3>
            </div>
            <IoIosArrowDown />
          </div>
          <div
            className={`${styles.dropDownProducts} ${
              openClients ? styles.open : ''
            }`}
          >
            <Link
              href="/potentialCustomers"
              className={isActive('/potentialCustomers')}
            >
              Potential Customers
            </Link>
            <Link
              href="/criticalCustomers"
              className={isActive('/criticalCustomers')}
            >
              Critics Customers
            </Link>
            <Link
              href="/loyalCustomers"
              className={isActive('/loyalCustomers')}
            >
              Loyal Customers
            </Link>
          </div>
        </div>

        <div className={`${styles.menuItem} ${styles.nDropD}`}>
          <div className={styles.item}>
            <img src='/general/store.png' alt='Store' />
            <h3>Store</h3>
          </div>
        </div>

        <Link href="/teams" passHref>
          <div className={`${styles.menuItem} ${styles.nDropD}`}>
            <div className={`${styles.item} ${isActiveParent('/teams')}`}>
              <img src='/general/team.png' alt='Team' />
              <h3>Team</h3>
            </div>
          </div>
        </Link>

        <Link href="/notifications" className={styles.smallScreenMenuItem} passHref>
          <div className={`${styles.menuItem} ${styles.nDropD}`}>
            <div className={`${styles.item} ${isActiveParent('/teams')}`}>
              <img src='/general/team.png' alt='Notification' />
              <h3>Notification</h3>
            </div>
          </div>
        </Link>

        <Link href="/support" className={styles.smallScreenMenuItem} passHref>
          <div className={`${styles.menuItem} ${styles.nDropD}`}>
            <div className={`${styles.item} ${isActiveParent('/teams')}`}>
              <img src='/general/team.png' alt='Support' />
              <h3>Support</h3>
            </div>
          </div>
        </Link>

        <Link href="/settings" passHref>
          <div className={`${styles.menuItem} ${styles.nDropD}`}>
            <div className={`${styles.item} ${isActiveParent('/settings')}`}>
              <img src='/general/settings (3).png' alt='Settings' />
              <h3>Settings</h3>
            </div>
          </div>
        </Link>

        <div className={styles.smallScreenMenuItem}>
          <div className={`${styles.menuItem} ${styles.nDropD}`}>
            <div className={`${styles.item} ${isActiveParent('/settings')}`}>
              <img src='/general/settings (3).png' alt='Auth' />
              <h3>{userSign ? 'Logout' : 'Login'}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItems;