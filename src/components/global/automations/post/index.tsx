import { useAutomationAds, useAutomationPosts, useAutomationReels, useAutomationStories,  } from '@/hooks/use-automations'
import { useQueryAutomationAds, useQueryAutomationPosts, useQueryAutomationReels, useQueryAutomationStories, } from '@/hooks/user-queries'
import React from 'react'
import TriggerButton from '../trigger-button'
import { InstagramPostProps } from '@/types/posts.type'
import { CheckCircle } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import Loader from '../../loader'

type Props = {
  id: string
}

const PostButton = ({ id }: Props) => {
  const { data } = useQueryAutomationPosts()
  const { data:dataAds} = useQueryAutomationAds()
  const { data:dataReel} = useQueryAutomationReels()
  const { data:dataStories} = useQueryAutomationStories()

  const { posts, onSelectPost, mutate, isPending } = useAutomationPosts(id)
  const { reels, onSelectReel, mutate:mutateReel, isPending:isPendingReel } = useAutomationReels(id)
  const { ads, onSelectAds, mutate:mutateAds, isPending:isPendingAds } = useAutomationAds(id)
  const { stories, onSelectStories, mutate:mutateStories, isPending:isPendingStories } = useAutomationStories(id)

  console.log(data,'posts')
console.log(dataAds,'postsAds')
console.log(dataReel,'dataReel')
console.log(dataStories,'dataStories')

const posts2 = data?.data || []
const postsData2 = dataAds?.data?.data || []
const reels2 = dataReel?.data?.data || []
const postsData4 = dataStories?.data?.data || []
const postsData3 = reels2?.filter(item => item?.media_product_type === 'REELS');
const postsData = posts2?.filter(item => item?.media_product_type === 'FEED');
// console.log('feed',data?.data?.data)


  return (
    <>
<TriggerButton label="Attach a post">

  {data?.status === 200 && postsData.length > 0 ? (

<div className="flex flex-col gap-y-3 w-full">
       <div className="flex flex-wrap w-full gap-3">
         {postsData.map((post) => (
           <div
             className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
             key={post.id}
             onClick={() =>
               onSelectPost({
                 postid: post.id,
                
                 media: post.media_url,
                 mediaType: post.media_type,

               })
             }
           >
             {posts.find((p) => p.postid === post.id) && (
               <CheckCircle
                 fill="white"
                 stroke="black"
                 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
               />
             )}

             {post?.media_type?.toLowerCase() === "video" ? (
               <video
                 src={post.media_url}
                 className={cn(
                   "hover:opacity-75 transition duration-100 w-full h-full object-cover",
                   posts.find((p) => p.postid === post.id) && "opacity-75"
                 )}
                 controls
               />
             ) : (
               <Image
                 fill
                 sizes="100vw"
                 src={post.media_url}
                 alt="post image"
                 className={cn(
                   "hover:opacity-75 transition duration-100",
                   posts.find((p) => p.postid === post.id) && "opacity-75"
                 )}
               />
             )}
           </div>
         ))}
       </div>

       <Button
         onClick={mutate}
         disabled={posts.length === 0}
         className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
       >
         <Loader state={isPending}>Attach Post</Loader>
       </Button>
     </div>
    ) : (
    <p className="text-text-secondary text-center">No posts found!</p>
  )}

</TriggerButton>
<TriggerButton label="Attach a ads">
{dataAds?.status === 200 && postsData2.length > 0 ? (
    <div>
  <h2>ads</h2>
     <div className="flex flex-wrap w-full gap-3">
     {postsData2.map((item) => (

       <div
         className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
         key={item.id}
         onClick={() =>
           onSelectAds({
             adId: item.creativeId,
             media: item.image,
             mediaType: 'IMAGE',
             caption: item.adName,
           })
         }
       >
         {ads.find((p) => p.adId === item.creativeId) && (
           <CheckCircle
             fill="white"
             stroke="black"
             className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
           />
         )}
    {item?.media_type?.toLowerCase() === "video" ? (
<video
src={item.media_url}
className={cn(
"hover:opacity-75 transition duration-100 w-full h-full object-cover",
ads.find((p) => p.adId === item.creativeId) && "opacity-75"
)}
controls
/>
) : (
<Image
fill
sizes="100vw"
src={item.image}
alt="post image"
className={cn(
"hover:opacity-75 transition duration-100",
ads.find((p) => p.adId === item.creativeId) && "opacity-75"
)}
/>
)}

       </div>

     ))}
        <Button
        onClick={mutateAds}
        disabled={ads.length === 0}
        className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
      >
        <Loader state={isPendingAds}>Attach Add</Loader>
      </Button>
   </div>
   </div>
  ) : (
    <p className="text-text-secondary text-center">No posts found!</p>
  )}
</TriggerButton>
<TriggerButton label="Attach a reel">
     {dataReel?.status === 200 && postsData3.length > 0 ? (
      <div>
 <h2>Reels</h2>
         <div className="flex flex-col gap-y-3 w-full">
           <div className="flex flex-wrap w-full gap-3">
             {postsData3.map((item) => (

               <div
                 className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
                 key={item.id}
                 onClick={() =>
                   onSelectReel({
                     reelid: item.id,
                     media: item.media_url,
                     mediaType: item.media_type,
                     caption: item.message,
                   })
                 }
               >
                 {reels?.find((p) => p.reelid === item.id) && (
                  <CheckCircle
                     fill="white"
                     stroke="black"
                     className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
                   />
                 )}
            {item?.media_type?.toLowerCase() === "video" ? (
   <video
    src={item.media_url}
     className={cn(
       "hover:opacity-75 transition duration-100 w-full h-full object-cover",
       reels?.find((p) => p.reelid === item.id) && "opacity-75"
     )}
     controls
   />
 ) : (
   <Image
     fill
     sizes="100vw"
     src={item?.media_url}
     alt="post image"
     className={cn(
       "hover:opacity-75 transition duration-100",
       reels?.find((p) => p?.reelid === item.id) && "opacity-75"
     )}
   />
 )}

               </div>
           ))}
         </div>

         <Button
           onClick={mutateReel}
          disabled={reels.length === 0}
           className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
           >
             <Loader state={isPendingReel}>Attach Reel</Loader>
           </Button>
         </div>
         </div>
       ) : (
         <p className="text-text-secondary text-center">No posts found!</p>
       )}
</TriggerButton>
<TriggerButton label="Attach a stories">
     {dataStories?.status === 200 && postsData4.length > 0 ? (
      <div>
 <h2>Stories</h2>
         <div className="flex flex-col gap-y-3 w-full">
           <div className="flex flex-wrap w-full gap-3">
             {postsData4.map((item) => (

               <div
                 className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
                 key={item.id}
                 onClick={() =>
                   onSelectStories({
                     storieid: item.id,
                     media: item.media_url,
                     mediaType: item.media_type,
                   })
                 }
               >
                 {stories?.find((p) => p.storieid === item.id) && (
                  <CheckCircle
                     fill="white"
                     stroke="black"
                     className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
                   />
                 )}
            {item?.media_type?.toLowerCase() === "video" ? (
   <video
    src={item.media_url}
     className={cn(
       "hover:opacity-75 transition duration-100 w-full h-full object-cover",
       stories?.find((p) => p.storieid === item.id) && "opacity-75"
     )}
     controls
   />
 ) : (
   <Image
     fill
     sizes="100vw"
     src={item?.media_url}
     alt="post image"
     className={cn(
       "hover:opacity-75 transition duration-100",
       stories?.find((p) => p?.storieid === item.id) && "opacity-75"
     )}
   />
 )}

               </div>
           ))}
         </div>

         <Button
           onClick={mutateStories}
          disabled={stories.length === 0}
           className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
           >
             <Loader state={isPendingStories}>Attach Stories</Loader>
           </Button>
         </div>
         </div>
       ) : (
         <p className="text-text-secondary text-center">No stories found!</p>
       )}
</TriggerButton>

</>
  )
}

