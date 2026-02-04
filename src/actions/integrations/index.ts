'use server'

import { redirect } from 'next/navigation'
import { onCurrentUser } from '../user'
import {  createIntegration, getIntegration } from './queries'
import { generateFacebookTokens, generateTokens } from '@/lib/fetch'
import axios from 'axios'




// }

export const onOAuth = async (strategy: 'FACEBOOK'|'INSTAGRAM') => {
  if (strategy === 'FACEBOOK') {
    return redirect(process.env.FACEBOOK_OAUTH_URL as string)
  }
  if (strategy === 'INSTAGRAM') {
        return redirect(process.env.INSTAGRAM_EMBEDDED_OAUTH_URL as string)
  }
}

// export const onIntegrateFacebook = async (code: string) => {
//   const user = await onCurrentUser();

//   try {
//     const integration = await getIntegrationFac(user.id);
// console.log(integration,'ldldd')
// console.log(code,'code')
//     if (integration && integration.integrations.length === 0) {
//       const token = await generateFacebookTokens(code);
//       console.log(token);

//       if (token) {
//         // 1️⃣ جلب بيانات الصفحة المرتبطة بالحساب
//         const pages = await axios.get(
//           `${process.env.FACEBOOK_BASE_URL}/me/accounts?access_token=${token.access_token}`
//         );

//         if (pages.data.data.length === 0) {
//           console.log("🔴 لا توجد صفحات متصلة بهذا الحساب.");
//           return { status: 400, error: "No connected pages." };
//         }

//         const page = pages.data.data[0]; // اختيار أول صفحة (يمكنك تحسينها لاحقًا)
//         const pageAccessToken = page.access_token;
//         const pageId = page.id;

//         // 2️⃣ جلب معرف إنستغرام للأعمال المرتبط بهذه الصفحة
//         const instagramData = await axios.get(
//           `${process.env.FACEBOOK_BASE_URL}/${pageId}?fields=instagram_business_account&access_token=${pageAccessToken}`
//         );

//         const instagramId = instagramData.data.instagram_business_account?.id || null;

//         // 3️⃣ حفظ البيانات في قاعدة البيانات
//         const today = new Date();
//         const expire_date = today.setDate(today.getDate() + 60);
//         const create = await createIntegrationFac(
//           user.id,
//           pageId,
//           pageAccessToken,
//           new Date(expire_date),
//           instagramId
//         );

//         return { status: 200, data: create };
//       }

//       console.log("🔴 401");
//       return { status: 401 };
//     }

//     console.log("🔴 404");
//     return { status: 404 };
//   } catch (error) {
//     console.log("🔴 500", error);
//     return { status: 500 };
//   }
// };


export const onIntegrateInstagram = async (code: string) => {
  const user = await onCurrentUser()

  try {
    const integration = await getIntegration(user.id,'INSTAGRAM')

    if (integration && integration.integrations.length === 0) {
      const token = await generateTokens(code)
      console.log(token)

      if (token) {
        const insta_id = await axios.get(
          `${process.env.INSTAGRAM_BASE_URL}/me?fields=user_id&access_token=${token.access_token}`
        )

        const today = new Date()
        const expire_date = today.setDate(today.getDate() + 60)
        const create = await createIntegration(
          user.id,
          token.access_token,
          new Date(expire_date),
          insta_id.data.user_id,
          'INSTAGRAM'
        )
        return { status: 200, data: create }
      }
      console.log('🔴 401')
      return { status: 401 }
    }
    console.log('🔴 404')
    return { status: 404 }
  } catch (error) {
    console.log('🔴 500', error)
    return { status: 500 }
  }
}

