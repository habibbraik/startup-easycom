// "use client"
// import React, { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import MainTitlePages from '../mainTitlePages/MainTitlePages';
// import styles from './addPostLink.module.css';
// import FilterPostLink from './filterPostLink/FilterPostLink';
// import PostLinkCard from './postLinkCard/PostLinkCard';
// import { useQueryAutomationAds, useQueryAutomationPosts, useQueryAutomationReels, useQueryAutomationStories } from '@/hooks/user-queries';
// import { CheckCircle } from 'lucide-react';
// import { useAutomationAds, useAutomationPosts, useAutomationReels, useAutomationStories } from '@/hooks/use-automations';
// import { cn } from '@/lib/utils';
// import Loader from '../global/loader';
// import { Button } from '../ui/button';
// import Image from 'next/image';

// const AddPostLink = ({id}) => {

//   const router = useRouter();
//   const { query } = router;
//   // Use optional chaining to safely access query.div
//   const divNumber = query?.div;

//   const [selectedCard, setSelectedCard] = useState(null);

//   useEffect(() => {
//     if (divNumber) {
//       const storedCard = JSON.parse(localStorage.getItem(`selectedCard${divNumber}`));
//       setSelectedCard(storedCard || null);
//     }
//   }, [divNumber]);

//   const handleCardClick = (card) => {
//     if (selectedCard && selectedCard.id === card.id) {
//       // If the clicked card is already selected, deselect it
//       setSelectedCard(null);
//       if (divNumber) {
//         localStorage.removeItem(`selectedCard${divNumber}`);
//       }
//     } else {
//       // Otherwise, select the new card
//       setSelectedCard(card);
//       if (divNumber) {
//         localStorage.setItem(`selectedCard${divNumber}`, JSON.stringify(card));
//       }
//     }
//   };

//   const handleConfirmSelection = () => {
//     router.back();
//   };

// //   // Render only if the router is ready (optional, but can prevent issues)
// //   if (!router.isReady) {
// //     return <div>Loading...</div>; // Or some other loading indicator
// //   }
//   const { data } = useQueryAutomationPosts()
//     const { data:dataAds} = useQueryAutomationAds()
//     const { data:dataReel} = useQueryAutomationReels()
//     const { data:dataStories} = useQueryAutomationStories()


//   const { posts, onSelectPost, mutate, isPending } = useAutomationPosts(id)
//   const { reels, onSelectReel, mutate:mutateReel, isPending:isPendingReel } = useAutomationReels(id)
//   const { ads, onSelectAds, mutate:mutateAds, isPending:isPendingAds } = useAutomationAds(id)
//   const { stories, onSelectStories, mutate:mutateStories, isPending:isPendingStories } = useAutomationStories(id)

//       console.log(data,'posts')
// console.log(dataAds,'postsAds')
// console.log(dataReel,'dataReel')
// console.log(dataStories,'dataStories')
// const posts2 = data?.data || []
// const postsData2 = dataAds?.data?.data || []
// const reels2 = dataReel?.data?.data || []
// const postsData4 = dataStories?.data?.data || []
// const postsData3 = reels2?.filter(item => item?.media_product_type === 'REELS');
// const postsData = posts2?.filter(item => item?.media_product_type === 'FEED');
//   return (
//     <div className={styles.parentAddPostLink}>
//       <div className={styles.headerAddPostLink}>
//         <MainTitlePages title={'add product'} />
//         <button onClick={handleConfirmSelection}>save</button>
//       </div>
//       <FilterPostLink />
//         {data?.status === 200 && postsData.length > 0 ? (

//       <div className="flex flex-col gap-y-3 w-full">
//              <div className="flex flex-wrap w-full gap-3">
//                {postsData.map((post) => (
//                  <div
//                    className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
//                    key={post.id}
//                    onClick={() =>
//                      onSelectPost({
//                        postid: post.id,
//                        media: post.media_url,
//                        mediaType: post.media_type,
//                        caption: post.caption || "",
//                      })
//                    }
//                  >
//                    {posts.find((p) => p.postid === post.id) && (
//                      <CheckCircle
//                        fill="white"
//                        stroke="black"
//                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
//                      />
//                    )}

