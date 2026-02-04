// import React from 'react';
// import styles from './postLinkCard.module.css';

// const PostLinkCard = ({ item, handleCardClick,onSelect,mutate,isSelected }) => {
//   return (
//     <div className={styles.postLinkCard}>
//       <div className={styles.headerCardPostLink}>
//         <p>{item?.creativeId?(item.adName ):(item.caption)}</p>
//         <span>{item?.creativeId?(new Date(item.created_time).toLocaleString('en-US', {
//         day: '2-digit',
//         month: 'long',
//         year: 'numeric',
//       })):(new Date(item.timestamp).toLocaleString('en-US', {
//         day: '2-digit',
//         month: 'long',
//         year: 'numeric',
//       }))}</span>
//       </div>
//       <div className={styles.middleCardPostLink}>
//         {item?.creativeId ?(<img src={item.image} alt="" sizes='100vw' />):(item.media_type === 'VIDEO'?<video
//          style={{ height: '270px', width: 'auto', objectFit: 'cover' }}  src={item.media_url} controls />:<img  sizes="100vw"  src={item.media_url} alt="" />)}
//         <div className={styles.secondImgsCardPostLink}>
//           <img src={item.img1} alt="" />
//           <img src={item.img2} alt="" />
//         </div>
//       </div>
//       <button
//         onClick={() => {
//           handleCardClick(item)
//           onSelect()
//           mutate()
//         }}
//         disabled={item.length === 0}
//         className={isSelected ? styles.selected : ''}
//       >
//         {isSelected ? 'Selected' : 'Select'}
//       </button>
//     </div>
//   );
// };

// export default PostLinkCard;
import React from 'react';
import styles from './postLinkCard.module.css';

const PostLinkCard = ({ item, handleCardClick, onSelect, mutate, isSelected,isPending}) => {
  // console.log(item)
  // console.log(posts)
  // console.log('bolean',posts.find((p) => p.postid === item.id))
  console.log('bolean',isSelected)
  return(
  <div className={styles.postLinkCard}>
    <div className={styles.headerCardPostLink}>
      <p>{item.creativeId ? item.adName : item.caption}</p>
      <span>
        {new Date(item.creativeId ? item.created_time : item.timestamp).toLocaleString('en-US', {
          day: '2-digit', month: 'long', year: 'numeric'
        })}
      </span>
    </div>

    <div className={styles.middleCardPostLink}>
      {item.creativeId ? (
        <img src={item.image} alt="Ad" sizes="100vw" />
      ) : item.media_type === 'VIDEO' ? (
        <video style={{ height: '270px', width: 'auto', objectFit: 'cover' }} src={item.media_url} controls />
      ) : (
        <img src={item.media_url} alt="Media" sizes="100vw" />
      )}
      <div className={styles.secondImgsCardPostLink}>
        {/* <img src={item.img1} alt="Secondary 1" /> */}
        {/* <img src={item.img2} alt="Secondary 2" /> */}
      </div>
    </div>

    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        handleCardClick(item);
        onSelect();

          mutate();


      }}
      className={isSelected ? styles.selected : ''}
    >
        {isSelected ? 'Selected' : 'Select'}
    </button>
  </div>
  )
}

export default PostLinkCard;
