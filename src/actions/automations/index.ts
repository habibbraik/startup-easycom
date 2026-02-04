'use server'

import axios from 'axios'
import { onCurrentUser } from '../user'
import { findUser } from '../user/queries'
import {
  addAds,
  addKeyWord,
  addListener,
  addPost,
  addReel,
  addStorie,
  addTrigger,
  createAutomation,
  createAutomation2,
  createProductAu,
  deleteKeywordQuery,
  findAutomation,
  findproductAu,
  getAutomations,
  getProductsAu,
  updateAutomation,
} from './queries'
import { db } from '@/lib/db'

export const createAutomations = async (productId: string,id?: string) => {

  try {
    const create = await createAutomation(productId, id)
    if (create) return { status: 200, data: 'Automation created', res: create }

    return { status: 404, data: 'Oops! something went wrong' }
  } catch (error) {
    console.log(error)
    return { status: 500, data: 'Internal server error' }
  }
}

export const createAutomations2 = async (id?: string) => {
  const user = await onCurrentUser()
  try {
    const create = await createAutomation2(user.id,id)
    if (create) return { status: 200, data: 'Automation created', res: create }

    return { status: 404, data: 'Oops! something went wrong' }
  } catch (error) {
    console.log(error)
    return { status: 500, data: 'Internal server error' }
  }
}
export const createProductsAu = async (id?: string) => {
  const user = await onCurrentUser()
  try {

    const create = await createProductAu(user.id, id)
    if (create) return { status: 200, data: 'Product created', res: create }

    return { status: 404, data: 'Oops! something went wrong' }
  } catch (error) {
    return { status: 500, data: 'Internal server error' }
  }
}

export const getAllAutomations = async () => {
  const user = await onCurrentUser()
  try {
    const automations = await getAutomations(user.id)
    if (automations) return { status: 200, data: automations.automations }
    return { status: 404, data: [] }
  } catch (error) {
    return { status: 500, data: [] }
  }
}


export const getAllProductsAu = async () => {
  const user = await onCurrentUser()
  try {
    const products = await getProductsAu(user.id)
    if (products) return { status: 200, data: products.productAu }
    return { status: 404, data: [] }
  } catch (error) {
    return { status: 500, data: [] }
  }
}

export const getAutomationInfo = async (id: string) => {
  await onCurrentUser()
  try {
    const automation = await findAutomation(id)
    if (automation) return { status: 200, data: automation }

    return { status: 404 }
  } catch (error) {
    return { status: 500 }
  }
}