//                    {post?.media_type?.toLowerCase() === "video" ? (
//                      <video
//                        src={post.media_url}
//                        className={cn(
//                          "hover:opacity-75 transition duration-100 w-full h-full object-cover",
//                          posts.find((p) => p.postid === post.id) && "opacity-75"
//                        )}
//                        controls
//                      />
//                    ) : (
//                      <Image
//                        fill
//                        sizes="100vw"
//                        src={post.media_url}
//                        alt="post image"
//                        className={cn(
//                          "hover:opacity-75 transition duration-100",
//                          posts.find((p) => p.postid === post.id) && "opacity-75"
//                        )}
//                      />
//                    )}
//                  </div>
//                ))}
//              </div>

//              <Button
//                onClick={mutate}
//                disabled={posts.length === 0}
//                className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
//              >
//                <Loader state={isPending}>Attach Post</Loader>
//              </Button>
//            </div>
//           ) : (
//           <p className="text-text-secondary text-center">No posts found!</p>
//         )}
//         {dataAds?.status === 200 && postsData2.length > 0 ? (
//             <div>
//           <h2>ads</h2>
//              <div className="flex flex-wrap w-full gap-3">
//              {postsData2.map((item) => (

//                <div
//                  className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
//                  key={item.id}
//                  onClick={() =>
//                    onSelectAds({
//                      adId: item.creativeId,
//                      media: item.image,
//                      mediaType: 'IMAGE',
//                      caption: item.adName,
//                    })
//                  }
//                >
//                  {ads.find((p) => p.adId === item.creativeId) && (
//                    <CheckCircle
//                      fill="white"
//                      stroke="black"
//                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
//                    />
//                  )}
//             {item?.media_type?.toLowerCase() === "video" ? (
//         <video
//         src={item.media_url}
//         className={cn(
//         "hover:opacity-75 transition duration-100 w-full h-full object-cover",
//         ads.find((p) => p.adId === item.creativeId) && "opacity-75"
//         )}
//         controls
//         />
//         ) : (
//         <Image
//         fill
//         sizes="100vw"
//         src={item.image}
//         alt="post image"
//         className={cn(
//         "hover:opacity-75 transition duration-100",
//         ads.find((p) => p.adId === item.creativeId) && "opacity-75"
//         )}
//         />
//         )}

//                </div>

//              ))}
//                 <Button
//                 onClick={mutateAds}
//                 disabled={ads.length === 0}
//                 className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
//               >
//                 <Loader state={isPendingAds}>Attach Add</Loader>
//               </Button>
//            </div>
//            </div>
//           ) : (
//             <p className="text-text-secondary text-center">No posts found!</p>
//           )}
//              {dataReel?.status === 200 && postsData3.length > 0 ? (
//                 <div>
//            <h2>Reels</h2>
//                    <div className="flex flex-col gap-y-3 w-full">
//                      <div className="flex flex-wrap w-full gap-3">
//                        {postsData3.map((item) => (

//                          <div
//                            className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
//                            key={item.id}
//                            onClick={() =>
//                              onSelectReel({
//                                reelid: item.id,
//                                media: item.media_url,
//                                mediaType: item.media_type,
//                                caption: item.message,
//                              })
//                            }
//                          >
//                            {reels?.find((p) => p.reelid === item.id) && (
//                             <CheckCircle
//                                fill="white"
//                                stroke="black"
//                                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
//                              />
//                            )}
//                       {item?.media_type?.toLowerCase() === "video" ? (
//              <video
//               src={item.media_url}
//                className={cn(
//                  "hover:opacity-75 transition duration-100 w-full h-full object-cover",
//                  reels?.find((p) => p.reelid === item.id) && "opacity-75"
//                )}
//                controls
//              />
//            ) : (
//              <Image
//                fill
//                sizes="100vw"
//                src={item?.media_url}
//                alt="post image"
//                className={cn(
//                  "hover:opacity-75 transition duration-100",
//                  reels?.find((p) => p?.reelid === item.id) && "opacity-75"
//                )}
//              />
//            )}