export const onIntegrateFacebook = async (code: string) => {
  const user = await onCurrentUser();

  try {
    const integration = await getIntegration(user.id,'FACEBOOK');

    if (integration && integration.integrations.length === 0) {
      const token = await generateFacebookTokens(code);
      console.log("✅ Token:", token);

      if (token) {
        // ✅ 1. جلب معرف المستخدم (Facebook ID)
        const fbResponse = await axios.get(
          `${process.env.FACEBOOK_BASE_URL}/me?fields=id,name&access_token=${token.access_token}`
        );
        const fbId = fbResponse.data.id;
        console.log("✅ Facebook ID:", fbId);

        // ✅ 2. جلب قائمة الصفحات المرتبطة بالحساب
        const pagesResponse = await axios.get(
          `${process.env.FACEBOOK_BASE_URL}/me/accounts?access_token=${token.access_token}`
        );

        // التحقق من وجود صفحات
        if (!pagesResponse.data.data.length) {
          console.log("🔴 لا توجد صفحات متصلة بهذا الحساب.");
          return { status: 400, error: "No connected pages." };
        }

        // ✅ 3. اختيار أول صفحة (يمكنك تحسينها لاختيار صفحة معينة لاحقًا)
        const page = pagesResponse.data.data[0];
        const pageId = page.id;
        const pageAccessToken = page.access_token;
        console.log("✅ Page ID:", pageId);
        console.log("✅ page Access Token:", pageAccessToken);


        // ✅ 4. جلب معرف Instagram Business المرتبط بالصفحة
        // const instagramResponse = await axios.get(
        //   `${process.env.FACEBOOK_BASE_URL}/${pageId}?fields=instagram_business_account&access_token=${pageAccessToken}`
        // );
        const instagramResponse = await axios.get(
          `${process.env.FACEBOOK_BASE_URL}/${pageId}?fields=instagram_business_account&access_token=${pageAccessToken}`
        );
        const instagramId = instagramResponse.data.instagram_business_account?.id || null;
        console.log("✅ Instagram Business ID:", instagramId);


        // ✅ 5. حفظ البيانات في قاعدة البيانات
        const today = new Date();
        const expire_date = today.setDate(today.getDate() + 60);
        const create = await createIntegration(
          user.id,
          token.access_token,
          new Date(expire_date),
          fbId,
          'FACEBOOK'
        );

        return { status: 200, data: create };
      }
    }

    console.log("🔴 404");
    return { status: 404 };
  } catch (error) {
    console.log("🔴 500", error);
    return { status: 500 };
  }
};



// / export const onIntegrateFacebook = async (code: string) => {
  //   const user = await onCurrentUser();

  //   try {
  //     const integration = await getIntegrationFac(user.id);
  // console.log(integration,'ldldd')
  // console.log(code,'code')
  //     if (integration && integration.integrations.length === 0) {
  //       const token = await generateFacebookTokens(code);
  //       console.log(token);

  //       if (token) {
  //         // 1️⃣ جلب بيانات الصفحة المرتبطة بالحساب
  //         const pages = await axios.get(
  //           `${process.env.FACEBOOK_BASE_URL}/me/accounts?access_token=${token.access_token}`
  //         );

  //         if (pages.data.data.length === 0) {
  //           console.log("🔴 لا توجد صفحات متصلة بهذا الحساب.");
  //           return { status: 400, error: "No connected pages." };
  //         }

  //         const page = pages.data.data[0]; // اختيار أول صفحة (يمكنك تحسينها لاحقًا)
  //         const pageAccessToken = page.access_token;
  //         const pageId = page.id;

  //         // 2️⃣ جلب معرف إنستغرام للأعمال المرتبط بهذه الصفحة
  //         const instagramData = await axios.get(
  //           `${process.env.FACEBOOK_BASE_URL}/${pageId}?fields=instagram_business_account&access_token=${pageAccessToken}`
  //         );

  //         const instagramId = instagramData.data.instagram_business_account?.id || null;

  //         // 3️⃣ حفظ البيانات في قاعدة البيانات
  //         const today = new Date();
  //         const expire_date = today.setDate(today.getDate() + 60);
  //         const create = await createIntegrationFac(
  //           user.id,
  //           pageId,
  //           pageAccessToken,
  //           new Date(expire_date),
  //           instagramId
  //         );

  //         return { status: 200, data: create };
  //       }

  //       console.log("🔴 401");
  //       return { status: 401 };
  //     }

  //     console.log("🔴 404");
  //     return { status: 404 };
  //   } catch (error) {
  //     console.log("🔴 500", error);
  //     return { status: 500 };
  //   }
  // };




// export const onOAuthInstagram = (strategy: 'INSTAGRAM' | 'FACEBOOK') => {
//   if (strategy === 'INSTAGRAM') {
//     return redirect(process.env.INSTAGRAM_EMBEDDED_OAUTH_URL as string)
//   }
//   if (strategy === 'FACEBOOK') {
//     return redirect(process.env.FACEBOOK_OAUTH_URL as string)
//   }
// }