export default PostButton


// import { useAutomationPosts,  } from '@/hooks/use-automations'
// import { useQueryAutomationPosts, } from '@/hooks/user-queries'
// import React from 'react'
// import TriggerButton from '../trigger-button'
// import { InstagramPostProps } from '@/types/posts.type'
// import { CheckCircle } from 'lucide-react'
// import Image from 'next/image'
// import { cn } from '@/lib/utils'
// import { Button } from '@/components/ui/button'
// import Loader from '../../loader'

// type Props = {
//   id: string
// }

// const PostButton = ({ id }: Props) => {
//   const { data } = useQueryAutomationPosts()
//   const { posts, onSelectPost, mutate, isPending } = useAutomationPosts(id)
//   // const { data } = useQueryAutomationReels()
//   // const { reels, onSelectPost, mutate, isPending } = useAutomationReels(id)
// console.log(data,'posts',posts)
//   return (
//     <TriggerButton label="Attach a post">
//       {data?.status === 200 ? (
//         <div className="flex flex-col gap-y-3 w-full">
//           {/* <div className="flex flex-wrap w-full gap-3">
//             {data?.data?.data?.map((post: InstagramPostProps) => (

//               <div
//                 className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
//                 key={post.id}
//                 onClick={() =>
//                   onSelectPost({
//                     postid: post.id,
//                     media: post.media_url,
//                     mediaType: post.media_type,
//                     caption: post.caption,
//                   })
//                 }
//               >
//                 {posts.find((p) => p.postid === post.id) && (
//                   <CheckCircle
//                     fill="white"
//                     stroke="black"
//                     className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
//                   />
//                 )}
//            {post.media_type.toLowerCase() === "video" ? (
//   <video
//     src={post.media_url}
//     className={cn(
//       "hover:opacity-75 transition duration-100 w-full h-full object-cover",
//       posts.find((p) => p.postid === post.id) && "opacity-75"
//     )}
//     controls
//   />
// ) : (
//   <Image
//     fill
//     sizes="100vw"
//     src={post.media_url}
//     alt="post image"
//     className={cn(
//       "hover:opacity-75 transition duration-100",
//       posts.find((p) => p.postid === post.id) && "opacity-75"
//     )}
//   />
// )}