//                          </div>
//                      ))}
//                    </div>

//                    <Button
//                      onClick={mutateReel}
//                     disabled={reels.length === 0}
//                      className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
//                      >
//                        <Loader state={isPendingReel}>Attach Reel</Loader>
//                      </Button>
//                    </div>
//                    </div>
//                  ) : (
//                    <p className="text-text-secondary text-center">No posts found!</p>
//                  )}
//                    {dataStories?.status === 200 && postsData4.length > 0 ? (
//                        <div>
//                   <h2>Stories</h2>
//                           <div className="flex flex-col gap-y-3 w-full">
//                             <div className="flex flex-wrap w-full gap-3">
//                               {postsData4.map((item) => (

//                                 <div
//                                   className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
//                                   key={item.id}
//                                   onClick={() =>
//                                     onSelectStories({
//                                       storieid: item.id,
//                                       media: item.media_url,
//                                       mediaType: item.media_type,
//                                     })
//                                   }
//                                 >
//                                   {stories?.find((p) => p.storieid === item.id) && (
//                                    <CheckCircle
//                                       fill="white"
//                                       stroke="black"
//                                       className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
//                                     />
//                                   )}
//                              {item?.media_type?.toLowerCase() === "video" ? (
//                     <video
//                      src={item.media_url}
//                       className={cn(
//                         "hover:opacity-75 transition duration-100 w-full h-full object-cover",
//                         stories?.find((p) => p.storieid === item.id) && "opacity-75"
//                       )}
//                       controls
//                     />
//                   ) : (
//                     <Image
//                       fill
//                       sizes="100vw"
//                       src={item?.media_url}
//                       alt="post image"
//                       className={cn(
//                         "hover:opacity-75 transition duration-100",
//                         stories?.find((p) => p?.storieid === item.id) && "opacity-75"
//                       )}
//                     />
//                   )}

//                                 </div>
//                             ))}
//                           </div>

//                           <Button
//                             onClick={mutateStories}
//                            disabled={stories.length === 0}
//                             className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
//                             >
//                               <Loader state={isPendingStories}>Attach Stories</Loader>
//                             </Button>
//                           </div>
//                           </div>
//                         ) : (
//                           <p className="text-text-secondary text-center">No stories found!</p>
//                         )}

//       <div className={styles.addPostLink}>
//         {cardPosts.map((item, index) => (
//           <PostLinkCard
//             key={index}
//             item={item}
//             handleCardClick={handleCardClick}
//             isSelected={selectedCard && selectedCard.id === item.id}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AddPostLink;
//   const cardPosts = [
//     ...postsData?.map(post => ({
//       id: post.id,
//       desc: post.caption || '',
//       createdAt: post.timestamp,
//       img: post.media_url,
//       img1: '/educational/educational2.png',
//       img2: '/educational/educational3.png',
//       linked: false,
//     })),
//     // …any static/fallback items here…
//   ];

"use client"
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import MainTitlePages from '../mainTitlePages/MainTitlePages';
import styles from './addPostLink.module.css';
import FilterPostLink from './filterPostLink/FilterPostLink';
import PostLinkCard from './postLinkCard/PostLinkCard';
import { useQueryAutomationAds, useQueryAutomationPosts, useQueryAutomationReels, useQueryAutomationStories } from '@/hooks/user-queries';
import { CheckCircle } from 'lucide-react';
import { useAutomationAds, useAutomationPosts, useAutomationReels, useAutomationStories } from '@/hooks/use-automations';
import { cn } from '@/lib/utils';
import Loader from '../global/loader';
import { Button } from '../ui/button';
import Image from 'next/image';