// export const onOAuth = (strategy: 'INSTAGRAM'    | 'FACEBOOK') => {
//   if (strategy === 'INSTAGRAM') {
//     return redirect(process.env.INSTAGRAM_EMBEDDED_OAUTH_URL as string)
//   }
//   if (strategy === 'FACEBOOK') {
//     return redirect(process.env.FACEBOOK_OAUTH_URL as string)
//   }
// }







  // export const onIntegrateInstagram = async (code: string) => {
  //   const user = await onCurrentUser();

  //   try {
  //     const integration = await getIntegration(user.id, 'INSTAGRAM');
  //     if (integration && integration.integrations.length === 0) {
  //       const token = await generateTokens(code);
  //       console.log(token);

  //       if (token) {
  //         const instaResponse = await axios.get(
  //           `${process.env.INSTAGRAM_BASE_URL}/me?fields=user_id&access_token=${token.access_token}`
  //         );

  //         const today = new Date();
  //         const expire_date = today.setDate(today.getDate() + 60);
  //         const create = await createIntegration(
  //           user.id,
  //           token.access_token,
  //           new Date(expire_date),
  //           instaResponse.data.user_id,
  //           'INSTAGRAM'
  //         );
  //         return { status: 200, data: create };
  //       }
  //       console.log('🔴 401');
  //       return { status: 401 };
  //     }
  //     console.log('🔴 404');
  //     return { status: 404 };
  //   } catch (error) {
  //     console.log('🔴 500', error);
  //     return { status: 500 };
  //   }
  // };



// export const onIntegrateFacebook = async (code: string) => {
//   const user = await onCurrentUser();

//   try {
//     const integration = await getIntegration(user.id, 'FACEBOOK');
//     if (integration && integration.integrations.length === 0) {
//       const token = await generateFacebookTokens(code);
//       console.log(token);

//       if (token) {
//         const fbResponse = await axios.get(
//           `https://graph.facebook.com/v17.0/me?fields=id,name&access_token=${token.access_token}`
//         );

//         const today = new Date();
//         const expire_date = today.setDate(today.getDate() + 60);
//         const create = await createIntegration(
//           user.id,
//           token.access_token,
//           new Date(expire_date),
//           fbResponse.data.id,
//           'FACEBOOK'
//         );
//         return { status: 200, data: create };
//       }
//       console.log('🔴 401');
//       return { status: 401 };
//     }
//     console.log('🔴 404');
//     return { status: 404 };
//   } catch (error) {
//     console.log('🔴 500', error);
//     return { status: 500 };
//   }
// };


// export async function generateFacebookTokens(code: string) {
//   const params = new URLSearchParams({
//     client_id: process.env.FACEBOOK_APP_ID!,
//     client_secret: process.env.FACEBOOK_APP_SECRET!,
//     redirect_uri: process.env.FACEBOOK_REDIRECT_URI!, // Must match your Facebook OAuth settings
//     code,
//   });

//   const response = await axios.get(
//     `https://graph.facebook.com/v17.0/oauth/access_token?${params.toString()}`
//   );

//   // Expected response format:
//   // { access_token: "...", token_type: "bearer", expires_in: 5184000 }
//   return response.data;
// }





// export async function generateFacebookTokens(code: string) {
//   const params = new URLSearchParams({
//     client_id: process.env.FACEBOOK_APP_ID!,
//     client_secret: process.env.FACEBOOK_APP_SECRET!,
//     redirect_uri: process.env.FACEBOOK_REDIRECT_URI!, // نفس الـ redirect_uri الذي استخدمته عند طلب الكود
//     code,
//   })

//   // استدعاء نقطة النهاية لفيسبوك للحصول على Access Token
//   const response = await axios.get(
//     `https://graph.facebook.com/v17.0/oauth/access_token?${params.toString()}`
//   )

//   // تكون الاستجابة عادةً بشكل:
//   // {
//   //   "access_token": "....",
//   //   "token_type": "bearer",
//   //   "expires_in": 5184000
//   // }
//   return response.data // { access_token, token_type, expires_in }
// }