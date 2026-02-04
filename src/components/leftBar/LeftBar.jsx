// import React from 'react';
// import MenuItems from '../menuItems/MenuItems';
// import styles from './leftBar.module.css';
// import { currentUser } from '@/lib/auth';
// import { getInviteRole } from '@/actions/getRole';
// import { getPermissions } from '@/actions/getpermissions';
// import { redirect } from 'next/navigation';

// const LeftBar = async () =>{
//     let permissions = null
//     const user = await currentUser()
//     if(!user) return redirect('/auth/login')
//     // if(!user){
//     //     redirect('/auth/login    ')
//     // }
//     if(user?.role !== "ADMIN"){
//     const role = await getInviteRole(user.email,user?.team?.id)
//      permissions = await getPermissions(role)
//     }
//     const role2 = user.role
//     return (
//         <div className={styles.leftBar}>
//             <div className={styles.content}>
//                 <div className={styles.logo}>
//                     <img src="/general/logo (2).png" alt="" />
//                     <hr />
//                 </div>
//                 <div className={styles.menuItems}>
//                 <MenuItems permissions={permissions} role={role2} />
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default LeftBar;
// // import React from 'react';
// // import { IoMdClose } from 'react-icons/io';
// // import MenuItems from '../menuItems/MenuItems';
// // import styles from './leftBar.module.css';

// // const LeftBar = ({ setClickedToggle }) => {
// //   return (
// //     <>
// //       <div className={styles.leftBar}>
// //         <div className={styles.content}>
// //           <div className={styles.logo}>
// //             <img src="/general/logo (2).png" alt="" />
// //             <hr className={styles.divider} />
// //           </div>
// //           <div className={styles.menuItems}>
// //             <MenuItems />
// //           </div>
// //         </div>
// //       </div>

// //       <div className={`${styles.leftBarSmall} ${styles.clicked}`}>
// //         <div className={styles.content}>
// //           <div className={styles.headerContentSideBar}>
// //             <div className={styles.logo}>
// //               <img src="/general/logo (2).png" alt="" />
// //               {/* <span onClick={() => setClickedToggle(false)} id={styles.imgToggleSidebar}> */}
// //                 <IoMdClose />
// //               {/* </span> */}
// //             </div>
// //             <hr className={styles.dividerSmall} />
// //           </div>
// //           <div className={styles.menuItems}>
// //             <MenuItems />
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default LeftBar;

// File: components/LeftBar.tsx

// import React from 'react';
// import Image from 'next/image';
// import { IoMdClose } from 'react-icons/io';
// import clsx from 'clsx';
// import MenuItems from '../menuItems/MenuItems';
// import styles from './leftBar.module.css';

// interface LeftBarProps {
//   clickedToggle: boolean;
//   setClickedToggle: (open: boolean) => void;
// }

// const LeftBar= ({ clickedToggle, setClickedToggle }) => {
//   return (
//     <>
//       {/* Desktop / Large Screens */}
//       <div className={styles.leftBar}>
//         <div className={styles.content}>
//           <div className={styles.logo}>
//             <Image src="/general/logo (2).png" alt="Logo" width={120} height={40} />
//             <hr />
//           </div>
//           <div className={styles.menuItems}>
//             <MenuItems />
//           </div>
//         </div>
//       </div>

//       {/* Mobile / Tablet Overlay */}
//       <div
//         className={clsx(
//           styles.leftBarSmall,
//           clickedToggle && styles.clicked
//         )}
//       >
//         <div className={styles.content}>
//           <div className={styles.headerContentSideBar}>
//             <div className={styles.logo}>
//               <Image src="/general/logo (2).png" alt="Logo" width={100} height={32} />
//               {/* <span
//                 onClick={() => setClickedToggle(false)}
//                 id="imgToggleSidebar"
//                 className={styles.closeIcon}
//               > */}
//                 <IoMdClose />
//               {/* </span> */}
//             </div>
//             <hr />
//           </div>
//           <div className={styles.menuItems}>
//             <MenuItems />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default LeftBar;


/* components/LeftBar.tsx */
import React from 'react';
import Image from 'next/image';
import { IoMdClose } from 'react-icons/io';
import MenuItems from '../menuItems/MenuItems';
import styles from './leftBar.module.css';

// interface LeftBarProps {
//   setClickedToggle: React.Dispatch<React.SetStateAction<boolean>>;
// }

const LeftBar= ({ setClickedToggle }) => {
  return (
    <>
      {/* Desktop / large screens */}
      <aside className={styles.leftBar}>
        <div className={styles.content}>
          <div className={styles.logo}>
            <Image src="/general/logo (2).png" alt="Logo" width={150} height={50} />
            <hr />
          </div>
          <nav className={styles.menuItems}>
            {/* <MenuItems /> */}
          </nav>
        </div>
      </aside>

      {/* Mobile / tablet overlay */}
      <aside className={`${styles.leftBarSmall} ${styles.clicked}`}>
        <div className={styles.content}>
          <div className={styles.headerContentSideBar}>
            <div className={styles.logo}>
              <Image src="/general/logo (2).png" alt="Logo" width={120} height={40} />
              {/* <button
                onClick={() => setClickedToggle(false)}
                className={styles.imgToggleSidebar}
                aria-label="Close menu"
              > */}
                <IoMdClose />
              {/* </button> */}
            </div>
            <hr />
          </div>
          <nav className={styles.menuItems}>
            {/* <MenuItems /> */}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default LeftBar;