const AddPostLink = ({ id, product }) => {
  const router = useRouter();
  const divNumber = router.query?.div;

  const [selectedCards, setSelectedCards] = useState([]);
  const [state, setState] = useState('all');

  useEffect(() => {
    if (divNumber) {
      const stored = JSON.parse(localStorage.getItem(`selectedCard${divNumber}`));
       setSelectedCard(stored || []);
      // setSelectedCard(stored || null);
    }
  }, [divNumber]);

  // const handleCardClick = (card) => {
  //   if (selectedCard?.id === card.id) {
  //     setSelectedCard([]);
  //     console.log('card',card)
  //     divNumber && localStorage.removeItem(`selectedCard${divNumber}`);
  //   } else {
  //     setSelectedCard(card);
  //     divNumber && localStorage.setItem(`selectedCard${divNumber}`, JSON.stringify(card));
  //   }
  // };
const handleCardClick = (card) => {
  setSelectedCards(prev => {
    if (prev.includes(card.id)) {
      // remove it
      return prev.filter(id => id !== card.id);
    } else {
      // add it
      return [...prev, card.id];
    }
  });

  // optionally persist to localStorage:
  if (divNumber) {
    const key = `selectedCards${divNumber}`;
    const next = prev.includes(card.id)
      ? selectedCards.filter(id => id !== card.id)
      : [...selectedCards, card.id];
    localStorage.setItem(key, JSON.stringify(next));
  }
};

  const handleConfirm = () => router.back();

  // Fetch queries
  const { data: feedResponse } = useQueryAutomationPosts();
  const { data: adsResponse } = useQueryAutomationAds();
  const { data: reelsResponse } = useQueryAutomationReels();
  const { data: storiesResponse } = useQueryAutomationStories();

  // Automation hooks
  const { posts, onSelectPost, mutate: attachFeed, isPending: feeding } = useAutomationPosts(id);
  const { ads, onSelectAds, mutate: attachAds, isPending: ading } = useAutomationAds(id);
  const { reels, onSelectReel, mutate: attachReels, isPending: reeling } = useAutomationReels(id);
  const { stories, onSelectStories, mutate: attachStories, isPending: storying } = useAutomationStories(id);

  // Prepare data
  const feedData = feedResponse?.data || [];
  const adsData = adsResponse?.data?.data || [];
  const reelsData = reelsResponse?.data?.data || [];
  const storiesData = storiesResponse?.data?.data || [];

  const feedPosts = feedData.filter(item => item.media_product_type === 'FEED');
  const reelPosts = reelsData.filter(item => item.media_product_type === 'REELS');

  // Build cardPosts
  // const cardPosts = feedPosts.map(post => ({
  //   id: post.id,
  //   desc: post.caption || '',
  //   createdAt: post.timestamp,
  //   img: post.media_url,
  //   img1: '/educational/educational2.png',
  //   img2: '/educational/educational3.png',
  //   linked: false,
  // }));
  //   const cardAds = adsData.map(post => ({
  //   id: post.id,
  //   desc: post.caption || '',
  //   createdAt: post.timestamp,
  //   img: post.media_url,
  //   img1: '/educational/educational2.png',
  //   img2: '/educational/educational3.png',
  //   linked: false,
  // }));


  console.log("botros",product.data.ads)
  return (
    <div className={styles.parentAddPostLink}>
      <div className={styles.headerAddPostLink}>
        <MainTitlePages title="add product" />
        <button onClick={handleConfirm}>save</button>
      </div>

      <FilterPostLink state={state} setState={setState} />

      {/* Feed Section */}
      {/* {feedResponse?.status === 200 && feedPosts.length > 0 ? (
        <div className="flex flex-col gap-y-3 w-full">
          <div className="flex flex-wrap w-full gap-3">
            {feedPosts.map(post => (
              <div
                key={post.id}
                className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
                onClick={() => onSelectPost({ postid: post.id, media: post.media_url, mediaType: post.media_type, caption: post.caption || '' })}
              >
                {posts.some(p => p.postid === post.id) && (
                  <CheckCircle className="absolute inset-0 m-auto" fill="white" stroke="black" />
                )}
                {post.media_type.toLowerCase() === 'video' ? (
                  <video src={post.media_url} controls className={cn('hover:opacity-75 transition w-full h-full object-cover', posts.some(p => p.postid === post.id) && 'opacity-75')} />
                ) : (
                  <Image fill sizes="100vw" src={post.media_url} alt="post" className={cn('hover:opacity-75 transition', posts.some(p => p.postid === post.id) && 'opacity-75')} />
                )}
              </div>
            ))}
          </div>
          <Button onClick={attachFeed} disabled={posts.length === 0} className="bg-gradient-to-br w-full from-[#3352CC] to-[#1C2D70] font-medium text-white">
            <Loader state={feeding}>Attach Post</Loader>
          </Button>
        </div>
      ) : (
        <p className="text-text-secondary text-center">No posts found!</p>
      )} */}

      {/* Ads Section */}
      {/* {adsResponse?.status === 200 && adsData.length > 0 ? (
        <div>
          <h2>Ads</h2>
          <div className="flex flex-wrap w-full gap-3">
            {adsData.map(ad => (
              <div
                key={ad.creativeId}
                className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
                onClick={() => onSelectAds({ adId: ad.creativeId, media: ad.image, mediaType: 'IMAGE', caption: ad.adName })}
              >
                {ads.some(a => a.adId === ad.creativeId) && <CheckCircle className="absolute inset-0 m-auto" fill="white" stroke="black" />}
                {ad.media_type === 'video' ? (
                  <video src={ad.media_url} controls className={cn('hover:opacity-75 transition w-full h-full object-cover', ads.some(a => a.adId === ad.creativeId) && 'opacity-75')} />
                ) : (
                  <Image fill sizes="100vw" src={ad.image} alt="ad" className={cn('hover:opacity-75 transition', ads.some(a => a.adId === ad.creativeId) && 'opacity-75')} />
                )}
              </div>
            ))}
          </div>
          <Button onClick={attachAds} disabled={ads.length === 0} className="bg-gradient-to-br w-full from-[#3352CC] to-[#1C2D70] font-medium text-white">
            <Loader state={ading}>Attach Ad</Loader>
          </Button>
        </div>
      ) : (
        <p className="text-text-secondary text-center">No ads found!</p>
      )} */}

      {/* Reels Section */}
      {/* {reelsResponse?.status === 200 && reelPosts.length > 0 ? (
        <div>
          <h2>Reels</h2>
          <div className="flex flex-wrap w-full gap-3">
            {reelPosts.map(item => (
              <div
                key={item.id}
                className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
                onClick={() => onSelectReel({ reelid: item.id, media: item.media_url, mediaType: item.media_type, caption: item.message })}
              >
                {reels.some(r => r.reelid === item.id) && <CheckCircle className="absolute inset-0 m-auto" fill="white" stroke="black" />}
                {item.media_type.toLowerCase() === 'video' ? (
                  <video src={item.media_url} controls className={cn('hover:opacity-75 transition w-full h-full object-cover', reels.some(r => r.reelid === item.id) && 'opacity-75')} />
                ) : (
                  <Image fill sizes="100vw" src={item.media_url} alt="reel" className={cn('hover:opacity-75 transition', reels.some(r => r.reelid === item.id) && 'opacity-75')} />
                )}
              </div>
            ))}
          </div>
          <Button onClick={attachReels} disabled={reels.length === 0} className="bg-gradient-to-br w-full from-[#3352CC] to-[#1C2D70] font-medium text-white">
            <Loader state={reeling}>Attach Reel</Loader>
          </Button>
        </div>
      ) : (
        <p className="text-text-secondary text-center">No reels found!</p>
      )} */}

      {/* Stories Section */}
      {/* {storiesResponse?.status === 200 && storiesData.length > 0 ? (
        <div>
          <h2>Stories</h2>
          <div className="flex flex-wrap w-full gap-3">
            {storiesData.map(item => (
              <div
                key={item.id}
                className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
                onClick={() => onSelectStories({ storieid: item.id, media: item.media_url, mediaType: item.media_type })}
              >
                {stories.some(s => s.storieid === item.id) && <CheckCircle className="absolute inset-0 m-auto" fill="white" stroke="black" />}
                {item.media_type.toLowerCase() === 'video' ? (
                  <video src={item.media_url} controls className={cn('hover:opacity-75 transition w-full h-full object-cover', stories.some(s => s.storieid === item.id) && 'opacity-75')} />
                ) : (
                  <Image fill sizes="100vw" src={item.media_url} alt="story" className={cn('hover:opacity-75 transition', stories.some(s => s.storieid === item.id) && 'opacity-75')} />
                )}
              </div>
            ))}
          </div>
          <Button onClick={attachStories} disabled={stories.length === 0} className="bg-gradient-to-br w-full from-[#3352CC] to-[#1C2D70] font-medium text-white">
            <Loader state={storying}>Attach Story</Loader>
          </Button>
        </div>
      ) : (
        <p className="text-text-secondary text-center">No stories found!</p>
      )} */}

      {/* Selection Carousel */}
      <div className={styles.addPostLink}>
        {state === 'all' && (
          <>
        {feedPosts.map(item => (
          <PostLinkCard
            key={item.id}
            item={item}
            handleCardClick={handleCardClick}
            onSelect={()=> onSelectPost({
                postid: item.id,
                caption: item.caption || "",
                media: item.media_url,
                mediaType: item.media_type,
            })}
              mutate={attachFeed}
                  // isSelected={posts.some(p => p.postid === item.id)}
              // isSelected={posts.filter(p => p.postid === item.id)}
              // isSelected={product?.data?.posts.includes(item.id)}
              isSelected={product?.data?.posts.some(p => p.postid === item.id)}
              isPending={feeding}
              // isSelected={selectedCards.includes(item.id)}
              // posts={posts}
            // isSelected={selectedCard?.id === item.id}
          />
        ))}
        {reelPosts.map(item => (
          <PostLinkCard
            key={item.id}
            item={item}
            handleCardClick={handleCardClick}
            onSelect={()=> onSelectReel({
                     reelid: item.id,
                     media: item.media_url,
                     mediaType: item.media_type,
                     caption: item.message,
                   })}
            mutate={attachReels}
            // isSelected={selectedCards.includes(item.id)}
            isSelected={product?.data?.reels.some(p => p.reelid === item.id)}
            isPending={reeling}
            // isSelected={selectedCard?.id === item.id}
          />
        ))}
        {storiesData.map(item => (
          <PostLinkCard
            key={item.id}
            item={item}
            handleCardClick={handleCardClick}
            onSelect={()=> onSelectStories({
                     storieid: item.id,
                     media: item.media_url,
                     mediaType: item.media_type,
                   })}
            mutate={attachStories}
            // isSelected={selectedCards.includes(item.id)}
            // isSelected={stories.filter((p) => p.storieid === item.id)}
            isSelected={product?.data?.stories.some(p => p.storieid === item.id)}
            isPending={storying}
            // isSelected={selectedCard?.id === item.id}
          />
        ))}
        {adsData.map(item => (
          <PostLinkCard
            key={item.creativeId}
            item={item}
            handleCardClick={handleCardClick}
            onSelect={()=> onSelectAds({
             adId: item.creativeId,
             caption: item.adName,
             media: item.image,
             mediaType: 'IMAGE',
           })}
            mutate={attachAds}
            // isSelected={selectedCards.includes(item.id)}
            isSelected={product?.data?.ads.some(p => p.adId === item.creativeId)}
            isPending={ading}
            // isSelected={selectedCard?.id === item.creativeId}
          />
        ))}
        </>
      )}
        {state === 'ads' && (
        <>
        {adsData.map(item => (
          <PostLinkCard
            key={item.creativeId}
            item={item}
            handleCardClick={handleCardClick}
            onSelect={onSelectAds}
            isSelected={ads.filter((p) => p.adId === item.id)}
            isPending={ading}

            // isSelected={selectedCards.includes(item.id)}
          />
        ))}
        </>
      )}
      {state === 'reels' && (
        <>
        {reelPosts.map(item => (
          <PostLinkCard
            key={item.id}
            item={item}
            handleCardClick={handleCardClick}
            onSelect={onSelectReel}
            isSelected={reels.some((p) => p.reelid === item.id)}
            isPending={reeling}
            // isSelected={selectedCards.includes(item.id)}
          />
        ))}
        </>
      )}
      {state === 'posts' && (
        <>
        {feedPosts.map(item => (
          <PostLinkCard
            key={item.id}
            item={item}
            handleCardClick={handleCardClick}
            onSelect={onSelectReel}
            isSelected={posts.some((p) => p.postid === item.id)}
            isPending={feeding}
            // isSelected={selectedCards.includes(item.id)}
          />
        ))}
        </>
      )}
      {state === 'stories' && (
        <>
        {storiesData.map(item => (
          <PostLinkCard
            key={item.id}
            item={item}
            handleCardClick={handleCardClick}
            onSelect={onSelectReel}
            isSelected={stories.filter((p) => p.storieid === item.id)}
            isPending={storying}
            // isSelected={selectedCards.includes(item.id)}
          />
        ))}
        </>
      )}
      </div>
    </div>
  );
};