//               </div>
//             ))}
//           </div> */}
//           {/*  */}
//           {/* created_time full_picture message permalink_url */}
//           <div className="flex flex-wrap w-full gap-3">
//             {data?.data.map((item) => (

//               <div
//                 className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
//                 key={item.id}
//                 onClick={() =>
//                   onSelectPost({
//                     postid: item.id,
//                     media: item.full_picture,
//                     mediaType: 'IMAGE',
//                     caption: item.message,
//                   })
//                 }
//               >
//                 {posts.find((p) => p.postid === item.id) && (
//                   <CheckCircle
//                     fill="white"
//                     stroke="black"
//                     className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
//                   />
//                 )}
//            {item?.media_type?.toLowerCase() === "video" ? (
//   <video
//     src={item.media_url}
//     className={cn(
//       "hover:opacity-75 transition duration-100 w-full h-full object-cover",
//       posts.find((p) => p.postid === item.id) && "opacity-75"
//     )}
//     controls
//   />
// ) : (
//   <Image
//     fill
//     sizes="100vw"
//     src={item.full_picture}
//     alt="post image"
//     className={cn(
//       "hover:opacity-75 transition duration-100",
//       posts.find((p) => p.postid === item.id) && "opacity-75"
//     )}
//   />
// )}

//               </div>
//             ))}
//           </div>