export const getProductAu = async (id: string) => {
  await onCurrentUser()
  try {
    const productAu = await findproductAu(id)
    if (productAu) return { status: 200, data: productAu }

    return { status: 404 }
  } catch (error) {
    return { status: 500 }
  }
}
export const updateAutomationName = async (
  automationId: string,
  data: {
    name?: string
    active?: boolean
    automation?: string
  }
) => {
  await onCurrentUser()
  try {
    const update = await updateAutomation(automationId, data)
    if (update) {
      return { status: 200, data: 'Automation successfully updated' }
    }
    return { status: 404, data: 'Oops! could not find automation' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}

export const saveListener = async (
  automationId: string,
  listener: 'SMARTAI' | 'MESSAGE',
  prompt: string,
  reply?: string
) => {
  await onCurrentUser()
  try {
    const create = await addListener(automationId, listener, prompt, reply)
    if (create) return { status: 200, data: 'Listener created' }
    return { status: 404, data: 'Cant save listener' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}

export const saveTrigger = async (automationId: string, trigger: string[]) => {
  await onCurrentUser()
  try {
    const create = await addTrigger(automationId, trigger)
    if (create) return { status: 200, data: 'Trigger saved' }
    return { status: 404, data: 'Cannot save trigger' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}

export const saveKeyword = async (automationId: string, keyword: string) => {
  await onCurrentUser()
  try {
    console.log(automationId,keyword)
    const create = await addKeyWord(automationId, keyword)

    if (create) return { status: 200, data: 'Keyword added successfully' }

    return { status: 404, data: 'Cannot add this keyword' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}

export const deleteKeyword = async (id: string) => {
  await onCurrentUser()
  try {
    const deleted = await deleteKeywordQuery(id)
    if (deleted)
      return {
        status: 200,
        data: 'Keyword deleted',
      }
    return { status: 404, data: 'Keyword not found' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}


async function enrichPostsWithReactions(posts: any[], token: string) {

  const postsWithReactions = await Promise.all(
    posts?.map(async (post) => {
      try {
        const res = await axios.get(
          `https://graph.instagram.com/${post.id}`,
          {
            params: {
              fields: "like_count,comments_count",
              access_token: token,
            },
          }
        );
        return {
          ...post,
          like_count: res.data.like_count,
          comments_count: res.data.comments_count,
        };
      } catch (err) {
        console.error(`Failed to fetch reactions for ${post.id}`, err);
        // في حال الخطأ نعيد المنشور الأصلي مع قيم صفرية
        return {
          ...post,
          like_count: 0,
          comments_count: 0,
        };
      }
    })
  );

  return postsWithReactions;
}

export const getProfilePosts = async () => {
  const user = await onCurrentUser()
  if (!user?.id) throw new Error("User not authenticated");
  try {
    const profile = await findUser(user.id)


const postsRes3 = await axios.get(
  `${process.env.INSTAGRAM_BASE_URL}/me/media?fields=id,caption,like_count,comments_count,media_product_type,media_url,media_type,timestamp&limit=10&access_token=${profile?.integrations[0].token}`
)

if (!postsRes3.data || !postsRes3.data.data) {
      throw new Error('No posts found.');
    }






    const posts = postsRes3.data.data

const enriched = await enrichPostsWithReactions(posts, profile?.integrations[0].token!);


console.log(enriched)

return { status: 200, data:posts };
} catch (error) {
  console.error('🔴 server side Error in getting posts:', error);
  return { status: 500, error };
}
}



export const getProfilePosts2 = async () => {
  const user = await onCurrentUser();
  if (!user?.id) throw new Error("User not authenticated");
  try {
    const profile = await findUser(user.id)
    // … كود جلب البروفايل والمنشورات …
  const postsRes2 = await axios.get(
    `https://graph.facebook.com/v22.0/act_${1366753207607347}/ads?fields=id,name,adset_id,creative,status,effective_status
    &filtering=[{"field":"effective_status","operator":"IN","value":["PAUSED","ARCHIVED","DELETED"]}]
    &access_token=${profile?.integrations[1].token}`)

const postsRes = await axios.get(
  `https://graph.facebook.com/v22.0/${profile?.integrations[1].facebookId}/posts`,
  {
    params: {
      fields: 'id,message,created_time,full_picture,permalink_url',
      access_token: profile?.integrations[1].token, // استخدم توكن الصفحة هنا
    },
  }
);

  if (!postsRes.data || !postsRes.data.data) {
    throw new Error('No posts found.');
  }  if (!postsRes2.data || !postsRes2.data.data) {
    throw new Error('No posts found.');
  }
  const posts2 = postsRes.data
  const posts = postsRes2.data
  const ads = postsRes2.data.data;
  const pageTokenRes = await axios.get(
    `https://graph.facebook.com/v22.0/me/accounts`,
    {
      params: {
        access_token: `${profile?.integrations[1].token}`, // توكن المستخدم الطويل
      },
    }
  );


  if (!pageTokenRes.data.data || pageTokenRes.data.data.length === 0) {
    throw new Error('No pages found for this user.');
  }

  const page = pageTokenRes.data.data[0]; // جلب أول صفحة كمثال

  if (!page.access_token) {
    throw new Error('No access token found for the page.');
  }

  const pageAccessToken = page.access_token;
// 2. جلب الصور المرتبطة بكل Creative

const age = await axios.get(
  `https://graph.facebook.com/v22.0/act_${1366753207607347}/insights?level=ad&fields=impressions,clicks,spend&breakdowns=age,gender&filtering=[{"field":"ad.effective_status","operator":"IN","value":["PAUSED","ARCHIVED","DELETED"]}]&date_preset=maximum&access_token=${pageAccessToken}`)
// const postsRes = res.data.data;

if (!age.data || !age.data.data) {
  throw new Error('No posts found.');
}
const Age = age.data
const creativesWithImages = await Promise.all(
  ads.map(async (ad) => {
    const creativeId = ad.creative?.id;
    if (!creativeId) return null;

    // Fetch the ad creative to get the object_story_id
    const creativeRes = await axios.get(
      `https://graph.facebook.com/v22.0/${creativeId}`,
      {
        params: {
          fields: 'object_story_id',
          access_token: profile?.integrations[1].token,
        },
      }
    );

    const objectStoryId = creativeRes.data?.object_story_id;
    if (!objectStoryId) return null;

    // Fetch the post details to get the image
    const postRes = await axios.get(
      `https://graph.facebook.com/v22.0/${objectStoryId}`,
      {
        params: {
          fields: 'message,created_time,full_picture,permalink_url',
          access_token: pageAccessToken,
        },
      }
    );

    const today = new Date().toISOString().slice(0, 10);





const reactionsRes = await axios.get(
`https://graph.facebook.com/v22.0/${objectStoryId}/reactions?summary=total_count&access_token=${pageAccessToken}`
);

const shareRes = await axios.get(
  `https://graph.facebook.com/v22.0/${objectStoryId}`, {
    params: {
      fields: 'shares',
      access_token: pageAccessToken,
    },
  }
);
const commentsRes = await axios.get(
  `https://graph.facebook.com/v22.0/${objectStoryId}/comments`,
  {
    params: {
      summary: true,
      limit: 0,
      access_token: pageAccessToken,
    },
  }
);
console.log(objectStoryId,creativeId)
const res = await axios.get(
  `https://graph.facebook.com/v22.0/23862295680490290/insights?fields=spend&date_preset=maximum&access_token=${profile?.integrations[1].token}`);


console.log("raw insights response:", res.data);
const data = res.data.data as { spend: string }[];

if (!Array.isArray(data) || data.length === 0) {
  console.warn("⚠️ No spend data for", today);
  return 0;
}

const spend = parseFloat(data[0].spend);
console.log(`💰 Spend for ${today}:`, spend);
const exchangeRate = 132.44;
const spendDZD = spend * exchangeRate;
const totalComments = commentsRes.data.summary?.total_count || 0;
const totalShares = shareRes.data.shares?.count || 0;


const totalReactions = reactionsRes.data.summary.total_count;
const created_time = postRes.data.created_time

    const image = postRes.data?.full_picture || null;

    return {
      adId: ad.id,
      adName: ad.name,
      creativeId,
      image,
 totalReactions,
 totalShares,
 totalComments,
 spendDZD,
 Age,
 created_time
    };
  })
);
console.log(creativesWithImages,'hello')
type Payload = {
  data: typeof creativesWithImages;
};

const creativesWithImages2: Payload = {
  data: creativesWithImages,
};


return { status: 200, data:creativesWithImages2};
} catch (error) {
  console.error('🔴 server side Error in getting posts:', error);
  return { status: 500, error };
}
};


export const getAge = async () => {

  const user = await onCurrentUser()

  if (!user?.id) throw new Error("User not authenticated");

  const profile = await findUser(user.id)

  try{
  const pageTokenRes = await axios.get(
    `https://graph.facebook.com/v22.0/me/accounts`,
    {
      params: {
        access_token: `${profile?.integrations[1].token}`, // توكن المستخدم الطويل
      },
    }
  );


  if (!pageTokenRes.data.data || pageTokenRes.data.data.length === 0) {
    throw new Error('No pages found for this user.');
  }

  const page = pageTokenRes.data.data[0]; // جلب أول صفحة كمثال

  if (!page.access_token) {
    throw new Error('No access token found for the page.');
  }

  const pageAccessToken = page.access_token;
  const postsRes = await axios.get(
    `https://graph.facebook.com/v22.0/act_${1366753207607347}/insights?level=ad&fields=impressions,clicks,spend&breakdowns=age,gender&filtering=[{"field":"ad.effective_status","operator":"IN","value":["PAUSED","ARCHIVED","DELETED"]}]&date_preset=maximum&access_token=${pageAccessToken}`)
  // const postsRes = res.data.data;

  if (!postsRes.data || !postsRes.data.data) {
    throw new Error('No posts found.');
  }
  const posts = postsRes.data
  // console.log(posts,"posts")
  console.log(posts,"posts")
  return posts
  } catch (error) {
    console.log('🔴 server side Error in getting posts ', error)
    return { status: 500 }
}
}

export const getProfileReels = async () => {
  const user = await onCurrentUser()
  try {
    const profile = await findUser(user.id)
    const reels = await fetch(
      `${process.env.INSTAGRAM_BASE_URL}/me/media?fields=id,caption,media_url,media_product_type,media_type,timestamp&limit=10&access_token=${profile?.integrations[0].token}`
    )

    // console.log(reels)
    const parsed = await reels.json()
    const enriched = await enrichPostsWithReactions(parsed.data, profile?.integrations[0].token!);
    console.log(enriched)
    if (parsed) return { status: 200, data: parsed }
    console.log('🔴 Error in getting posts')
    return { status: 404 }
  } catch (error) {
    console.log('🔴 server side Error in getting posts ', error)
    return { status: 500 }
  }
}

export const getProfileStories = async () => {
  const user = await onCurrentUser()
  try {

    const profile = await findUser(user.id)
    console.log(profile?.integrations[1].token)
    const stories2= await axios.get(
      `https://graph.facebook.com/v22.0/${141038015757224}`,
      {
        params: {
          fields: 'instagram_business_account',
          access_token: profile?.integrations[1].token
        }
      }
    )

     const instagram_business_account2 = stories2.data.instagram_business_account.id

    const stories = await axios.get(
      `https://graph.facebook.com/v22.0/${instagram_business_account2}/stories`,
      {
        params: {
          fields: 'id,media_type,media_url,thumbnail_url,timestamp',
          access_token: profile?.integrations[1].token
        }
      }
    );

    console.log(stories,'parsed')

      return { status: 200, data:stories.data }

  } catch (error) {
    console.log('🔴 server side Error in getting stories ', error)
    return { status: 500 }
  }
}

export const saveReels = async (
  automationId: string,
  reels: {
    reelid: string
    media: string
    mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM"
    caption?: string
  }[]
) => {
  await onCurrentUser()
  try {
    const create = await addReel(automationId, reels)

    if (create) return { status: 200, data: 'Reels attached' }

    return { status: 404, data: 'Automation not found' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}

export const saveStories = async (
  automationId: string,
  stories: {
    storieid: string
    media: string
    mediaType:  "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM"
  }[]
) => {
  await onCurrentUser()
  try {
    const create = await addStorie(automationId, stories)

    if (create) return { status: 200, data: 'Reels attached' }

    return { status: 404, data: 'Automation not found' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}

export const savePosts = async (
  automationId: string,
  posts: {
    postid: string
    media: string
    mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  }[]
) => {
  await onCurrentUser()
  try {
    const create = await addPost(automationId, posts)

    if (create) return { status: 200, data: 'Posts attached' }

    return { status: 404, data: 'Automation not found' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}


export const saveAds = async (
  automationId: string,
  ads: {
    adId: string
    caption?: string
    media: string
    mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  }[]
) => {
  await onCurrentUser()
  try {
    const create = await addAds(automationId, ads)

    if (create) return { status: 200, data: 'Posts attached' }

    return { status: 404, data: 'Automation not found' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}

export const activateAutomation = async (id: string, state: boolean) => {
  await onCurrentUser()
  try {
    const update = await updateAutomation(id, { active: state })
    if (update)
      return {
        status: 200,
        data: `Automation ${state ? 'activated' : 'disabled'}`,
      }
    return { status: 404, data: 'Automation not found' }
  } catch (error) {
    return { status: 500, data: 'Oops! something went wrong' }
  }
}