export default AddPostLink;

// // const cardPosts = [
// //   ...postsData?.map(post => ({
// //       id: post.id,
// //       desc: post.caption || '',
// //       createdAt: post.timestamp,
// //       // type: 'FEED',
// //       img: post.media_url,
// //       img1: '/educational/educational2.png',
// //       img2: '/educational/educational3.png',
// //       // mediaType: post.media_type,
// //       linked: false,
// //     })),

// //   // {
// //   //   id: 1,
// //   //   desc: 'Lorem',
// //   //   createdAt: '11/12/2024',
// //   //   img: '/educational/educational1.png',
// //   //   img
// //   //   timestamp
// //   //   // img1: '/educational/educational2.png',
// //   //   // img2: '/educational/educational3.png',
// //   //   linked: false,
// //   // },
// //   // {
// //   //   id: 2,
// //   //   desc: ' text..',
// //   //   createdAt: '11/12/2024',
// //   //   img: '/educational/educational1.png',
// //   //   img1: '/educational/educational2.png',
// //   //   img2: '/educational/educational3.png',
// //   //   linked: false,
// //   // },
// //   // {
// //   //   id: 3,
// //   //   desc: 'the printing',
// //   //   createdAt: '11/12/2024',
// //   //   img: '/educational/educational1.png',
// //   //   img1: '/educational/educational2.png',
// //   //   img2: '/educational/educational3.png',
// //   //   linked: false,
// //   // },
// //   // {
// //   //   id: 4,
// //   //   desc: 'Ipsum',
// //   //   createdAt: '11/12/2024',
// //   //   img: '/educational/educational1.png',
// //   //   img1: '/educational/educational2.png',
// //   //   img2: '/educational/educational3.png',
// //   //   linked: false,
// //   // },
// //   // {
// //   //   id: 5,
// //   //   desc: 'dummy',
// //   //   createdAt: '11/12/2024',
// //   //   img: '/educational/educational1.png',
// //   //   img1: '/educational/educational2.png',
// //   //   img2: '/educational/educational3.png',
// //   //   linked: false,
// //   // },
// //   // {
// //   //   id: 6,
// //   //   desc: 'simply',
// //   //   createdAt: '11/12/2024',
// //   //   img: '/educational/educational1.png',
// //   //   img1: '/educational/educational2.png',
// //   //   img2: '/educational/educational3.png',
// //   //   linked: false,
// //   // },
// // ];