//           <Button
//             onClick={mutate}
//             disabled={posts.length === 0}
//             className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
//           >
//             <Loader state={isPending}>Attach Post</Loader>
//           </Button>
//         </div>
//       ) : (
//         <p className="text-text-secondary text-center">No posts found!</p>
//       )}
//     </TriggerButton>
//   )
// }

// export default PostButton

// &&


// import { useAutomationPosts,  } from '@/hooks/use-automations'
// import { useQueryAutomationPosts, } from '@/hooks/user-queries'
// import React from 'react'
// import TriggerButton from '../trigger-button'
// import { InstagramPostProps } from '@/types/posts.type'
// import { CheckCircle } from 'lucide-react'
// import Image from 'next/image'
// import { cn } from '@/lib/utils'
// import { Button } from '@/components/ui/button'
// import Loader from '../../loader'
// import { getProfilePosts } from '@/actions/automations'

// type Props = {
//   id: string
// }

// const PostButton = ({ id }: Props) => {
//   const { data } = useQueryAutomationPosts()
//   const { posts, onSelectPost, mutate, isPending } = useAutomationPosts(id)
//   // const posts2 = getProfilePosts()
//   // const { data } = useQueryAutomationReels()
//   // const { reels, onSelectPost, mutate, isPending } = useAutomationReels(id)
// console.log(data,'posts',posts,'posts')
//   return (
// <TriggerButton label="Attach a post">
//   {data?.status === 200 ? (
//     <div className="flex flex-col gap-y-3 w-full">
//       <div className="flex flex-wrap w-full gap-3">
//       {Array.isArray(data?.data) ? (
//   // data.data.map((post: InstagramPostProps) => (
//         data.data.map((post: any) => {
//         const imageUrl = post.creative?.object_story_spec?.link_data?.link || '';
//         // mediaType: post.media_type,
//         // media: post.media_url,
//         // caption: post.caption || "",
//         return(
//           <div
//             className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
//             key={post.id}
//             onClick={() =>
//               onSelectPost({
//                 postid: post.id,
//                 media: imageUrl,
//                 mediaType: 'IMAGE',
//                 caption: post.name || '',
//               })
//             }
//           >
//             {posts.find((p) => p.postid === post.id) && (
//               <CheckCircle
//                 fill="white"
//                 stroke="black"
//                 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
//               />
//             )}

//             {post.media_type.toLowerCase() === "video" ? (
//               <video
//                 src={post.media_url}
//                 className={cn(
//                   "hover:opacity-75 transition duration-100 w-full h-full object-cover",
//                   posts.find((p) => p.postid === post.id) && "opacity-75"
//                 )}
//                 controls
//               />
//             ) : (
//               <Image
//                 fill
//                 sizes="100vw"
//                 src={imageUrl}
//                 // src={post.media_url}
//                 alt="post image"
//                 className={cn(
//                   "hover:opacity-75 transition duration-100",
//                   posts.find((p) => p.postid === post.id) && "opacity-75"
//                 )}
//               />
//             )}
//           </div>
//         )
//       }
//         )) : (
//           <p className="text-text-secondary text-center">No posts found!</p>
//         )}
//       </div>

//       <Button
//         onClick={mutate}
//         disabled={posts.length === 0}
//         className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
//       >
//         <Loader state={isPending}>Attach Post</Loader>
//       </Button>
//     </div>
//   ) : (
//     <p className="text-text-secondary text-center">No posts found!</p>
//   )}
// </TriggerButton>

//   )
// }

// export default PostButton


// // import { useAutomationPosts,  } from '@/hooks/use-automations'
// // import { useQueryAutomationPosts, } from '@/hooks/user-queries'
// // import React from 'react'
// // import TriggerButton from '../trigger-button'
// // import { InstagramPostProps } from '@/types/posts.type'
// // import { CheckCircle } from 'lucide-react'
// // import Image from 'next/image'
// // import { cn } from '@/lib/utils'
// // import { Button } from '@/components/ui/button'
// // import Loader from '../../loader'

// // type Props = {
// //   id: string
// // }

// // const PostButton = ({ id }: Props) => {
// //   const { data } = useQueryAutomationPosts()
// //   const { posts, onSelectPost, mutate, isPending } = useAutomationPosts(id)
// //   // const { data } = useQueryAutomationReels()
// //   // const { reels, onSelectPost, mutate, isPending } = useAutomationReels(id)
// // console.log(data,'posts',posts)
// //   return (
// //     <TriggerButton label="Attach a post">
// //       {data?.status === 200 ? (
// //         <div className="flex flex-col gap-y-3 w-full">
// //           {/* <div className="flex flex-wrap w-full gap-3">
// //             {data?.data?.data?.map((post: InstagramPostProps) => (

// //               <div
// //                 className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
// //                 key={post.id}
// //                 onClick={() =>
// //                   onSelectPost({
// //                     postid: post.id,
// //                     media: post.media_url,
// //                     mediaType: post.media_type,
// //                     caption: post.caption,
// //                   })
// //                 }
// //               >
// //                 {posts.find((p) => p.postid === post.id) && (
// //                   <CheckCircle
// //                     fill="white"
// //                     stroke="black"
// //                     className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
// //                   />
// //                 )}
// //            {post.media_type.toLowerCase() === "video" ? (
// //   <video
// //     src={post.media_url}
// //     className={cn(
// //       "hover:opacity-75 transition duration-100 w-full h-full object-cover",
// //       posts.find((p) => p.postid === post.id) && "opacity-75"
// //     )}
// //     controls
// //   />
// // ) : (
// //   <Image
// //     fill
// //     sizes="100vw"
// //     src={post.media_url}
// //     alt="post image"
// //     className={cn(
// //       "hover:opacity-75 transition duration-100",
// //       posts.find((p) => p.postid === post.id) && "opacity-75"
// //     )}
// //   />
// // )}

// //               </div>
// //             ))}
// //           </div> */}
// //           {/*  */}
// //           {/* created_time full_picture message permalink_url */}
// //           <div className="flex flex-wrap w-full gap-3">
// //             {data?.data.map((item) => (

// //               <div
// //                 className="relative w-4/12 aspect-square rounded-lg cursor-pointer overflow-hidden"
// //                 key={item.id}
// //                 onClick={() =>
// //                   onSelectPost({
// //                     postid: item.id,
// //                     media: item.full_picture,
// //                     mediaType: 'IMAGE',
// //                     caption: item.message,
// //                   })
// //                 }
// //               >
// //                 {posts.find((p) => p.postid === item.id) && (
// //                   <CheckCircle
// //                     fill="white"
// //                     stroke="black"
// //                     className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
// //                   />
// //                 )}
// //            {item?.media_type?.toLowerCase() === "video" ? (
// //   <video
// //     src={item.media_url}
// //     className={cn(
// //       "hover:opacity-75 transition duration-100 w-full h-full object-cover",
// //       posts.find((p) => p.postid === item.id) && "opacity-75"
// //     )}
// //     controls
// //   />
// // ) : (
// //   <Image
// //     fill
// //     sizes="100vw"
// //     src={item.full_picture}
// //     alt="post image"
// //     className={cn(
// //       "hover:opacity-75 transition duration-100",
// //       posts.find((p) => p.postid === item.id) && "opacity-75"
// //     )}
// //   />
// // )}

// //               </div>
// //             ))}
// //           </div>

// //           <Button
// //             onClick={mutate}
// //             disabled={posts.length === 0}
// //             className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]"
// //           >
// //             <Loader state={isPending}>Attach Post</Loader>
// //           </Button>
// //         </div>
// //       ) : (
// //         <p className="text-text-secondary text-center">No posts found!</p>
// //       )}
// //     </TriggerButton>
// //   )
// // }

// // export default PostButton
