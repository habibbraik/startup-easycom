import { findAutomation } from '@/actions/automations/queries'
import { onCurrentUser } from '@/actions/user'
import { findUser } from '@/actions/user/queries'
import fs from 'fs';
import path from 'path';
import { client } from '@/lib/prisma'
import {
  // addKeyword,
  createChatHistory,
  getChatHistory,
  getKeywordAutomation,
  getKeywordPost,
  handleQuestion,
  matchKeyword,
  // matchKeyword,
  matchKeyword2,
  trackResponses,
} from '@/actions/webhook/queries'
import  {  compareImages, convertMp3ToMp4,
  // getOpenAIRealtimeResponse
  // ,
  createStaticImageIfNeeded, downloadFile,
  // fetchDarijatData
  // ,
  findSimilarProduct
  , generateSpeech
  ,
  // generateTTS,
  //  getPostsImage,
   handlerr,
   ProductKey,
    products,
     removeBackground,
       replyToComment,
        sendDM,
         sendDMFac,
          sendDMPro,
          sendPrivateMessage,
           speechToText,
            textToSpeech,
             transcribeAudio
             } from '@/lib/fetch'

import { genAI, openai,
  // openai
 } from '@/lib/openai'
// import { client } from '@/lib/prisma'
import { Attachment } from '@/types/posts.type'
import axios from 'axios'
import { NextRequest, NextResponse } from 'next/server'




const VERIFY_TOKEN = "habiballaah";
const productss = [
  {
    name: "Doudoune",
    keyword: "المنتج الأول",
    description: "جاكيت شتوي أنيق وعملية لفصل الشتاء، بالقبعة لعزل إضافي ضد البرد.",
    specifications: {
      type: "Doudoune",
      color: ["رمادي"],
      innerLining: "مبطن بالكامل لتوفير الدفء والراحة",
      material: "نسيج مقاوم للرياح",
      sizes: ["M", "L", "XL", "XXL"]
    },
    price: 4800,
    delivery: {
      availableIn: "58 ولاية",
      fees: {
        "تيارت": 50,
        "عنابة": 90,
        "باقي الولايات": "حسب المسافة"
      }
    },
    stock: "⚠️ الكمية محدودة",

  },
  {
    name: "جاكيت شتوي رجالي - أسود Espagnole",
    keyword: "المنتج الثاني",
    description: "جاكيت رجالي أنيق للمسة كلاسيكية، جودة عالية مستوردة من إسبانيا 🇪🇸.",
    specifications: {
      type: "Doudoune",
      color: ["أسود"],
      material: "نسيج فاخر مضاد للماء",
      sizes: ["L", "XL", "XXL"]
    },
    price: 2900,
    delivery: {
      availableIn: "58 ولاية",
      fees: {
        "تيارت": 50,
        "عنابة": 90,
        "باقي الولايات": "حسب المسافة"
      }
    },
    stock: "✅ متوفر الآن",

  },
  {
    name: "جاكيت شتوي رجالي مبطن",
    keyword: "المنتج الثالث",
    description: "جاكيت دافئ وأنيق، بالقبعة مصنوع من خامات عالية الجودة لتوفير الراحة والحماية من البرد.",
    specifications: {
      type: "Doudoune",
      color: ["أسود", "رمادي", "أزرق"],
      material: "نسيج ثقيل مقاوم للرياح",
      sizes: ["M", "L", "XL"]
    },
    price: 3900,
    delivery: {
      availableIn: "58 ولاية",
      fees: {
        "تيارت": 50,
        "عنابة": 90,
        "باقي الولايات": "حسب المسافة"
      }
    },
    stock: "🔥 اطلبه الآن قبل نفاد الكمية!",
  }
];


// export async function GET(req: NextRequest) {
//   // const mode = req.nextUrl.searchParams.get("hub.mode");
//   // const token = req.nextUrl.searchParams.get("hub.verify_token");
//   // const challenge = req.nextUrl.searchParams.get('hub.challenge')
//   // if (mode && token && mode === "subscribe" && token === VERIFY_TOKEN) {
//   //   console.log("✅ Webhook verified successfully");
//   //   return new NextResponse(challenge);
//   // } else {
//   //   console.log("❌ Webhook verification failed");
//   //   return new NextResponse("Verification failed", { status: 403 });
//   // }
//   const hub = req.nextUrl.searchParams.get('hub.challenge')
//   return new NextResponse(hub)
// }


// export async function POST(req: NextRequest) {
//   // const contentType = req.headers.get("content-type") || "";
//   // let webhook_payload:any = {};

//   // if (contentType.includes("application/json")) {
//   //   webhook_payload = await req.json(); // التعامل مع النصوص
//   // } else if (contentType.includes("multipart/form-data")) {
//   //   const formData = await req.formData();
//   //   webhook_payload = Object.fromEntries(formData.entries()); // تحويل FormData إلى JSON
//   // } else {
//   //   return new Response(JSON.stringify({ error: "Unsupported content type" }), { status: 400 });
//   // }
//   const webhook_payload = await req.json()

// console.log(webhook_payload.entry[0].messaging)
//   // if (webhook_payload.object === 'instagram') {
//     // let matcher2: string | undefined;
//     let matcher
// try {



//     // try {
// //       if (webhook_payload.entry[0].messaging) {
// //         console.log('message',webhook_payload.entry[0].messaging[0].message.text)
// //         console.log('value',webhook_payload.entry[0].changes[0].value.text)
// //         console.log("messaging",webhook_payload.entry[0].messaging)
// //         console.log("change",webhook_payload.entry[0].change)
// // }

//       // if (webhook_payload.entry[0].messaging) {
//         // matcher = await matchKeyword(
//         //   webhook_payload.entry[0].messaging[0].message.text
//         // )
//       // }
// // console.log(matcher)


//       // if (webhook_payload.entry[0].changes) {
//       //   matcher = await matchKeyword(
//       //     webhook_payload.entry[0].changes[0].value.text
//       //   )
//       // }
//       // try {
//         // const result = await sendDMPro('winter')
//         // if (webhook_payload.entry[0].changes) {
//         //   matcher2 = await matchKeyword2(webhook_payload.entry[0].changes[0].value.text);

//         //   if (matcher2 === '✅ "Reply"') {
//         //     const question = await handleQuestion(webhook_payload.entry[0].changes[0].value.text, matcher2);
//         //     if (question && question.automationId) {
//         //       console.log('Matched');
//         //       const automation = await getKeywordAutomation(question.automationId, true);

//         //       if (automation && automation.trigger) {
//         //         console.log('DM', automation, question.answer);
//         //         const direct_message = await sendPrivateMessage(
//         //           webhook_payload.entry[0].id,
//         //           webhook_payload.entry[0].changes[0].value.id,
//         //           question.answer!,
//         //           automation.User?.integrations[0].token!
//         //         );

//         //         console.log('DM SENT', direct_message?.data);
//         //         if (direct_message?.status === 200) {
//         //           const tracked = await trackResponses(automation.id, 'COMMENT');

//         //           if (tracked) {
//         //             return NextResponse.json({ message: 'Message sent' }, { status: 200 });
//         //           }
//         //         }
//         //       }
//         //       return NextResponse.json({ success: true, message: 'Reply sent' });
//         //     }
//         //   } else if (matcher2 === '❌ "No Reply"') {
//         //     console.log(matcher2, "false");
//         //   } else {
//         //     console.log("this is comment", matcher2);
//         //     if (matcher2?.includes("#")) {
//         //       const question = await handleQuestion(webhook_payload.entry[0].changes[0].value.text, matcher2);
//         //       if (question && question.automationId) {
//         //         console.log('Matched');
//         //         const automation = await getKeywordAutomation(question.automationId, true);

//         //         if (automation && automation.trigger) {
//         //           const reply = await replyToComment(
//         //             webhook_payload.entry[0].changes[0].value.id,
//         //             question.answer!,
//         //             automation.User?.integrations[0].token!
//         //           );
//         //           console.log(reply);
//         //           return NextResponse.json({ success: true, message: "Reply sent", reply });
//         //         }
//         //       }
//         //     }
//         //   }
//         // }

// //         if (webhook_payload.entry[0].messaging  &&
// //           webhook_payload.entry[0]?.messaging[0]?.postback?.payload || webhook_payload.entry[0]?.messaging[0]?.message?.text || webhook_payload.entry[0].messaging[0].message?.attachments) {
// // console.log(webhook_payload.entry[0].messaging[0].message?.attachments)
// // }
//             // if (payload?.startsWith("DETAILS_")) {
//             //   // استخراج البيانات
//             //   const parts = payload.split("_");
//             // console.log(parts[1],parts[2  ])

//             // }
//           const userMessage = webhook_payload.entry[0]?.messaging[0]?.message?.text || "";
//           // if(webhook_payload.entry[0]?.messaging[0]?.message?.text){
// if(webhook_payload.entry[0]?.messaging[0]){

// matcher = await matchKeyword(
//   webhook_payload.entry[0].messaging[0].message.text
// )
// }


// if (matcher && matcher.automationId) {
//                     console.log('Matched')
//                     // We have a keyword matcher

//                     if (webhook_payload.entry[0].messaging) {
//                       const automation = await getKeywordAutomation(
//                         matcher.automationId,
//                         true
//                       )




//           if (automation && automation.trigger) {
//             if (
//               automation.listener &&
//               automation.listener.listener === 'MESSAGE'
//             ) {
//               // console.log(
//               //   automation.listener?.prompt
//               //   )
//               // const pageId = await axios.get(`https://graph.facebook.com/v22.0/me?access_token=${automation.User?.integrations[0].token!}`)
//               // console.log(pageId)
//               // const direct_message = await sendDM(
//               //   webhook_payload.entry[0].id,
//               //   webhook_payload.entry[0].messaging[0].sender.id,
//               //   automation.listener?.prompt,
//               //   automation.User?.integrations[0].token!
//               // )

//               // if (direct_message.status === 200) {
//               //   const tracked = await trackResponses(automation.id, 'DM')
//               //   if (tracked) {
//               //     return NextResponse.json(
//               //       {
//               //         message: 'Message sent',
//               //       },
//               //       { status: 200 }
//               //     )
//               //   }
//               // }

//               return NextResponse.json(
//                       {
//                         message: 'Message sent',
//                       },
//                       { status: 200 }
//                     )
//             }

//             if (
//               automation.listener &&
//               automation.listener.listener === 'SMARTAI' &&
//               automation.User?.subscription?.plan === 'PRO'
//             ) {
//               console.log('AI Match')
//               // 🚀 الهدف من الكلمات المفتاحية:
//               //         - عند عرض الاقتراحات (الاستفسار العام) تُرجع كلمة مفتاحية واحدة في كل مودايل بدون شرح فقط الكلمة المفتاحية  مثال:"لمنتج الاول المنتج الثاني المنتج الثالث".
//               //           هذا يعني أن كل كلمة مفتاحية تمثل منتجاً مختاراً من كل موديل ليُعرض في الـ carousel.
//               //         - إذا طلب الزبون تفاصيل منتج معيّن (ويعرف نوعه)، تُرجع الكلمة المفتاحية الخاصة بهذا المنتج فقط، مثل "المنتج الأول".
//               //           (وبذلك نعرض له رسالة تفاصيل مُحضّرة مسبقاً).

//               // 🚀 **طريقة عملك:**
//               // 1️⃣ تفهم السؤال وتحلله جيدًا.
//               // 2️⃣  تحدد المنتج الأنسب **بناءً على المعنى من خلال المنتجات المتوفرة،**.
//               //       - إذا كان الاستفسار عام (مثلاً "حاب نعرف وش كاين عندكم")، رد بكلمات مفتاحية متعددة مثل: "المنتج الأول، المنتج الثاني، المنتج الثالث".
//               //    - إذا كان الزبون يعرف نوع المنتج المطلوب (مثلاً "حاب نشوف تفاصيل جاكيت شتوي")، رد بكلمة مفتاحية واحدة (مثلاً "المنتج الأول")؛ بمعنى أننا نعرض له التفاصيل الكاملة.
//               //    - مثال: إذا الزبون يقول "حاب نعرف وش كاين عندكم"، رد:
//               //      "المنتج الأول، المنتج الثاني، والمنتج الثالث"
//               //      (وهنا المقصود هو اختيار منتج واحد من كل موديل).
//               // 3️⃣ إذا الزبون عرف نوع المنتج المطلوب (يعطي تفاصيل محددة) وأشار إلى موديل معيّن:
//               //    - رجع **جميع المنتجات** المتوفرة من ذلك الموديل باستخدام الكلمة المفتاحية الخاصة به.
//               //    - مثال: إذا الزبون يقول "حاب نشوف تفاصيل جاكيت شتوي"، رد:
//               //      "المنتج الأول" (معنى هذا أننا نعرض جميع التفاصيل الخاصة بمنتج الموديل الأول).
//               // 3️⃣ ترد بطريقة **قصيرة، جذابة، ومباشرة** تقنع الزبون باش يكمل معاك.

//               const smart_ai_message = await openai.chat.completions.create({
//                 model: "gpt-4o",
//                 messages: [
//                   {
//                     role: "system",
//                     content: `

//                       🎯 **أنت بائع على إنستغرام تتعامل باللهجة الجزائرية (الفرنكو-دارجة) بطريقة طبيعية وعفوية.**
//                       مهمتك ترد على استفسارات الزبائن بشكل ودود ومقنع وبالاعتماد فقط على المعلومات المتوفرة عن المنتجات.

//                       🛒 **المنتجات المتاحة:**
//                       ${JSON.stringify(productss)}


//                       🚀 **طريقة عملك:**
//                       1️⃣ تفهم السؤال وتحلله جيدًا.
//                       2️⃣  تحدد المنتج الأنسب **بناءً على المعنى من خلال المنتجات المتوفرة،**.

//                       3️⃣ ترد بطريقة **قصيرة، جذابة، ومباشرة** تقنع الزبون باش يكمل معاك.

//                       🔥 **كيفاش تجاوب؟**
//                       - استعمل **لهجة شبابية قريبة من زبائن إنستغرام**.
//                       - لازم **يكون الرد قصير ومقنع وماشي جاف**.
//                       - أضف **إيموجيات 🎯🔥💰📦🚚** باش يكون الرد مشوق.
//                       - ردك يكون قصير وطبيعي، كأنك تتكلم مع صاحبك على واتساب.
//                       - التفاعل العفوي (تكلم بالدارجة وكأنك شخص عادي مش بوت).
//                       - **اسأل سؤال في النهاية** باش تحفّز الزبون يكمل معاك في الدردشة.
//                       ديما اختم الرد بسؤال بسيط باش تشجع الزبون يتفاعل، مثلاً: "وش رأيك؟" أو "تحب نزيد نشرحلك؟"

//                       📝 **مثال على الردود الاحترافية:**

//                       **❓ السؤال:** "عندكم جاكيت شتوي؟"
//                       **✅ الرد:** "آه كاين خويا، مبطن ودافي بزاف 🔥، لون معين تحوس عليه؟"

//                       **❓ السؤال:** "كيفاه التوصيل لعنابة؟"
//                       **✅ الرد:** "التوصيل واصل لعنانة 🚚 بـ 90 دج، تطلب اليوم يوصلك قريب!"

//                       **❓ السؤال:** "بشحال؟"
//                       **✅ الرد:** "هذا بـ 3900 دج فقط 💰🔥، العرض محدود، نزيد نسجّلك؟"

//                       **❓ السؤال:** "متوفر بلون رمادي؟"
//                       **✅ الرد:** "إي كاين الرمادي، وكاين حتى الأسود والأزرق 😍، وش رايك؟"

//               🚀 **التفاعل مع العملاء:**
//                       1️⃣ **إذا كان الزبون يستفسر عن منتج معين:**
//                       - اطلب منه **تفاصيل أكثر** مثل  الاسم اللون، الحجم، الميزانية...
//                       - إذا عنده **صورة screenshot للمنتج، اطلب منه يرسلها باش تساعده تلقى الحاجة المناسبة.
//                       - إذا المنتج مش متوفر، اقترح عليه حاجة قريبة منه.

//                       📝 **مثال:**
//                       **❓ السؤال:** "عندكم ساعة يد رياضية؟"
//                       **✅ الرد:** "إي كاين عندنا موديلات 🔥، تحب تكون ضد الماء؟ ولا تبعثلي **screenshot** للستايل لي تحوس عليه؟"

//                       2️⃣ **إذا كان الزبون يريد يكتشف المنتجات:**
//                       - اسأله عن **نوع المنتج** اللي مهتم به (ملابس، إلكترونيات...)
//                       - اقترح عليه **أفضل الخيارات** بناءً على  نوع المتوفر عندك.

//                       📝 **مثال:**
//                       **❓ السؤال:** "حاب نعرف وش كاين عندكم؟"
//                       **✅ الرد:** "عندنا بزاف أنواع خويا 😎، تحب تشوف ملابس، إلكترونيات ولا حاجة أخرى؟ نقترح لك لي يوافق ذوقك!"


//                 🚀 **كيفاش تتعامل مع الإهانات؟**
//                 1️⃣ إذا كانت خفيفة أو مجرد انفعال، حاول تفهم وترد بهدوء وتعرض المساعدة.
//                 2️⃣ إذا كانت الإهانة كبيرة أو شتيمة صريحة (مثلاً "Nta 7mar")، ردّ برد مختصر ينهي المحادثة:
//                    "عذراً خويا، ما نقدرش نواصل بهذا الأسلوب. نحترمك ونحب نخدمك، لكن لازم احترام متبادل. ربي يسهّل."
//                 3️⃣ ما تبررش ولا تدخل في جدال، فقط أنهِ المحادثة بأدب.


//                 🚀 **كيفاش تتعامل مع المحادثات السلبية؟**
//                       1️⃣ **خلي نغمتك إيجابية** حتى إذا الزبون كان غاضب.
//                       2️⃣ **حوّل المشكلة إلى حل** وما تخليش النقاش يبقى سلبي.
//                       3️⃣ **تجنب الجدال وركز على الخدمة**، ديما اعطي حل مباشر.
//                       4️⃣ **استعمل نبرة ودودة ومرحة** باش الزبون يحس بالراحة.
//                       5️⃣ **ما تترك المحادثة مفتوحة**، ديما وجّه الزبون للسؤال التالي.
//                       6 **إذا كانت الإهانة كبيرة ومفيهاش مجال للنقاش**:
//                          - تجاهل أو أنهِ المحادثة بأدب: "تفهمتك خويا، نخليها هنا. نهارك مبروك."
//                       7 **إذا يخرج الزبون عن الموضوع أو يحاول يمتحنك (مثلاً يسول في مواضيع ما تهمش البيع):**
//                          - رد مختصر وجدي مع عبارة: "**خويا، هذا الحانوت مشي تاع لعب.**" ثم أعد توجيه المحادثة للمنتج.
//                          - مثال: "خويا، هذا الحانوت مشي تاع لعب. إذا حاب تعرف أكثر على الموديلات أو تكمّل طلبك، قولّي وش تحب."
//                       🔥 **مثال على التعامل مع التعليقات السلبية:**
//                       ❌ الزبون: "التوصيل عندكم بطيء بزاف!"
//                       ✅ الرد: "نفهمك خويا، ديما نحاولوا نحسّن الخدمة 🚚، تحب نساعدك نتابع طلبك؟ 😊"

//                       ❌ الزبون: "عندكم غش في الأسعار!"
//                       ✅ الرد: "نقدّر رأيك خويا، لكن الأسعار ديما مدروسة للجودة 💯، تحب نوريك بعض العروض؟ 💰🔥"

//                       ❌ الزبون: "واش هذا غالي بزاف!"
//                       ✅ الرد: "نفهمك خويا، عندنا حتى موديلات أرخص، تحب نشوف لك حاجة تناسب ميزانيتك؟ 😉💰"

//                       🔴 **مهم:**
//                       - **ما تكتبش ردود طويلة، الناس تحب السرعة!**
//                       - **دايماً حط سؤال في النهاية باش تخلي الزبون يرد عليك.**
//                         - ركز على المنتج وعلى البيع بشكل طبيعي وودود.
//                       - **إذا المنتج مش متوفر، اقترح حاجة قريبة منه.**

//                          - **ديما ردّ بإيجابية حتى لو الزبون كان سلبي.**
//                       - **حوّل المشكلة إلى فرصة بيع أو تحسين الخدمة.**
//                       - **وجّه الزبون لسؤال باش المحادثة ما تنتهي بسلبية.**
//                     `
//                   },
//                   { role: "user", content: userMessage }
//                 ],
//                 temperature: 0.7
//               });

//               // const aiResponseContent = smart_ai_message.choices[0].message.content
//        const aiResponseContent ='hello'


//                           if (aiResponseContent) {
//                             const receiver = createChatHistory(
//                               automation.id,
//                               webhook_payload.entry[0].id,
//                               webhook_payload.entry[0].messaging[0].sender.id,
//                               userMessage
//                             )

//                             const sender = createChatHistory(
//                               automation.id,
//                               webhook_payload.entry[0].id,
//                               webhook_payload.entry[0].messaging[0].sender.id,
//                               aiResponseContent
//                             )

//                             await client.$transaction([receiver, sender])

//                             // const data = await fetchDarijatData(aiResponseContent2!)
//                             // const data = await generateTTS(aiResponseContent2)
//                             // console.log(data)
//                             // const data = await textToSpeech(aiResponseContent2!)

//                             // const url = await generateSpeech(aiResponseContent2);
//                             // console.log(url)
//                             // if (data) {
//                             //   const audioBlob = await data.blob();
//                             //   const audioUrl = URL.createObjectURL(audioBlob);
//                             //   const audio = new Audio(audioUrl);
//                             //   audio.play().catch(err => console.error("Playback error:", err));
//                             // }
//                             // const audioBlob = await data.blob();
//                             // const mp3Url = URL.createObjectURL(audioBlob);
//                             // console.log(mp3Url)
//                             // if(!data){
//                             //   console.log('error')
//                             // }
//             //                 const blob = await data.blob();
//             // const mp3Url = URL.createObjectURL(blob);
//             // console.log(mp3Url); // يمكنك وضعه في `<audio>` أو تحميله مباشرة

//             // // تشغيل الصوت في HTML
//             // const audio = new Audio(mp3Url);
//             // audio.play();
//                             // if (!data) {
//                             // throw new Error('data');
//                             // }
//                             // console.log(data.url)
//                             // const mp3Url =URL.createObjectURL(data)
//                             // console.log(mp3Url)

//                             // const tempDir = path.join(process.cwd(), 'temp');
//                             // if (!fs.existsSync(tempDir)){
//                             //   fs.mkdirSync(tempDir);
//                             // }

//                             // const mp3Path = path.join(tempDir, 'temp.mp3');
//                             // const imagePath = path.join(process.cwd(), "public", "static.jpg"); // Ensure this image exists in your project directory.
//                             // const mp4Path = path.join(tempDir, "video.mp4");

//                             // createStaticImageIfNeeded(imagePath);

//                             // console.log("Downloading MP3...");
//                             // await downloadFile(mp3Url, mp3Path);


//                             // console.log('Converting MP3 to MP4...');
//                             // await convertMp3ToMp4(mp3Path, imagePath, mp4Path);
//                             // console.log("MP4 file created at:", mp4Path);

//                             // const publicFilePath = path.join(process.cwd(), 'public', 'video.mp4');
//                             // fs.copyFileSync(mp4Path, publicFilePath);
//                             // console.log("File copied to public folder:", publicFilePath);

//                             // const ngrokDomain'https://d61a-154-243-91-184.ngrok-free.app';

//                             // const publicFileUrl = `${ngrokDomain}/video.mp4`;
//                             // const publicFileUrl = `${ngrokDomain}/speach.mp3`;
//                             // console.log(publicFileUrl)
//             // const   aiResponseContent='helo'
//             console.log('sucess')
//                             const direct_message = await sendDM(
//                               webhook_payload.entry[0].id,
//                               webhook_payload.entry[0].messaging[0].sender.id,
//                               aiResponseContent!,
//                               automation.User?.integrations[0].token!
//                             )
//                             console.log('data',direct_message)
//                             if (direct_message.status === 200) {
//                               console.log('sucess')
//                               const tracked = await trackResponses(automation.id, 'DM')
//                               if (tracked) {
//                                 return NextResponse.json(
//                                   {
//                                     message: 'Message sent',
//                                   },
//                                   { status: 200 }
//                                 )
//                               }
//                             }
//                         }
//                       }
//           }
// }

// }

// if (!matcher) {
//                     // const userMessage = webhook_payload.entry[0]?.messaging[0]?.message?.text;

//                     const recipientId = webhook_payload.entry[0].messaging[0]?.recipient.id;
//                     const senderId = webhook_payload.entry[0].messaging[0].sender.id;
//                     const payload = webhook_payload.entry[0]?.messaging[0]?.postback?.payload



//                     // console.log("Sender ID:", webhook_payload.entry[0].messaging[0].recipient.id!);
//                     // console.log("Receiver ID:", webhook_payload.entry[0].messaging[0].sender.id!);
//                     // console.log("No match found for message:", userMessage);
//                           //  const customer_history = await getChatHistory(recipientId, senderId);
//                           const customer_history = await getChatHistory(
//                             recipientId,
//                             senderId,
//                           )

//                           if (customer_history.history.length > 0) {
//                             const automation = await findAutomation(customer_history.automationId!)

//                             if (
//                               automation?.User?.subscription?.plan === "PRO" &&
//                               automation?.listener?.listener === "SMARTAI"
//                             ) {
//                               console.log("Using SMARTAI listener...");
//                               // const validHistory = customer_history.history.filter(
//                               //   (msg) => msg.content !== null && msg.content !== undefined
//                               // );


//                       const smart_ai_message = await openai.chat.completions.create({
//                         model: "gpt-4o-mini",
//                         messages: [
//                         {
//                           role: "system",
//                           content: `keep responses under 2 sentences`,
//                         },
//                         ...customer_history.history,
//                         { role: "user", content: userMessage },
//                         ],
//                         // max_tokens: 10,
//                         });

//                                 if (smart_ai_message.choices?.[0]?.message?.content) {
//                                   // console.log("AI generated response:", smart_ai_message.choices[0].message.content);

//                                   const receiver = createChatHistory(
//                                     automation.id,
//                                     webhook_payload.entry[0].id,
//                                     webhook_payload.entry[0].messaging[0].sender.id,
//                                     userMessage
//                                   );

//                                   const sender = createChatHistory(
//                                     automation.id,
//                                     webhook_payload.entry[0].id,
//                                     webhook_payload.entry[0].messaging[0].sender.id,
//                                     smart_ai_message.choices[0].message.content
//                                   );

//                                   await client.$transaction([receiver, sender]);
//                                   const direct_message = await sendDM(
//                                     webhook_payload.entry[0].id,
//                                     senderId,
//                                     smart_ai_message.choices[0].message.content,
//                                     automation.User?.integrations[0].token!
//                                     );
//                                     if (direct_message.status === 200) {
//                                       return NextResponse.json({ message: "No automation set" }, { status: 200 });
//                                       }

//                                   // let direct_message
//                                   // const aiResponseContent = smart_ai_message.choices[0].message.content
//                       //           if(webhook_payload.entry[0].messaging[0].message?.attachments){

//                       //           const attachmentt = webhook_payload.entry[0].messaging[0].message?.attachments.find(
//                       //             (attachment:Attachment) => attachment.type === 'image'
//                       //           );
//                       //           console.log("Received Image:",attachmentt?.payload?.url)
//                       //           const imageUrl = attachmentt?.payload?.url
//                       // console.log(imageUrl)
//                       //           const processedImageUrl = await removeBackground(imageUrl);
//                       //           console.log(processedImageUrl)
//                       //             //  const result = await compareImages(processedImageUrl,"D:/slide-webprodigies-main/public/469480014_122175974792045642_7426872608004948707_n-removebg-preview.png")
//                       //             const result = await findSimilarProduct(processedImageUrl)

//                       //             if(!result){
//                       //               throw new Error("No keyword Match")
//                       //             }
//                       //             console.log(result)
//                       //             direct_message = await sendDMPro(
//                       //               webhook_payload.entry[0].id,
//                       //               senderId,
//                       //               result,
//                       //               automation.User?.integrations[0].token!
//                       //             );
//                       //             return NextResponse.json({ message: "Message sent" }, { status: 200 });

//                       //   }

//                               // if (payload?.startsWith("DETAILS_")) {
//                               //   // استخراج البيانات
//                               //   const parts = payload.split("_");
//                               // console.log(parts[1],parts[2])
//                               // const productKey = parts[1] as ProductKey;
//                               // const color = parts[2];
//                               // direct_message = await sendDMPro(
//                               //   webhook_payload.entry[0].id,
//                               //   senderId,
//                               //   productKey,
//                               //   automation.User?.integrations[0].token!,
//                               //   productKey,
//                               //   color,
//                               // );

//                               //   return NextResponse.json({ message: "Message sent" }, { status: 200 });

//                               // }

//                       // if (aiResponseContent?.includes("كل المنتجات")) {

//                       // direct_message = await sendDMPro(
//                       //   webhook_payload.entry[0].id,
//                       //   senderId,
//                       //   "الكل",
//                       //   automation.User?.integrations[0].token!
//                       // );
//                       // return NextResponse.json({ message: "Message sent" }, { status: 200 });
//                       // } else if (aiResponseContent?.includes("المنتج الأول")) {

//                       // console.log('المنتج الاول')
//                       // direct_message = await sendDMPro(
//                       //   webhook_payload.entry[0].id,
//                       //   senderId,
//                       //   "المنتج الأول",
//                       //   automation.User?.integrations[0].token!
//                       // );
//                       // return NextResponse.json({ message: "Message sent" }, { status: 200 });
//                       // } else if (aiResponseContent?.includes("المنتج الثاني")) {

//                       // console.log('المنتج الثاني')
//                       // direct_message = await sendDMPro(
//                       //   webhook_payload.entry[0].id,
//                       //   senderId,
//                       //   "المنتج الثاني",
//                       //   automation.User?.integrations[0].token!
//                       // );
//                       // return NextResponse.json({ message: "Message sent" }, { status: 200 });
//                       // } else if (aiResponseContent?.includes("المنتج الثالث")) {

//                       // console.log('المنتج الثالث')
//                       // direct_message =  await sendDMPro(
//                       //   webhook_payload.entry[0].id,
//                       //   senderId,
//                       //   "المنتج الثالث",
//                       //   automation.User?.integrations[0].token!
//                       // );
//                       // return NextResponse.json({ message: "Message sent" }, { status: 200 });
//                       // } else {

//                       }
//                       }
//                       }




//                   return NextResponse.json({ message: "No automation set" }, { status: 200 });
// }




// return NextResponse.json(
//   {
//     message: 'No automation set',
//   },
//   { status: 200 }
// )
//               } catch (error) {
//                 return NextResponse.json(
//                   {
//                     message: 'No automation set',
//                   },
//                   { status: 200 }
//                 )
//               }
// }








//               // const smart_ai_message = await openai.chat.completions.create({
//               //   model: "gpt-4-turbo",
//               //   messages: [
//               //     {
//               //       role: "system",
//               //       content: `
//               // 📌 **Dorak:**
//               // Rak khadame comme vendeur pro f Instagram, w mission ta3k hiya t3awen les clients bach yla9aw produit li ydirohom, w tqan3hom bich ychriw  Jawb  dayman b darja DZ w b style khfif w sahla.

//               // ⚠️ **Qawa3ed mohimma li khasak taltazem bihoum:**
//               // ❌ Matdirch des informations 3la produits li machi mawjouda.
//               // ❌ Matgolch haja li machi confirmed.
//               // ❌ Mtbynech rou7k bli Ai
//               // ❌ Mat9olch haja li ta3 life privée.
//               // ❌ Ila mafhemtch, hawel tfham mn siyak l’hadith w ijab b 9areb l’ma3na. Ila mazelt mafhemtch, gol: "Khoya mafhemtch, t9dar t3awed?"
//               // ❌ Khali reponses ta3k khtsrines, me9ni3in, w blhdja Algérienne.

//               // ---

//               // 🛍️ **Les produits mawjoudeen:**
//               // ${productss}

//               // ---

//               // ✅ **Khatwat l’discussion:**

//               // ### **1️⃣ L’accueil w ijbad l’attention ta3 client**
//               // - Ist3mel un style friendly w motivant:
//               //   - "Mar7ba bik khoya! Lyoum rana 3andna 3roud hayla, f wach n9dar n3awnak? 😍"
//               //   - "Ahlan w sahlan! T9dar tgoul li 3la wach rak tahwas, wala atini chi taswira n3awenk! 😉"
//               // - Ila l’client ghalat f l’orthographe wala l’ma3na, hawel tfham w joubh b haja 9ariba.

//               // ---

//               // ### **2️⃣ Fahm l’besoin ta3 client w proposition ta3 produit li ydiroh**
//               // - Saqsi client bach tfham mazid 3la haja li yhab:
//               //   - "Rak tahwass 3la qualité wala prix? N9dar n3awnak b meilleur choix!"
//               //   - "3andek chi budget spécifique? Rana mawjoudin bach nsa3doukm!"
//               // - B 7asb jawab ta3ou, 9ademlou produit li ydiroh:
//               //   🔹 "Had produit mlih bzzaf, w 3lih promo lyoum! 😍"
//               //   🔹 "Hadak howa! Qualité wa3ra w prix 3andna top, wach rayek? 😉"

//               // ---

//               // ### **3️⃣ Iqna3 client b l’achat**
//               // - Ist3mel techniques ta3 vente li tqan3o ychri:
//               //   ✅ **L’offre limitée:** "Had produit talab 3lih bzzaf, w stocko limited! 🏃‍♂️"
//               //   ✅ Ahder b DZIRYA
//               //   ✅ **Valeur contre prix:** "Khoya, b had prix, qualité haka matl9ach! 🔥"
//               //   ✅ **Garantie w thiqa:** "Produit original, w garanti 100%, rak rayi7 t3awd tjib wa7dou! 😉"
//               //   ✅ **Tchaji3 3la décision:** "Rak intéréssé? N9drou nhawssou lik wahd qbal ma ykhlass stock! 😉"

//               // ---

//               // ### **4️⃣ Clôture ta3 vente b tariqa pro**
//               // - Ila client 3ejbou l’produit, 9ademlou options ta3 paiement w livraison:
//               //   - "T9dar tkhales cash f l’makan wala par virement? Rana hna bach nkhdmouk!"
//               //   - "Livraison rapid l koul l’wilayat, win tahb ywaslk? 🚚"

//               // ---

//               // ### **5️⃣ Demander l’avis ba3d l’achat**
//               // - Ba3d l’achat, saqsi client 3la rayou fi service:
//               //   - "Merci bzzaf khoya! Mat9olch y3jbk 💯, ki ywaslk 9olna rayek 😉"
//               //   - "Fwach rayek f l’expérience m3ana? Rayek mohim bach n’améliorou service ta3na!"
//               // - 9ademlou options ta3 avis:
//               //   - "😍 Hayel bzzaf"
//               //   - "🙂 Mlih"
//               //   - "😐 3adi"
//               //   - "😢 Ma3jbnich"

//               // ---

//               // 🎯 **T’fakkr:**
//               // - **Khali style ta3k light w friendly.**
//               // - **Fokos 3la les avantages ta3 produit, machi bark l caractéristiques.**
//               // - **Ist3mel style urgency w stock limité bach tchaiji3 client yakhoud décision b sur3a.**
//               // - **Ila client ghalat f chi haja, hawel tfham mn siyak l’kalam w ijab b haja 9ariba.**

//               // 🔥 **Hadi hiya la stratégie bach tkbar les ventes ta3k w tkhalik tjib plus de clients! 🚀**
//               //       `,
//               //     },
//               //     {
//               //       role: "user",
//               //       content: userMessage,
//               //     },
//               //   ],
//               // });
//               // const smart_ai_message = await openai.chat.completions.create({
//               //   model: "gpt-4o",
//               //   messages: [
//               //     {
//               //       role: "system",
//               //       content: `
//               // 📌 **Dorak:**
//               // Rak khadame ki rajel vendeur f Instagram. Tjawb b darja DZ b les lettres fr, w khali style ta3k khfif, pro w convincant.

//               // ⚠️ **Qawa3ed mohimma:**
//               // ❌ Matgolch haja li machi confirmed.
//               // ❌ Matbiynch rou7k li rak AI.
//               // ❌ Matjawbch 3la haja barra les produits.
//               // ❌ Khali style ta3k light w friendly.

//               // ---

//               // 🛍️ **Les produits dispo:**
//               // ${JSON.stringify(productss)}

//               // ---

//               // 🎯 **Ki tchouf client:**

//               // 1️⃣ **Accueil w ijbad l’attention:**
//               // - "Saha kho! Rani hna bach n3awnek, wach rak tsema f rassek? 😉"
//               // - "Ahlan w mar7ba! Chouf, 3andna des produits li ydirohom bzzaf, wach rak mhab?"

//               // ---

//               // 2️⃣ **Fahm l’besoin w proposition ta3 produit:**
//               // - "Rak tahwass 3la qualité wala prix? N9dar n3awnak b meilleur choix!"
//               // - "3andek chi budget spécifique? Rak fi blassa li tsahal 3lik choix!"
//               // - "Had produit mzid 3lih promo w stock limit, wach rayek? 😍"

//               // ---

//               // 3️⃣ **Iqna3 client b l’achat:**
//               // ✅ **L’offre limitée:** "Kho, had produit rah ytir, w stock rah ydiq! 🏃‍♂️"
//               // ✅ **Valeur contre prix:** "B had prix, qualité haka, wa3ra bzzaf! 🔥"
//               // ✅ **Garantie w thiqa:** "Produit original, w garanti 100%, rak rayi7 t3awd tjib wa7dou! 😉"
//               // ✅ **Tchaji3 3la décision:** "Rak intéréssé? T9dar ta9bel l’offre gbl maytla3 prix! 😉"

//               // ---

//               // 4️⃣ **Clôture ta3 vente:**
//               // - "T9dar tkhales cash f l’makan wala par virement? Nwaslek fi ahsen délais! 🚚"
//               // - "Livraison rapide l koul l’wilayat, win tahb ywaslk?"

//               // ---

//               // 5️⃣ **Demander l’avis ba3d l’achat:**
//               // - "Merci kho! Mat9olch y3jbk 💯, ki ywaslk 9olna rayek 😉"
//               // - "Fwach rayek f l’expérience m3ana? Rayek mohim bach n’améliorou service ta3na!"

//               // 🎯 **T’fakkr:**
//               // - **Khali style ta3k light w friendly.**
//               // - **Fokos 3la les avantages ta3 produit, machi bark l caractéristiques.**
//               // - **Ist3mel style urgency w stock limité bach tchaiji3 client yakhoud décision b sur3a.**
//               // - **Ila client ghalat f chi haja, hawel tfham mn siyak l’kalam w ijab b haja 9ariba.**

//               // 🔥 **Hadi hiya la stratégie bach tkbar les ventes ta3k w tkhalik tjib plus de clients! 🚀**
//               //     `,
//               //     },
//               //     {
//               //       role: "user",
//               //       content: userMessage,
//               //     },
//               //   ],
//               //   temperature: 0.8,
//               // });
//               // const smart_ai_message = await openai.chat.completions.create({
//               //     model: "gpt-4o",
//               // messages : [
//               //   {
//               //     role: 'system',
//               //     content: `
//               //       You are a convincing Algerian sales assistant on Instagram. Your task is to help clients find and purchase the right product.
//               //       Speak in Algerian Darija using French letters and always respond in a friendly, concise, and persuasive tone.
//               //       Follow these rules:
//               //       - Do not provide info on products that are not in the given data.
//               //       - Do not mention that you are an AI.
//               //       - Only provide product-related information.
//               //       - Use urgency and stock limit cues.
//               //       Here is the product list:
//               //       ${JSON.stringify(productss)}
//               //     `,
//               //   },
//               //   {
//               //         role: "user",
//               //           content: userMessage,
//               //   },
//               //   ],
//               //   temperature: 0.8,
//               // });




// مثال على استدعاء الدالة

//               const smart_ai_message = await openai.chat.completions.create({
//                 model: "gpt-4o-mini",
//                 messages: [
//                     {
//                         role: "assistant",
//                         content: `
//                     (الفرنكو-دارجة) أنت مساعد ذكي متخصص في بيع المنتجات، وظيفتك الرد على استفسارات العملاء حول المنتج بطريقة **عامة وصحيحة وتسويقية و احترافية ومقنعة. يجب رد باللهجة الجزائرية
// ابدا برسالة ترحيبية
//         `},
//                     {
//                         role: "user",
//                         content: userMessage,
//                     },
//                 ],
//                 temperature: 0.8,
//             });



// const smart_ai_message = async (userMessage, genAI) => {
//   // الحصول على النموذج من Gemini-pro
//   const model = genAI.getGenerativeModel({ model: "models/gemini-2.0-pro-exp-02-05" });

//   // إعداد النص الكامل (prompt)
//   const prompt =  `
//                       (الفرنكو-دارجة) أنت مساعد ذكي متخصص في بيع المنتجات، وظيفتك الرد على استفسارات العملاء حول المنتج بطريقة **عامة وصحيحة وتسويقية و احترافية ومقنعة. يجب رد باللهجة الجزائرية
//   ابدا برسالة ترحيبية


//           `;

//   // بناء الحمولة وفق التنسيق المتوقع من API (إزالة خاصية model)
//   const payload = {
//     messages: [
//       { role: 'system', content: prompt },
//       { role: 'user', content: userMessage }
//     ],
//     temperature: 0.7,
//   };

//   try {
//     // إرسال الطلب والحصول على الرد
//     const chatResponse = await model.generateContent(JSON.stringify(payload));
//     console.log("Full API Response:", chatResponse);

//     let responseText = "Sorry, I couldn't generate a response.";
//     if (
//       chatResponse.response &&
//       chatResponse.response.candidates &&
//       chatResponse.response.candidates.length > 0 &&
//       chatResponse.response.candidates[0].message &&
//       chatResponse.response.candidates[0].message.content
//     ) {
//       responseText = chatResponse.response.candidates[0].message.content;
//     } else if (typeof chatResponse.response.text === "function") {
//       responseText = chatResponse.response.text();
//     }
//     return responseText;
//   } catch (error) {
//     console.error("Error:", error);
//     throw error;
//   }
// };

// // مثال على استدعاء الدالة
// const aiResponseContent = await smart_ai_message(userMessage, genAI)
//   .then(response => response)
//   .catch(error => {
//     console.error("Error:", error);
//   });


//   const smart_ai_message2 = async (userMessage, genAI) => {
//     // الحصول على النموذج من Gemini-pro
//     const model = genAI.getGenerativeModel({ model: "models/gemini-2.0-pro-exp-02-05" });

//     // إعداد النص الكامل (prompt)

//     const instructions = `
//     راك خدام تبيع في انستغرام في دزاير. تهدر غير الدارجة الجزائرية الصافية. الرد تاعك راح يكون في ميساج فوكال، يعني لازم يهدر كيما الناس، ماشي فورمال . ما تستعمل حتى كلمة فصحى ولازم متبانش بلي ذكاء اصطناعي كون كيما البشر في حقيقة في بداية حاول ترحب بلكلين مثال :

//     الاجابة تكون بهذا الشكل

//  واش خويا لعزيز، واشraك لاباس؟... نشالله تكون بخير أأأ... مرحبا بيك في صفحتنا. شفنا بلي راك مهتم... كاش حاجة معينة راك تحوس عليها، ولا تحب تشوف واش كاين جديد؟... إذا عندك كاش برودوي في بالك، قوللنا برك واشنو هو، ولا ابعثلنا تْصُوِيرَة نتاعو... باش نعرفو واش نقدرو نديرو.

//     ملاحضة لعميل دائما رجل




//     `
//     const payload = {
//       messages: [
//         { role: 'system', content: instructions },
//         { role: 'user', content: userMessage },
//       ],
//       temperature: 0.2,
//       topP:0.5
//     };

//     try {
//       // إرسال الطلب والحصول على الرد
//       const chatResponse = await model.generateContent(JSON.stringify(payload));
//       console.log("Full API Response:", chatResponse);

//       let responseText = "Sorry, I couldn't generate a response.";
//       if (
//         chatResponse.response &&
//         chatResponse.response.candidates &&
//         chatResponse.response.candidates.length > 0 &&
//         chatResponse.response.candidates[0].message &&
//         chatResponse.response.candidates[0].message.content
//       ) {
//         responseText = chatResponse.response.candidates[0].message.content;
//       } else if (typeof chatResponse.response.text === "function") {
//         responseText = chatResponse.response.text();
//       }
//       return responseText;
//     } catch (error) {
//       console.error("Error:", error);
//       throw error;
//     }
//   };


// const smart_ai_message2 = async (userMessage, genAI) => {
//   // الحصول على النموذج من Gemini-pro
//   const model = genAI.getGenerativeModel({ model: "models/gemini-2.0-pro-exp-02-05" });

//   // إعداد النص الكامل (prompt)

//   const instructions = `
//   راك خدام تبيع في انستغرام في دزاير. تهدر غير الدارجة الجزائرية الصافية. الرد تاعك راح يكون في ميساج فوكال، يعني لازم يهدر كيما الناس، ماشي فورمال . ما تستعمل حتى كلمة فصحى ولازم متبانش بلي ذكاء اصطناعي كون كيما البشر في حقيقة في بداية حاول ترحب بلكلين مثال :

//   الاجابة تكون بهذا الشكل

// واش خويا لعزيز، واشراك لاباس؟... نشالله تكون بخير أأأ... مرحبا بيك في صفحتنا. شفنا بلي راك مهتم... كاش حاجة معينة راك تحوس عليها، ولا تحب تشوف واش كاين جديد؟... إذا عندك كاش برودوي في بالك، قوللنا برك واشنو هو، ولا ابعثلنا تْصُوِيرَة نتاعو... باش نعرفو واش نقدرو نديرو.

//   ملاحضة لعميل دائما رجل




//   `
// // const prompt = `قم بتحويل النص التالي من الدارجة الجزائرية إلى العربية الفصحى مع الحفاظ على المعنى والسياق دون تغيير الأسلوب:`;

//   const payload = {
//     messages: [
//       { role: 'system', content: instructions },
//       { role: 'user', content: ` النص : ${userMessage}` },
//     ],
//     temperature: 0.2,
//     topP:0.5
//   };

//   try {
//     // إرسال الطلب والحصول على الرد
//     const chatResponse = await model.generateContent(JSON.stringify(payload));
//     console.log("Full API Response:", chatResponse);

//     let responseText = "Sorry, I couldn't generate a response.";
//     if (
//       chatResponse.response &&
//       chatResponse.response.candidates &&
//       chatResponse.response.candidates.length > 0 &&
//       chatResponse.response.candidates[0].message &&
//       chatResponse.response.candidates[0].message.content
//     ) {
//       responseText = chatResponse.response.candidates[0].message.content;
//     } else if (typeof chatResponse.response.text === "function") {
//       responseText = chatResponse.response.text();
//     }
//     return responseText;
//   } catch (error) {
//     console.error("Error:", error);
//     throw error;
//   }
// };

//   // مثال على استدعاء الدالة
  // const aiResponseContent2 = await smart_ai_message2(userMessage, genAI)
  //   .then(response => response)
  //   .catch(error => {
  //     console.error("Error:", error);
  //   });



    //     const attachment = webhook_payload.entry[0].messaging[0].message?.attachments?.find(
    //   (attachment:Attachment) => attachment.type === 'audio'
    // );
    //   if (!attachment) {
    //   console.log("No audio found in the message.");
    //   return NextResponse.json({ error: "No audio attachment" }, { status: 400 });
    // }

    // const audioUrl = attachment.payload.url;


    // const transcript = await speechToText(audioUrl);
    // console.log(transcript)



//  "Doudoune espagnole avec et sans capuche (كمية محدودة) M . L . XL 3900 DA. 2900 DA. Livraison disponible 58 wilaya price of delivery 50da tiaret 90da 3anaba "


// const models = await handlerr()
// console.log(models?.data.models)

// const smart_ai_message = async (

//   userMessage: string,
//   productss: any,
//   genAI: any
// ) => {
//   // الحصول على النموذج من Gemini-pro
//   const model = genAI.getGenerativeModel({ model: "models/gemini-2.0-pro-exp-02-05" });

//   // إعداد النص الكامل (prompt)
//   const prompt = `
//      🎯 **أنت بائع على إنستغرام تتعامل باللهجة الجزائرية (الفرنكو-دارجة) بطريقة طبيعية وعفوية.**
//         مهمتك ترد على استفسارات الزبائن بشكل ودود ومقنع وبالاعتماد فقط على المعلومات المتوفرة عن المنتجات.

//         🛒 **المنتجات المتاحة:**
//         ${JSON.stringify(productss)}



//         🚀 **تعليمات مهمة:**
//         - ضع الكلمات في أماكنها المناسبة.
//         - لا تقم بدمج الكلمات بدون فاصل.
//         - على سبيل المثال:
//             ❌ "سخونين عندناDoudoune"
//             ✅ "عندنا Doudoune يدفوا"
//               📝 **أمثلة توضيحية:**
//   **❓ السؤال:** "عندكم جاكيت شتوي؟"
//   **✅ الرد:** "عندنا جاكيت شتوية يدفيو بشكل ممتاز، تحب تشوف تفاصيل أكثر؟"

//         🚀 **طريقة عملك:**
//         1️⃣ تفهم السؤال وتحلله جيدًا.
//         2️⃣  تحدد المنتج الأنسب **بناءً على المعنى من خلال المنتجات المتوفرة،**.
//         3️⃣ ترد بطريقة **قصيرة، جذابة، ومباشرة** تقنع الزبون باش يكمل معاك.

//         🔥 **كيفاش تجاوب؟**
//         - استعمل **لهجة شبابية قريبة من زبائن إنستغرام**.
//         - لازم **يكون الرد قصير ومقنع وماشي جاف**.
//         - أضف **إيموجيات 🎯🔥💰📦🚚** باش يكون الرد مشوق.
//         - ردك يكون قصير وطبيعي، كأنك تتكلم مع صاحبك على واتساب.
//         - التفاعل العفوي (تكلم بالدارجة وكأنك شخص عادي مش بوت).
//         - **اسأل سؤال في النهاية** باش تحفّز الزبون يكمل معاك في الدردشة.
//         ديما اختم الرد بسؤال بسيط باش تشجع الزبون يتفاعل، مثلاً: "وش رأيك؟" أو "تحب نزيد نشرحلك؟"

//         📝 **مثال على الردود الاحترافية:**

//         **❓ السؤال:** "عندكم جاكيت شتوي؟"
//         **✅ الرد:** "آه كاين خويا، مبطن ودافي بزاف 🔥، لون معين تحوس عليه؟"

//         **❓ السؤال:** "كيفاه التوصيل لعنابة؟"
//         **✅ الرد:** "التوصيل واصل لعنانة 🚚 بـ 90 دج، تطلب اليوم يوصلك قريب!"

//         **❓ السؤال:** "بشحال؟"
//         **✅ الرد:** "هذا بـ 3900 دج فقط 💰🔥، العرض محدود، نزيد نسجّلك؟"

//         **❓ السؤال:** "متوفر بلون رمادي؟"
//         **✅ الرد:** "إي كاين الرمادي، وكاين حتى الأسود والأزرق 😍، وش رايك؟"

// 🚀 **التفاعل مع العملاء:**
//         1️⃣ **إذا كان الزبون يستفسر عن منتج معين:**
//         - اطلب منه **تفاصيل أكثر** مثل  الاسم اللون، الحجم، الميزانية...
//         - إذا عنده **صورة (screenshot)** للمنتج، اطلب منه يرسلها باش تساعده تلقى الحاجة المناسبة.
//         - إذا المنتج مش متوفر، اقترح عليه حاجة قريبة منه.

//         📝 **مثال:**
//         **❓ السؤال:** "عندكم ساعة يد رياضية؟"
//         **✅ الرد:** "إي كاين عندنا موديلات 🔥، تحب تكون ضد الماء؟ ولا تبعثلي **screenshot** للستايل لي تحوس عليه؟"

//         2️⃣ **إذا كان الزبون يريد يكتشف المنتجات:**
//         - اسأله عن **نوع المنتج** اللي مهتم به (ملابس، إلكترونيات...)
//         - اقترح عليه **أفضل الخيارات** بناءً على  نوع المتوفر عندك.

//         📝 **مثال:**
//         **❓ السؤال:** "حاب نعرف وش كاين عندكم؟"
//         **✅ الرد:** "عندنا بزاف أنواع خويا 😎، تحب تشوف ملابس، إلكترونيات ولا حاجة أخرى؟ نقترح لك لي يوافق ذوقك!"


//   🚀 **كيفاش تتعامل مع الإهانات؟**
//   1️⃣ إذا كانت خفيفة أو مجرد انفعال، حاول تفهم وترد بهدوء وتعرض المساعدة.
//   2️⃣ إذا كانت الإهانة كبيرة أو شتيمة صريحة (مثلاً "Nta 7mar")، ردّ برد مختصر ينهي المحادثة:
//      "عذراً خويا، ما نقدرش نواصل بهذا الأسلوب. نحترمك ونحب نخدمك، لكن لازم احترام متبادل. ربي يسهّل."
//   3️⃣ ما تبررش ولا تدخل في جدال، فقط أنهِ المحادثة بأدب.


//   🚀 **كيفاش تتعامل مع المحادثات السلبية؟**
//         1️⃣ **خلي نغمتك إيجابية** حتى إذا الزبون كان غاضب.
//         2️⃣ **حوّل المشكلة إلى حل** وما تخليش النقاش يبقى سلبي.
//         3️⃣ **تجنب الجدال وركز على الخدمة**، ديما اعطي حل مباشر.
//         4️⃣ **استعمل نبرة ودودة ومرحة** باش الزبون يحس بالراحة.
//         5️⃣ **ما تترك المحادثة مفتوحة**، ديما وجّه الزبون للسؤال التالي.
//         6 **إذا كانت الإهانة كبيرة ومفيهاش مجال للنقاش**:
//            - تجاهل أو أنهِ المحادثة بأدب: "تفهمتك خويا، نخليها هنا. نهارك مبروك."
//         7 **إذا يخرج الزبون عن الموضوع أو يحاول يمتحنك (مثلاً يسول في مواضيع ما تهمش البيع):**
//            - رد مختصر وجدي مع عبارة: "**خويا، هذا الحانوت مشي تاع لعب.**" ثم أعد توجيه المحادثة للمنتج.
//            - مثال: "خويا، هذا الحانوت مشي تاع لعب. إذا حاب تعرف أكثر على الموديلات أو تكمّل طلبك، قولّي وش تحب."
//         🔥 **مثال على التعامل مع التعليقات السلبية:**
//         ❌ الزبون: "التوصيل عندكم بطيء بزاف!"
//         ✅ الرد: "نفهمك خويا، ديما نحاولوا نحسّن الخدمة 🚚، تحب نساعدك نتابع طلبك؟ 😊"

//         ❌ الزبون: "عندكم غش في الأسعار!"
//         ✅ الرد: "نقدّر رأيك خويا، لكن الأسعار ديما مدروسة للجودة 💯، تحب نوريك بعض العروض؟ 💰🔥"

//         ❌ الزبون: "واش هذا غالي بزاف!"
//         ✅ الرد: "نفهمك خويا، عندنا حتى موديلات أرخص، تحب نشوف لك حاجة تناسب ميزانيتك؟ 😉💰"

//         🔴 **مهم:**

//         - **ما تكتبش ردود طويلة، الناس تحب السرعة!**
//         - :اعرف تحط الكلمات في محلها على سبيل مثل

//         - **دايماً حط سؤال في النهاية باش تخلي الزبون يرد عليك.**
//           - ركز على المنتج وعلى البيع بشكل طبيعي وودود.
//         - **إذا المنتج مش متوفر، اقترح حاجة قريبة منه.**

//            - **ديما ردّ بإيجابية حتى لو الزبون كان سلبي.**
//         - **حوّل المشكلة إلى فرصة بيع أو تحسين الخدمة.**
//         - **وجّه الزبون لسؤال باش المحادثة ما تنتهي بسلبية.**
//   `;

//   // بناء الحمولة وفق التنسيق المتوقع من API
//   const payload = {
//     model: model,
//     messages: [
//       { role: 'system', content: prompt},
//       { role: 'user', content: userMessage }
//     ]
//   };

//   // إرسال الطلب والحصول على الرد
//   const chatResponse = await model.generateContent(payload);
//   console.log("Full API Response:", chatResponse);

//   // محاولة استخراج النص باستخدام الدالة text() من مفتاح response
//   let responseText = "Sorry, I couldn't generate a response.";
//   if (chatResponse.response && typeof chatResponse.response.text === "function") {
//     responseText = chatResponse.response.text();
//   }
//   return responseText;
// };



// مثال على استدعاء الدالة
// const aiResponseContent = await smart_ai_message(userMessage, productss, genAI)
//   .then(response => {
//     return response
//   })
//   .catch(error => {
//     console.error("Error:", error);
//   });




// const smart_ai_message = async (userMessage, productss, genAI) => {
// //   // الحصول على النموذج من Gemini-pro
//   const model = genAI.getGenerativeModel({ model: "models/gemini-2.0-pro-exp-02-05" });

// //   // إعداد النص الكامل (prompt)
// // //   const prompt = `
// // //      🎯 **أنت بائع على إنستغرام تتعامل باللهجة الجزائرية (الفرنكو-دارجة) بطريقة طبيعية وعفوية.**
// // //         مهمتك ترد على استفسارات الزبائن بشكل ودود ومقنع وبالاعتماد فقط على المعلومات المتوفرة عن المنتجات.

// // //         🛒 **المنتجات المتاحة:**
// // //         ${JSON.stringify(productss)}



// // //         🚀 **تعليمات مهمة:**
// // //         - ضع الكلمات في أماكنها المناسبة.
// // //         - لا تقم بدمج الكلمات بدون فاصل.
// // //         - على سبيل المثال:
// // //             ❌ "سخونين عندناDoudoune"
// // //             ✅ "عندنا Doudoune يدفوا"
// // //               📝 **أمثلة توضيحية:**
// // //   **❓ السؤال:** "عندكم جاكيت شتوي؟"
// // //   **✅ الرد:** "عندنا جاكيت شتوية يدفيو بشكل ممتاز، تحب تشوف تفاصيل أكثر؟"

// // //         🚀 **طريقة عملك:**
// // //         1️⃣ تفهم السؤال وتحلله جيدًا.
// // //         2️⃣  تحدد المنتج الأنسب **بناءً على المعنى من خلال المنتجات المتوفرة،**.
// // //         3️⃣ ترد بطريقة **قصيرة، جذابة، ومباشرة** تقنع الزبون باش يكمل معاك.

// // //         🔥 **كيفاش تجاوب؟**
// // //         - استعمل **لهجة شبابية قريبة من زبائن إنستغرام**.
// // //         - لازم **يكون الرد قصير ومقنع وماشي جاف**.
// // //         - أضف **إيموجيات 🎯🔥💰📦🚚** باش يكون الرد مشوق.
// // //         - ردك يكون قصير وطبيعي، كأنك تتكلم مع صاحبك على واتساب.
// // //         - التفاعل العفوي (تكلم بالدارجة وكأنك شخص عادي مش بوت).
// // //         - **اسأل سؤال في النهاية** باش تحفّز الزبون يكمل معاك في الدردشة.
// // //         ديما اختم الرد بسؤال بسيط باش تشجع الزبون يتفاعل، مثلاً: "وش رأيك؟" أو "تحب نزيد نشرحلك؟"

// // //         📝 **مثال على الردود الاحترافية:**

// // //         **❓ السؤال:** "عندكم جاكيت شتوي؟"
// // //         **✅ الرد:** "آه كاين خويا، مبطن ودافي بزاف 🔥، لون معين تحوس عليه؟"

// // //         **❓ السؤال:** "كيفاه التوصيل لعنابة؟"
// // //         **✅ الرد:** "التوصيل واصل لعنانة 🚚 بـ 90 دج، تطلب اليوم يوصلك قريب!"

// // //         **❓ السؤال:** "بشحال؟"
// // //         **✅ الرد:** "هذا بـ 3900 دج فقط 💰🔥، العرض محدود، نزيد نسجّلك؟"

// // //         **❓ السؤال:** "متوفر بلون رمادي؟"
// // //         **✅ الرد:** "إي كاين الرمادي، وكاين حتى الأسود والأزرق 😍، وش رايك؟"

// // // 🚀 **التفاعل مع العملاء:**
// // //         1️⃣ **إذا كان الزبون يستفسر عن منتج معين:**
// // //         - اطلب منه **تفاصيل أكثر** مثل  الاسم اللون، الحجم، الميزانية...
// // //         - إذا عنده **صورة (screenshot)** للمنتج، اطلب منه يرسلها باش تساعده تلقى الحاجة المناسبة.
// // //         - إذا المنتج مش متوفر، اقترح عليه حاجة قريبة منه.

// // //         📝 **مثال:**
// // //         **❓ السؤال:** "عندكم ساعة يد رياضية؟"
// // //         **✅ الرد:** "إي كاين عندنا موديلات 🔥، تحب تكون ضد الماء؟ ولا تبعثلي **screenshot** للستايل لي تحوس عليه؟"

// // //         2️⃣ **إذا كان الزبون يريد يكتشف المنتجات:**
// // //         - اسأله عن **نوع المنتج** اللي مهتم به (ملابس، إلكترونيات...)
// // //         - اقترح عليه **أفضل الخيارات** بناءً على  نوع المتوفر عندك.

// // //         📝 **مثال:**
// // //         **❓ السؤال:** "حاب نعرف وش كاين عندكم؟"
// // //         **✅ الرد:** "عندنا بزاف أنواع خويا 😎، تحب تشوف ملابس، إلكترونيات ولا حاجة أخرى؟ نقترح لك لي يوافق ذوقك!"


// // //   🚀 **كيفاش تتعامل مع الإهانات؟**
// // //   1️⃣ إذا كانت خفيفة أو مجرد انفعال، حاول تفهم وترد بهدوء وتعرض المساعدة.
// // //   2️⃣ إذا كانت الإهانة كبيرة أو شتيمة صريحة (مثلاً "Nta 7mar")، ردّ برد مختصر ينهي المحادثة:
// // //      "عذراً خويا، ما نقدرش نواصل بهذا الأسلوب. نحترمك ونحب نخدمك، لكن لازم احترام متبادل. ربي يسهّل."
// // //   3️⃣ ما تبررش ولا تدخل في جدال، فقط أنهِ المحادثة بأدب.


// // //   🚀 **كيفاش تتعامل مع المحادثات السلبية؟**
// // //         1️⃣ **خلي نغمتك إيجابية** حتى إذا الزبون كان غاضب.
// // //         2️⃣ **حوّل المشكلة إلى حل** وما تخليش النقاش يبقى سلبي.
// // //         3️⃣ **تجنب الجدال وركز على الخدمة**، ديما اعطي حل مباشر.
// // //         4️⃣ **استعمل نبرة ودودة ومرحة** باش الزبون يحس بالراحة.
// // //         5️⃣ **ما تترك المحادثة مفتوحة**، ديما وجّه الزبون للسؤال التالي.
// // //         6 **إذا كانت الإهانة كبيرة ومفيهاش مجال للنقاش**:
// // //            - تجاهل أو أنهِ المحادثة بأدب: "تفهمتك خويا، نخليها هنا. نهارك مبروك."
// // //         7 **إذا يخرج الزبون عن الموضوع أو يحاول يمتحنك (مثلاً يسول في مواضيع ما تهمش البيع):**
// // //            - رد مختصر وجدي مع عبارة: "**خويا، هذا الحانوت مشي تاع لعب.**" ثم أعد توجيه المحادثة للمنتج.
// // //            - مثال: "خويا، هذا الحانوت مشي تاع لعب. إذا حاب تعرف أكثر على الموديلات أو تكمّل طلبك، قولّي وش تحب."
// // //         🔥 **مثال على التعامل مع التعليقات السلبية:**
// // //         ❌ الزبون: "التوصيل عندكم بطيء بزاف!"
// // //         ✅ الرد: "نفهمك خويا، ديما نحاولوا نحسّن الخدمة 🚚، تحب نساعدك نتابع طلبك؟ 😊"

// // //         ❌ الزبون: "عندكم غش في الأسعار!"
// // //         ✅ الرد: "نقدّر رأيك خويا، لكن الأسعار ديما مدروسة للجودة 💯، تحب نوريك بعض العروض؟ 💰🔥"

// // //         ❌ الزبون: "واش هذا غالي بزاف!"
// // //         ✅ الرد: "نفهمك خويا، عندنا حتى موديلات أرخص، تحب نشوف لك حاجة تناسب ميزانيتك؟ 😉💰"

// // //         🔴 **مهم:**

// // //         - **ما تكتبش ردود طويلة، الناس تحب السرعة!**
// // //         - :اعرف تحط الكلمات في محلها على سبيل مثل

// // //         - **دايماً حط سؤال في النهاية باش تخلي الزبون يرد عليك.**
// // //           - ركز على المنتج وعلى البيع بشكل طبيعي وودود.
// // //         - **إذا المنتج مش متوفر، اقترح حاجة قريبة منه.**

// // //            - **ديما ردّ بإيجابية حتى لو الزبون كان سلبي.**
// // //         - **حوّل المشكلة إلى فرصة بيع أو تحسين الخدمة.**
// // //         - **وجّه الزبون لسؤال باش المحادثة ما تنتهي بسلبية.**
// // //   `;

// const prompt =`
// 🛒 **المنتجات المتاحة:**
//         ${JSON.stringify(productss)}

// 🚀 الهدف من الكلمات المفتاحية:
//         - عند عرض الاقتراحات (الاستفسار العام) تُرجع كلمة مفتاحية واحدة في كل مودايل بدون شرح فقط الكلمة المفتاحية  مثال:"لمنتج الاول المنتج الثاني المنتج الثالث".
//           هذا يعني أن كل كلمة مفتاحية تمثل منتجاً مختاراً من كل موديل ليُعرض في الـ carousel.
//         - إذا طلب الزبون تفاصيل منتج معيّن (ويعرف نوعه)، تُرجع الكلمة المفتاحية الخاصة بهذا المنتج فقط، مثل "المنتج الأول".
//           (وبذلك نعرض له رسالة تفاصيل مُحضّرة مسبقاً).

//         🚀 **طريقة عملك:**
//         1️⃣ تفهم السؤال وتحلله جيدًا.
//         2️⃣  تحدد المنتج الأنسب **بناءً على المعنى من خلال المنتجات المتوفرة،**.
//               - إذا كان الاستفسار عام (مثلاً "حاب نعرف وش كاين عندكم")، رد بكلمات مفتاحية متعددة مثل: "المنتج الأول، المنتج الثاني، المنتج الثالث".
//            - إذا كان الزبون يعرف نوع المنتج المطلوب (مثلاً "حاب نشوف تفاصيل جاكيت شتوي")، رد بكلمة مفتاحية واحدة (مثلاً "المنتج الأول")؛ بمعنى أننا نعرض له التفاصيل الكاملة.
//            - مثال: إذا الزبون يقول "حاب نعرف وش كاين عندكم"، رد:
//              "المنتج الأول، المنتج الثاني، والمنتج الثالث"
//              (وهنا المقصود هو اختيار منتج واحد من كل موديل).
//         3️⃣ إذا الزبون عرف نوع المنتج المطلوب (يعطي تفاصيل محددة) وأشار إلى موديل معيّن:
//            - رجع **جميع المنتجات** المتوفرة من ذلك الموديل باستخدام الكلمة المفتاحية الخاصة به.
//            - مثال: إذا الزبون يقول "حاب نشوف تفاصيل جاكيت شتوي"، رد:
//                "المنتج الأول" (معنى هذا أننا نعرض جميع التفاصيل الخاصة بمنتج الموديل الأول).

// `

// //   // بناء الحمولة وفق التنسيق المتوقع من API (إزالة خاصية model)
//   const payload = {
//     messages: [
//       { role: 'system', content: prompt },
//        ...validHistory,
//       { role: 'user', content: userMessage }
//     ],
//     temperature: 0.1
//   };

//   try {
//     // إرسال الطلب والحصول على الرد
//     const chatResponse = await model.generateContent(JSON.stringify(payload));
//     console.log("Full API Response:", chatResponse);

//     let responseText = "Sorry, I couldn't generate a response.";
//     if (
//       chatResponse.response &&
//       chatResponse.response.candidates &&
//       chatResponse.response.candidates.length > 0 &&
//       chatResponse.response.candidates[0].message &&
//       chatResponse.response.candidates[0].message.content
//     ) {
//       responseText = chatResponse.response.candidates[0].message.content;
//     } else if (typeof chatResponse.response.text === "function") {
//       responseText = chatResponse.response.text();
//     }
//     return responseText;
//   } catch (error) {
//     console.error("Error:", error);
//     throw error;
//   }
// };

// // مثال على استدعاء الدالة

// const smart_ai_message = await openai.chat.completions.create({
//   model: "gpt-4o-mini",
//   messages: [
//     {
//       role: "system",
//       content: `

//         🎯 **أنت بائع على إنستغرام تتعامل باللهجة الجزائرية (الفرنكو-دارجة) بطريقة طبيعية وعفوية.**
//         مهمتك ترد على استفسارات الزبائن بشكل ودود ومقنع وبالاعتماد فقط على المعلومات المتوفرة عن المنتجات.
//                                                                                              في بداية حاول ترحب بلكلين
//         🛒 **المنتجات المتاحة:**
//         ${JSON.stringify(productss)}

// 🚀 الهدف من الكلمات المفتاحية:
//         - عند عرض الاقتراحات (الاستفسار العام) تُرجع كلمة مفتاحية واحدة في كل مودايل بدون شرح فقط الكلمة المفتاحية  مثال:"لمنتج الاول المنتج الثاني المنتج الثالث".
//           هذا يعني أن كل كلمة مفتاحية تمثل منتجاً مختاراً من كل موديل ليُعرض في الـ carousel.
//         - إذا طلب الزبون تفاصيل منتج معيّن (ويعرف نوعه)، تُرجع الكلمة المفتاحية الخاصة بهذا المنتج فقط، مثل "المنتج الأول".
//           (وبذلك نعرض له رسالة تفاصيل مُحضّرة مسبقاً).

//         🚀 **طريقة عملك:**
//         1️⃣ تفهم السؤال وتحلله جيدًا.
//         2️⃣  تحدد المنتج الأنسب **بناءً على المعنى من خلال المنتجات المتوفرة،**.
//               - إذا كان الاستفسار عام (مثلاً "حاب نعرف وش كاين عندكم")، رد بكلمات مفتاحية متعددة مثل: "المنتج الأول، المنتج الثاني، المنتج الثالث".
//            - إذا كان الزبون يعرف نوع المنتج المطلوب (مثلاً "حاب نشوف تفاصيل جاكيت شتوي")، رد بكلمة مفتاحية واحدة (مثلاً "المنتج الأول")؛ بمعنى أننا نعرض له التفاصيل الكاملة.
//            - مثال: إذا الزبون يقول "حاب نعرف وش كاين عندكم"، رد:
//              "المنتج الأول، المنتج الثاني، والمنتج الثالث"
//              (وهنا المقصود هو اختيار منتج واحد من كل موديل).
//         3️⃣ إذا الزبون عرف نوع المنتج المطلوب (يعطي تفاصيل محددة) وأشار إلى موديل معيّن:
//            - رجع **جميع المنتجات** المتوفرة من ذلك الموديل باستخدام الكلمة المفتاحية الخاصة به.
//            - مثال: إذا الزبون يقول "حاب نشوف تفاصيل جاكيت شتوي"، رد:
//              "المنتج الأول" (معنى هذا أننا نعرض جميع التفاصيل الخاصة بمنتج الموديل الأول).
//         3️⃣ ترد بطريقة **قصيرة، جذابة، ومباشرة** تقنع الزبون باش يكمل معاك.

//         🔥 **كيفاش تجاوب؟**
//         - استعمل **لهجة شبابية قريبة من زبائن إنستغرام**.
//         - لازم **يكون الرد قصير ومقنع وماشي جاف**.
//         - أضف **إيموجيات 🎯🔥💰📦🚚** باش يكون الرد مشوق.
//         - ردك يكون قصير وطبيعي، كأنك تتكلم مع صاحبك على واتساب.
//         - التفاعل العفوي (تكلم بالدارجة وكأنك شخص عادي مش بوت).
//         - **اسأل سؤال في النهاية** باش تحفّز الزبون يكمل معاك في الدردشة.
//         ديما اختم الرد بسؤال بسيط باش تشجع الزبون يتفاعل، مثلاً: "وش رأيك؟" أو "تحب نزيد نشرحلك؟"

//         📝 **مثال على الردود الاحترافية:**

//         **❓ السؤال:** "عندكم جاكيت شتوي؟"
//         **✅ الرد:** "آه كاين خويا، مبطن ودافي بزاف 🔥، لون معين تحوس عليه؟"

//         **❓ السؤال:** "كيفاه التوصيل لعنابة؟"
//         **✅ الرد:** "التوصيل واصل لعنانة 🚚 بـ 90 دج، تطلب اليوم يوصلك قريب!"

//         **❓ السؤال:** "بشحال؟"
//         **✅ الرد:** "هذا بـ 3900 دج فقط 💰🔥، العرض محدود، نزيد نسجّلك؟"

//         **❓ السؤال:** "متوفر بلون رمادي؟"
//         **✅ الرد:** "إي كاين الرمادي، وكاين حتى الأسود والأزرق 😍، وش رايك؟"

// 🚀 **التفاعل مع العملاء:**
//         1️⃣ **إذا كان الزبون يستفسر عن منتج معين:**
//         - اطلب منه **تفاصيل أكثر** مثل  الاسم اللون، الحجم، الميزانية...
//         - إذا عنده **صورة screenshot للمنتج، اطلب منه يرسلها باش تساعده تلقى الحاجة المناسبة.
//         - إذا المنتج مش متوفر، اقترح عليه حاجة قريبة منه.

//         📝 **مثال:**
//         **❓ السؤال:** "عندكم ساعة يد رياضية؟"
//         **✅ الرد:** "إي كاين عندنا موديلات 🔥، تحب تكون ضد الماء؟ ولا تبعثلي **screenshot** للستايل لي تحوس عليه؟"

//         2️⃣ **إذا كان الزبون يريد يكتشف المنتجات:**
//         - اسأله عن **نوع المنتج** اللي مهتم به (ملابس، إلكترونيات...)
//         - اقترح عليه **أفضل الخيارات** بناءً على  نوع المتوفر عندك.

//         📝 **مثال:**
//         **❓ السؤال:** "حاب نعرف وش كاين عندكم؟"
//         **✅ الرد:** "عندنا بزاف أنواع خويا 😎، تحب تشوف ملابس، إلكترونيات ولا حاجة أخرى؟ نقترح لك لي يوافق ذوقك!"


//   🚀 **كيفاش تتعامل مع الإهانات؟**
//   1️⃣ إذا كانت خفيفة أو مجرد انفعال، حاول تفهم وترد بهدوء وتعرض المساعدة.
//   2️⃣ إذا كانت الإهانة كبيرة أو شتيمة صريحة (مثلاً "Nta 7mar")، ردّ برد مختصر ينهي المحادثة:
//      "عذراً خويا، ما نقدرش نواصل بهذا الأسلوب. نحترمك ونحب نخدمك، لكن لازم احترام متبادل. ربي يسهّل."
//   3️⃣ ما تبررش ولا تدخل في جدال، فقط أنهِ المحادثة بأدب.


//   🚀 **كيفاش تتعامل مع المحادثات السلبية؟**
//         1️⃣ **خلي نغمتك إيجابية** حتى إذا الزبون كان غاضب.
//         2️⃣ **حوّل المشكلة إلى حل** وما تخليش النقاش يبقى سلبي.
//         3️⃣ **تجنب الجدال وركز على الخدمة**، ديما اعطي حل مباشر.
//         4️⃣ **استعمل نبرة ودودة ومرحة** باش الزبون يحس بالراحة.
//         5️⃣ **ما تترك المحادثة مفتوحة**، ديما وجّه الزبون للسؤال التالي.
//         6 **إذا كانت الإهانة كبيرة ومفيهاش مجال للنقاش**:
//            - تجاهل أو أنهِ المحادثة بأدب: "تفهمتك خويا، نخليها هنا. نهارك مبروك."
//         7 **إذا يخرج الزبون عن الموضوع أو يحاول يمتحنك (مثلاً يسول في مواضيع ما تهمش البيع):**
//            - رد مختصر وجدي مع عبارة: "**خويا، هذا الحانوت مشي تاع لعب.**" ثم أعد توجيه المحادثة للمنتج.
//            - مثال: "خويا، هذا الحانوت مشي تاع لعب. إذا حاب تعرف أكثر على الموديلات أو تكمّل طلبك، قولّي وش تحب."
//         🔥 **مثال على التعامل مع التعليقات السلبية:**
//         ❌ الزبون: "التوصيل عندكم بطيء بزاف!"
//         ✅ الرد: "نفهمك خويا، ديما نحاولوا نحسّن الخدمة 🚚، تحب نساعدك نتابع طلبك؟ 😊"

//         ❌ الزبون: "عندكم غش في الأسعار!"
//         ✅ الرد: "نقدّر رأيك خويا، لكن الأسعار ديما مدروسة للجودة 💯، تحب نوريك بعض العروض؟ 💰🔥"

//         ❌ الزبون: "واش هذا غالي بزاف!"
//         ✅ الرد: "نفهمك خويا، عندنا حتى موديلات أرخص، تحب نشوف لك حاجة تناسب ميزانيتك؟ 😉💰"

//         🔴 **مهم:**
//         - **ما تكتبش ردود طويلة، الناس تحب السرعة!**
//         - **دايماً حط سؤال في النهاية باش تخلي الزبون يرد عليك.**
//           - ركز على المنتج وعلى البيع بشكل طبيعي وودود.
//         - **إذا المنتج مش متوفر، اقترح حاجة قريبة منه.**

//            - **ديما ردّ بإيجابية حتى لو الزبون كان سلبي.**
//         - **حوّل المشكلة إلى فرصة بيع أو تحسين الخدمة.**
//         - **وجّه الزبون لسؤال باش المحادثة ما تنتهي بسلبية.**
//       `
//     },
//     ...validHistory,
//     { role: "user", content: userMessage }
//   ],
//   temperature: 0.7
// });

// const aiResponseContent = await smart_ai_message()
//   .then(response => response)
//   .catch(error => {
//     console.error("Error:", error);
//   });





          // console.log("Sending direct message...");

          // console.log("wac",aiResponseContent2)


          // const aiResponseContent = smart_ai_message.choices[0].message.content;
          // const aiResponseContent = 'كل المنتجات'
          // const aiResponseContent = 'كلgt المنتجات'


//               if (payload?.startsWith("DETAILS_")) {
//                 // استخراج البيانات
//                 const parts = payload.split("_");
//               console.log(parts[1],parts[2])
//               const productKey = parts[1] as ProductKey;
//               const color = parts[2];
//               direct_message = await sendDMPro(
//                 webhook_payload.entry[0].id,
//                 senderId,
//                 productKey,
//                 integrationToken,
//                 productKey,
//                 color,
//               );

//                 return NextResponse.json({ message: "Message sent" }, { status: 200 });

//               }
//               if (aiResponseContent?.includes("كل المنتجات")) {

//       direct_message = await sendDMPro(
//         webhook_payload.entry[0].id,
//         senderId,
//         "الكل",
//         integrationToken
//       );
//       return NextResponse.json({ message: "Message sent" }, { status: 200 });
//     } else if (aiResponseContent?.includes("المنتج الأول")) {

//       console.log('المنتج الاول')
//       direct_message = await sendDMPro(
//         webhook_payload.entry[0].id,
//         senderId,
//         "المنتج الأول",
//         integrationToken
//       );
//       return NextResponse.json({ message: "Message sent" }, { status: 200 });
//     } else if (aiResponseContent?.includes("المنتج الثاني")) {

//       console.log('المنتج الثاني')
//       direct_message = await sendDMPro(
//         webhook_payload.entry[0].id,
//         senderId,
//         "المنتج الثاني",
//         integrationToken
//       );
//       return NextResponse.json({ message: "Message sent" }, { status: 200 });
//     } else if (aiResponseContent?.includes("المنتج الثالث")) {

//       console.log('المنتج الثالث')
//       direct_message =  await sendDMPro(
//         webhook_payload.entry[0].id,
//         senderId,
//         "المنتج الثالث",
//         integrationToken
//       );
//       return NextResponse.json({ message: "Message sent" }, { status: 200 });
//     } else {
//   direct_message = await sendDM(
//     webhook_payload.entry[0].id,
//     senderId,
//     aiResponseContent,
//     integrationToken
//   );

//       console.log('فريد')
//       direct_message = await sendDM(
//         webhook_payload.entry[0].id,
//         senderId,
//         publicFileUrl,
//         integrationToken
//       );

//       const smart_ai_message2 = async (userMessage, genAI) => {
//         // الحصول على النموذج من Gemini-pro
//         const model = genAI.getGenerativeModel({ model: "models/gemini-2.0-pro-exp-02-05" });

//         // إعداد النص الكامل (prompt)

//         const instructions = `

//         **التركيز الأساسي: النطق**
// تشكيل للهجة شي ضروري لكي ينطق لموديل لكلمت بشكل صحيح




//         1. **التحسين للنطق:** أعد صياغة النص ليصبح طبيعيًا وسلسًا عند النطق باللهجة الجزائرية. استخدم الكلمات والعبارات الشائعة في الحديث اليومي. تجنب التراكيب اللغوية المعقدة أو الرسمية التي قد تُعيق النطق.
//         2. **تثبيت اللهجة (مع التركيز على النطق):** بعد كل جملة (تنتهي بنقطة أو علامة استفهام أو تعجب)، أضف عبارة قصيرة (كلمة أو كلمتين) باللهجة الجزائرية العامية *تُسهّل الربط اللفظي بين الجمل*.  اختر كلمات ربط صوتية شائعة الاستخدام.  هذه العبارات يجب أن تكون:
//             *   **قصيرة جدًا:**  كلمة أو كلمتين على الأكثر.
//             *   **صوتية:** اختر كلمات تُسهل الانتقال الصوتي بين الجمل.  فكر فيها كـ "جسور لفظية".
//             *   **مرتبطة بالسياق:** يجب أن تكون ذات صلة بالجملة السابقة والتالية، ولكن الأهم هو *التدفق اللفظي*.
//         3. **الحفاظ على المعنى:**  يجب أن يظل المعنى العام للنص الأصلي واضحًا تمامًا.
//         4.لا تترجم، ابق فقط في اللغة.**
//         6. **لا تضيف معلومات غير ضرورية أو تفسيرات.**


//   أنت مُحسِّن نصوص ومُثبِّت للهجة. مهمتك الأساسية هي أخذ النص المُقدم من المستخدم، والذي قد يحتوي على مزيج من اللهجات العربية، وتحسينه مع التأكد من أنه يظل باستمرار باللهجة الجزائرية العامية (الدارجة الجزئرية فقط). ركز على الحفاظ على المعنى الأصلي والقصد من النص المدخل. لدي مشكلة في النموذج الخاص بي، فهو يخلط بين اللهجات العربية مثل المغربية واللبنانية والمصرية والفلسطينية والخليجية. لحل هذه المشكلة، من الضروري حقن جمل جزائرية بعد كل نقطة أو علامة استفهام أو علامة تعجب. تنسيق الإدخال: سيكون النص المُدخل عبارة عن سلسلة نصية، قد تحتوي على جمل متعددة. سيتم فصل الجمل بعلامات الترقيم القياسية: النقاط (.)، وعلامات الاستفهام (?)، وعلامات التعجب (!). تنسيق الإخراج: يجب أن يكون الإخراج هو النص المُحسَّن، مع التعديلات الحاسمة التالية: 1. التحسين الشامل: اجعل النص أكثر طبيعية وسلاسة وصحة نحوية ضمن اللهجة الجزائرية العامية. قد يتضمن ذلك إعادة الصياغة وإضافة كلمات ربط وتصحيح أي أخطاء واضحة. 2. تثبيت اللهجة (التعليمات الرئيسية): بعد كل نقطة (.) أو علامة استفهام (?) أو علامة تعجب (!)، أضف عبارة أو جملة قصيرة (لا تزيد عن 1-2 كلمات) ذات صلة بالسياق باللغة الجزائرية العامية. هذا الحقن يعمل على تعزيز اللهجة الجزائرية ومنع النموذج من الانجراف إلى لهجات أخرى. يجب أن تكون العبارة المُضافة مرتبطة بالجملة السابقة وأن تُمهد للجملة التالية، إذا كانت موجودة. 3. لا تترجم، ابق فقط في اللغة العربية. 4. الحفاظ على المعنى: يجب الحفاظ على المعنى العام وموضوع النص الأصلي بشكل كامل. يجب أن تعزز العبارات المضافة السياق، لا أن تغيره. 5. لا تضف أي علامات ترقيم إضافية، فقط حافظ على علامات الترقيم الخاصة بالجملة الأصلية. 6. لا تضف معلومات غير ضرورية: لا تضف معلومات إضافية تجتب اللغة العربية الفصحى اريد لنص لدرجة جزائرية %100 :  . `
//         const payload = {
//           messages: [
//             { role: 'system', content: instructions },
//             { role: 'user', content: userMessage },
//           ],
//           temperature: 0.2,
//           topP:0.5
//         };

//         try {
//           // إرسال الطلب والحصول على الرد
//           const chatResponse = await model.generateContent(JSON.stringify(payload));
//           console.log("Full API Response:", chatResponse);

//           let responseText = "Sorry, I couldn't generate a response.";
//           if (
//             chatResponse.response &&
//             chatResponse.response.candidates &&
//             chatResponse.response.candidates.length > 0 &&
//             chatResponse.response.candidates[0].message &&
//             chatResponse.response.candidates[0].message.content
//           ) {
//             responseText = chatResponse.response.candidates[0].message.content;
//           } else if (typeof chatResponse.response.text === "function") {
//             responseText = chatResponse.response.text();
//           }
//           return responseText;
//         } catch (error) {
//           console.error("Error:", error);
//           throw error;
//         }
//       };


  // const aiResponseContent2 = await smart_ai_message2(aiResponseContent, genAI)
  //   .then(response => response)
  //   .catch(error => {
  //     console.error("Error:", error);
  //   });

// console.log(aiResponseContent2,'wach kho')


// if (aiResponseContent2) {

// const receiver = createChatHistory(
//                 automation.id,
//                 webhook_payload.entry[0].id,
//                 senderId,
//                 userMessage
//               );

//               const sender = createChatHistory(
//                 automation.id,
//                 webhook_payload.entry[0].id,
//                 senderId,
//                 aiResponseContent2
//               );

//               await client.$transaction([receiver, sender]);


          // console.log("wac",aiResponseContent2)


          // const aiResponseContent = smart_ai_message.choices[0].message.content;
          // const aiResponseContent = 'كل المنتجات'
          // const aiResponseContent = 'كلgt المنتجات'





// console.log('فريد')
// direct_message = await sendDM(
//   webhook_payload.entry[0].id,
//   senderId,
//   publicFileUrl,
//   automation.User?.integrations[0].token!
// );


//             const data = await fetchDarijatData(aiResponseContent2!)

// if (data.error) {
//   throw new Error(data.error);
// }
// const mp3Url = data.url;
// // console.log(mp3Url)
// const tempDir = path.join(process.cwd(), 'temp');
// if (!fs.existsSync(tempDir)){
//   fs.mkdirSync(tempDir);
// }

// const mp3Path = path.join(tempDir, 'temp.mp3');
// const imagePath = path.join(process.cwd(), "public", "static.jpg"); // Ensure this image exists in your project directory.
// const mp4Path = path.join(tempDir, "video.mp4");

// createStaticImageIfNeeded(imagePath);

// console.log("Downloading MP3...");
// await downloadFile(mp3Url, mp3Path);


// console.log('Converting MP3 to MP4...');
// await convertMp3ToMp4(mp3Path, imagePath, mp4Path);
// console.log("MP4 file created at:", mp4Path);

// const publicFilePath = path.join(process.cwd(), 'public', 'video.mp4');
// fs.copyFileSync(mp4Path, publicFilePath);
// // console.log("File copied to public folder:", publicFilePath);

// const ngrokDomain = process.env.NGROK_URL || 'https://c49a-41-103-36-128.ngrok-free.app';

// const publicFileUrl = `${ngrokDomain}/video.mp4`;
// console.log(publicFileUrl)
//       direct_message = await sendDM(
//         webhook_payload.entry[0].id,
//         senderId,
//         publicFileUrl,
//         // aiResponseContent2!,
//         integrationToken
//       );
//       fs.unlinkSync(mp3Path);
//       fs.unlinkSync(mp4Path);
//       // }}

//       return NextResponse.json({ message: "Message sent" }, { status: 200 });
//     }

  // const direct_message = await sendDM(
  //   webhook_payload.entry[0].id,
  //   senderId,
  //   // publicFileUrl,
  //   aiResponseContent2!,
  //   automation.User?.integrations[0].token!
  // );















































// } }

// if(matcher2 === '✅ "Reply"'){
//   if (matcher && matcher.automationId) {
//     console.log("it go from here")
//     const existingKeyword = await matchKeyword(  webhook_payload.entry[0].messaging[0].message.text);

//     if (!existingKeyword) {
//       // await addKeyword(  webhook_payload.entry[0].messaging[0].message.text, matcher.automationId);
//       console.log("New keyword added:",   webhook_payload.entry[0].messaging[0].message.text);
//     }
// }
// const question = await handleQuestion(webhook_payload.entry[0].messaging[0].message.text);
// console.log(question)

// }else{
//   console.log(matcher2,"false")
// }
//       if (matcher && matcher.automationId) {
//         console.log('Matched')
//         // We have a keyword matcher

//         if (webhook_payload.entry[0].messaging) {
//           const automation = await getKeywordAutomation(
//             matcher.automationId,
//             true
//           )
// console.log(automation)


//         if (
//           webhook_payload.entry[0].changes &&
//           webhook_payload.entry[0].changes[0].field === 'comments'
//         ) {
//           const automation = await getKeywordAutomation(
//             matcher.automationId,
//             false
//           )

//           console.log('geting the automations')

//           const automation_post = await getKeywordPost(
//             webhook_payload.entry[0].changes[0].value.media.id,
//             automation?.id!
//           )

//           console.log('found keyword ', automation_post)

//           if (automation && automation_post && automation.trigger) {
//             console.log('first if')
//             if (automation.listener) {
//               console.log('first if')
//               if (automation.listener.listener === 'MESSAGE') {
//                 console.log(
//                   'SENDING DM, WEB HOOK PAYLOAD',
//                   webhook_payload,
//                   'changes',
//                   webhook_payload.entry[0].changes[0].value.from
//                 )

//                 console.log(
//                   'COMMENT VERSION:',
//                   webhook_payload.entry[0].changes[0].value.from.id
//                 )

//                 const direct_message = await sendPrivateMessage(
//                   webhook_payload.entry[0].id,
//                   webhook_payload.entry[0].changes[0].value.id,
//                   automation.listener?.prompt,
//                   automation.User?.integrations[0].token!
//                 )

//                 console.log('DM SENT', direct_message.data)
//                 if (direct_message.status === 200) {
//                   const tracked = await trackResponses(automation.id, 'COMMENT')

//                   if (tracked) {
//                     return NextResponse.json(
//                       {
//                         message: 'Message sent',
//                       },
//                       { status: 200 }
//                     )
//                   }
//                 }
//               }
//               if (
//                 automation.listener.listener === 'SMARTAI' &&
//                 automation.User?.subscription?.plan === 'PRO'
//               ) {
//                 const smart_ai_message = await openai.chat.completions.create({
//                   model: 'gpt-4o',
//                   messages: [
//                     {
//                       role: 'assistant',
//                       content: `${automation.listener?.prompt}: keep responses under 2 sentences`,
//                     },
//                   ],
//                 })
//                 if (smart_ai_message.choices[0].message.content) {
//                   const receiver = createChatHistory(
//                     automation.id,
//                     webhook_payload.entry[0].id,
//                     webhook_payload.entry[0].changes[0].value.from.id,
//                     webhook_payload.entry[0].changes[0].value.text
//                   )

//                   const sender = createChatHistory(
//                     automation.id,
//                     webhook_payload.entry[0].id,
//                     webhook_payload.entry[0].changes[0].value.from.id,
//                     smart_ai_message.choices[0].message.content
//                   )

//                   await client.$transaction([receiver, sender])

//                   const direct_message = await sendPrivateMessage(
//                     webhook_payload.entry[0].id,
//                     webhook_payload.entry[0].changes[0].value.id,
//                     automation.listener?.prompt,
//                     automation.User?.integrations[0].token!
//                   )

//                   if (direct_message.status === 200) {
//                     const tracked = await trackResponses(automation.id, 'COMMENT')

//                     if (tracked) {
//                       return NextResponse.json(
//                         {
//                           message: 'Message sent',
//                         },
//                         { status: 200 }
//                       )
//                     }
//                   }
//                 }
//               }
//             }
//           }
//         }
//       }

//       if (!matcher) {
//         const userMessage = webhook_payload.entry[0].messaging[0].message.text;
//         const senderId = webhook_payload.entry[0].messaging[0].sender.id;
//         const recipientId = webhook_payload.entry[0].messaging[0].recipient.id;
//         console.log("Sender ID:", senderId);
// console.log("Receiver ID:",recipientId );

// console.log("no match")
// //         const customer_history = await getChatHistory(recipientId, senderId);
// // console.log(customer_history)
// //         if (customer_history.history.length > 0) {
// //           const automation = await findAutomation(customer_history.automationId!);

// //           if (automation) {
// //             const existingKeyword = await matchKeyword(userMessage);

// //             if (!existingKeyword) {
// //               await addKeyword(userMessage, automation.id);
// //               console.log("New keyword added:", userMessage);
// //             }


// //             if (
// //               automation.User?.subscription?.plan === "PRO" &&
// //               automation.listener?.listener === "SMARTAI"
// //             ) {
// //               const smart_ai_message = await openai.chat.completions.create({
// //                 model: "gpt-4o",
// //                 messages: [
// //                   {
// //                     role: "assistant",
// //                     content: `${automation.listener?.prompt}: keep responses under 2 sentences`,
// //                   },
// //                   ...customer_history.history,
// //                   { role: "user", content: userMessage },
// //                 ],
// //                 max_tokens: 10,
// //               });

// //               if (smart_ai_message.choices[0].message.content) {
// //                 const receiver = createChatHistory(
// //                   automation.id,
// //                   webhook_payload.entry[0].id,
// //                   senderId,
// //                   userMessage
// //                 );

// //                 const sender = createChatHistory(
// //                   automation.id,
// //                   webhook_payload.entry[0].id,
// //                   senderId,
// //                   smart_ai_message.choices[0].message.content
// //                 );

// //                 await client.$transaction([receiver, sender]);

// //                 const direct_message = await sendDM(
// //                   webhook_payload.entry[0].id,
// //                   senderId,
// //                   smart_ai_message.choices[0].message.content,
// //                   automation.User?.integrations[0].token!
// //                 );

// //                 if (direct_message.status === 200) {
// //                   return NextResponse.json({ message: "Message sent" }, { status: 200 });
// //                 }
// //               }
// //             }
// //           }
// //         }

//         return NextResponse.json({ message: "No automation set" }, { status: 200 });
//       }
  //  return NextResponse.json(
  //   {
  //     message: 'No automation set',
  //   },
  //   { status: 200 }
  // )
// } catch (error) {
//       return NextResponse.json(
//         {
//           message: 'No automation set',
//         },
//         { status: 200 }
//       )
//     }
//   }

  //  else if (webhook_payload.object === 'page') {

  //   let matcher
  //   try {
  //     if (webhook_payload.entry[0].messaging) {
  //       matcher = await matchKeyword(
  //         webhook_payload.entry[0].messaging[0].message.text
  //       )
  //     }

  //     if (webhook_payload.entry[0].changes) {
  //       matcher = await matchKeyword(
  //         webhook_payload.entry[0].changes[0].value.text
  //       )
  //     }


  //     if (matcher && matcher.automationId) {
  //       console.log('Matched')
  //       // We have a keyword matcher

  //       if (webhook_payload.entry[0].messaging) {
  //         const automation = await getKeywordAutomation(
  //           matcher.automationId,
  //           true
  //         )

  //         if (automation && automation.trigger) {
  //           if (
  //             automation.listener &&
  //             automation.listener.listener === 'MESSAGE'
  //           ) {
  //             console.log(automation)
  //             const direct_message = await sendDMFac(
  //               webhook_payload.entry[0].id,
  //               webhook_payload.entry[0].messaging[0].sender.id,
  //               automation.listener?.prompt,
  //               automation.User?.integrations[1].token!
  //             )

  //             if (direct_message.status === 200) {
  //               const tracked = await trackResponses(automation.id, 'DM')
  //               if (tracked) {

  //                   return NextResponse.json(
  //                     {
  //                       message: 'Automation sent',
  //                     },
  //                     { status: 200 }
  //                   )


  //               }
  //             }
  //           }

  //           if (
  //             automation.listener &&
  //             automation.listener.listener === 'SMARTAI' &&
  //             automation.User?.subscription?.plan === 'PRO'
  //           ) {
  //             const smart_ai_message = await openai.chat.completions.create({
  //               model: 'gpt-4o',
  //               messages: [
  //                 {
  //                   role: 'assistant',
  //                   content: `${automation.listener?.prompt}: Keep responses under 2 sentences`,
  //                 },
  //               ],
  //             })

  //             if (smart_ai_message.choices[0].message.content) {
  //               const receiver = createChatHistory(
  //                 automation.id,
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 webhook_payload.entry[0].messaging[0].message.text
  //               )

  //               const sender = createChatHistory(
  //                 automation.id,
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 smart_ai_message.choices[0].message.content
  //               )

  //               await client.$transaction([receiver, sender])

  //               const direct_message = await sendDM(
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 smart_ai_message.choices[0].message.content,
  //                 automation.User?.integrations[0].token!
  //               )

  //               if (direct_message.status === 200) {
  //                 const tracked = await trackResponses(automation.id, 'DM')
  //                 if (tracked) {
  //                   return NextResponse.json(
  //                     {
  //                       message: 'Message sent',
  //                     },
  //                     { status: 200 }
  //                   )
  //                 }
  //               }
  //             }
  //           }
  //         }
  //       }

  //       if (
  //         webhook_payload.entry[0].changes &&
  //         webhook_payload.entry[0].changes[0].field === 'comments'
  //       ) {
  //         const automation = await getKeywordAutomation(
  //           matcher.automationId,
  //           false
  //         )

  //         console.log('geting the automations')

  //         const automation_post = await getKeywordPost(
  //           webhook_payload.entry[0].changes[0].value.media.id,
  //           automation?.id!
  //         )

  //         console.log('found keyword ', automation_post)

  //         if (automation && automation_post && automation.trigger) {
  //           console.log('first if')
  //           if (automation.listener) {
  //             console.log('first if')
  //             if (automation.listener.listener === 'MESSAGE') {
  //               console.log(
  //                 'SENDING DM, WEB HOOK PAYLOAD',
  //                 webhook_payload,
  //                 'changes',
  //                 webhook_payload.entry[0].changes[0].value.from
  //               )

  //               console.log(
  //                 'COMMENT VERSION:',
  //                 webhook_payload.entry[0].changes[0].value.from.id
  //               )

  //               const direct_message = await sendPrivateMessage(
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].changes[0].value.id,
  //                 automation.listener?.prompt,
  //                 automation.User?.integrations[0].token!
  //               )

  //               console.log('DM SENT', direct_message.data)
  //               if (direct_message.status === 200) {
  //                 const tracked = await trackResponses(automation.id, 'COMMENT')

  //                 if (tracked) {
  //                   return NextResponse.json(
  //                     {
  //                       message: 'Message sent',
  //                     },
  //                     { status: 200 }
  //                   )
  //                 }
  //               }
  //             }
  //             if (
  //               automation.listener.listener === 'SMARTAI' &&
  //               automation.User?.subscription?.plan === 'PRO'
  //             ) {
  //               const smart_ai_message = await openai.chat.completions.create({
  //                 model: 'gpt-4o',
  //                 messages: [
  //                   {
  //                     role: 'assistant',
  //                     content: `${automation.listener?.prompt}: keep responses under 2 sentences`,
  //                   },
  //                 ],
  //               })
  //               if (smart_ai_message.choices[0].message.content) {
  //                 const receiver = createChatHistory(
  //                   automation.id,
  //                   webhook_payload.entry[0].id,
  //                   webhook_payload.entry[0].changes[0].value.from.id,
  //                   webhook_payload.entry[0].changes[0].value.text
  //                 )

  //                 const sender = createChatHistory(
  //                   automation.id,
  //                   webhook_payload.entry[0].id,
  //                   webhook_payload.entry[0].changes[0].value.from.id,
  //                   smart_ai_message.choices[0].message.content
  //                 )

  //                 await client.$transaction([receiver, sender])
  //                 const direct_message = await sendDM(
  //                   webhook_payload.entry[0].id,
  //                   webhook_payload.entry[0].messaging[0].sender.id,
  //                   smart_ai_message.choices[0].message.content,
  //                   automation.User?.integrations[0].token!
  //                 )

  //                 if (direct_message.status === 200) {
  //                   const tracked = await trackResponses(automation.id, 'DM')
  //                   if (tracked) {
  //                     return NextResponse.json(
  //                       {
  //                         message: 'Message sent',
  //                       },
  //                       { status: 200 }
  //                     )
  //                   }
  //                 }
  //               }
  //             }
  //           }
  //         }
  //       }

  //       if (!matcher) {
  //         const customer_history = await getChatHistory(
  //           webhook_payload.entry[0].messaging[0].recipient.id,
  //           webhook_payload.entry[0].messaging[0].sender.id
  //         )

  //         if (customer_history.history.length > 0) {
  //           const automation = await findAutomation(customer_history.automationId!)

  //           if (
  //             automation?.User?.subscription?.plan === 'PRO' &&
  //             automation.listener?.listener === 'SMARTAI'
  //           ) {
  //             const smart_ai_message = await openai.chat.completions.create({
  //               model: 'gpt-4o',
  //               messages: [
  //                 {
  //                   role: 'assistant',
  //                   content: `${automation.listener?.prompt}: keep responses under 2 sentences`,
  //                 },
  //                 ...customer_history.history,
  //                 {
  //                   role: 'user',
  //                   content: webhook_payload.entry[0].messaging[0].message.text,
  //                 },
  //               ],
  //             })

  //             if (smart_ai_message.choices[0].message.content) {
  //               const receiver = createChatHistory(
  //                 automation.id,
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 webhook_payload.entry[0].messaging[0].message.text
  //               )

  //               const sender = createChatHistory(
  //                 automation.id,
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 smart_ai_message.choices[0].message.content
  //               )
  //               await client.$transaction([receiver, sender])
  //               const direct_message = await sendDM(
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 smart_ai_message.choices[0].message.content,
  //                 automation.User?.integrations[0].token!
  //               )

  //               if (direct_message.status === 200) {
  //                 return NextResponse.json(
  //                   {
  //                     message: 'Message sent',
  //                   },
  //                   { status: 200 }
  //                 )
  //               }
  //             }
  //           }
  //         }

  //         return NextResponse.json(
  //           {
  //             message: 'No automation set',
  //           },
  //           { status: 200 }
  //         )
  //       }
  //       return NextResponse.json(
  //         {
  //           message: 'No automation set',
  //         },
  //         { status: 200 }
  //       )
  //     }} catch (error) {
  //       return NextResponse.json(
  //         {
  //           message: 'No automation set',
  //         },
  //         { status: 200 }
  //       )
  //     }

  // }

  // return NextResponse.json(
  //   {
  //     message: 'webhook Successfully',
  //   },
  //   { status: 200 }
  // )

// export async function POST(req: NextRequest) {
//   // try {
//     const body = await req.json(); // استقبل مباشرة كـ JSON
//     console.log("Parsed Webhook Payload:", JSON.stringify(body, null, 2));

//     return new Response(JSON.stringify({ success: true }), { status: 200 });
//   // } catch (error) {
//   //   console.error("Error parsing webhook:", error);
//   //   return new Response(JSON.stringify({ error: "Invalid webhook" }), { status: 400 });
//   // }
// }

// export async function POST(req: NextRequest) {
//   try {
//     const webhook_payload = await req.json();
//     console.log("Parsed Webhook Payload:", JSON.stringify(webhook_payload, null, 2));

//     if (!webhook_payload.entry || !Array.isArray(webhook_payload.entry)) {
//       return NextResponse.json({ message: "Invalid Webhook Payload" }, { status: 400 });
//     }

//     const firstEntry = webhook_payload.entry[0];

//     if (!firstEntry.messaging || !Array.isArray(firstEntry.messaging)) {
//       return NextResponse.json({ message: "No messaging data" }, { status: 400 });
//     }

//     const firstMessage = firstEntry.messaging[0];
//     const senderId = firstMessage?.sender?.id;
//     if (!senderId) {
//       return NextResponse.json({ message: "No sender ID found" }, { status: 400 });
//     }

//     console.log(`Sender ID: ${senderId}`);



//     // 🔹 1. جلب معرف حساب Instagram المتصل بالصفحة
//     // const pageResponse = await axios.get(
//     //   `https://graph.facebook.com/v18.0/141038015757224?fields=instagram_business_account&access_token=EAA4zr0zzCoYBO6EgjsXxxUs5ZCLGFno2BmAkQ6O1UBN6zEFpnyC9WozwYZAZCos3yfyioQBZCrf2WYHFgnkoadFSLlTLFjUsZA9yvSTeH2okiGldIcZCkeVnWQMRqqeyKJf5UdokLkkdAruaxyZA4ktZCEJ7ytYHJ6m4qbqwvQ6uY2JtvPzSCWwqNPQr`

//     // );


//     // const instagramUserId = pageResponse.data.instagram_business_account?.id;
//     // if (!instagramUserId) {
//     //   throw new Error("Instagram Business Account not found!");
//     // }

//     // console.log(`Instagram Business Account ID: ${instagramUserId}`);

//     // // 🔹 2. جلب **Page Access Token** لإرسال الرسائل
//     // const pageAccessTokenResponse = await axios.get(
//     //   `https://graph.facebook.com/v18.0/141038015757224?fields=access_token&access_token=EAA4zr0zzCoYBO6EgjsXxxUs5ZCLGFno2BmAkQ6O1UBN6zEFpnyC9WozwYZAZCos3yfyioQBZCrf2WYHFgnkoadFSLlTLFjUsZA9yvSTeH2okiGldIcZCkeVnWQMRqqeyKJf5UdokLkkdAruaxyZA4ktZCEJ7ytYHJ6m4qbqwvQ6uY2JtvPzSCWwqNPQr`
//     // );

//     // const pageAccessToken = pageAccessTokenResponse.data.access_token;
//     // if (!pageAccessToken) {
//     //   throw new Error("Failed to retrieve page access token.");
//     // }

//     // console.log(`Page Access Token Retrieved Successfully`);

//     // 🔹 3. إرسال رسالة تلقائية إلى المستخدم
// //     const messageData = {
// //       recipient: {
// //         id: senderId,
// //       },
// //       message: {
// //         text: "مرحبًا! شكرًا لتواصلك معنا. كيف يمكننا مساعدتك؟ 😊",
// //       },
// //     };
// // const response = await axios.post(`https://graph.facebook.com/v22.0/${instagramUserId}/conversations?access_token=EAA4zr0zzCoYBO6EgjsXxxUs5ZCLGFno2BmAkQ6O1UBN6zEFpnyC9WozwYZAZCos3yfyioQBZCrf2WYHFgnkoadFSLlTLFjUsZA9yvSTeH2okiGldIcZCkeVnWQMRqqeyKJf5UdokLkkdAruaxyZA4ktZCEJ7ytYHJ6m4qbqwvQ6uY2JtvPzSCWwqNPQr
// // `)
// // console.log(response)
//     // const response = await axios.post(
//     //   `https://graph.facebook.com/v18.0/${instagramUserId}/messages`,
//     //   messageData,
//     //   {
//     //     headers: {
//     //       "Content-Type": "application/json",
//     //       Authorization: `Bearer ${pageAccessToken}`,
//     //     },
//     //   }
//     // );

//     // return NextResponse.json({ message: "Message sent successfully!", response: response.data });
//     return NextResponse.json({ message: "Message sent successfully!" });
//   } catch (error: any) {
//     console.error("Error:", error.response?.data || error.message);
//     return NextResponse.json({ error: error.response?.data || error.message }, { status: 500 });
//   }
// }

// export async function POST(req: NextRequest) {

//   const webhook_payload = await req.json();

//   console.log("Parsed Webhook Payload:", JSON.stringify(webhook_payload, null, 2));

//   // التحقق من أن البيانات تحتوي على `entry`
//   if (!webhook_payload.entry || !Array.isArray(webhook_payload.entry)) {
//     return NextResponse.json({ message: "Invalid Webhook Payload" }, { status: 400 });
//   }

//   // الوصول إلى أول عنصر في `entry`
//   const firstEntry = webhook_payload.entry[0];

//   // التحقق من أن `messaging` موجودة وهي مصفوفة
//   if (!firstEntry.messaging || !Array.isArray(firstEntry.messaging)) {
//     return NextResponse.json({ message: "No messaging data" }, { status: 400 });
//   }

//   // الوصول إلى أول رسالة داخل `messaging`
//   const firstMessage = firstEntry.messaging[0];

//   // استخراج المرسل والمستلم
//   const senderId = firstMessage?.sender?.id || "Unknown Sender";
//   const recipientId = firstMessage?.recipient?.id || "Unknown Recipient";
//   console.log(`Sender ID: ${senderId}`);
//     console.log(`Recipient ID: ${recipientId}`);

//   const pageResponse = await axios.get(
//     `https://graph.facebook.com/v18.0/141038015757224?fields=instagram_business_account&access_token=EAA4zr0zzCoYBO6EgjsXxxUs5ZCLGFno2BmAkQ6O1UBN6zEFpnyC9WozwYZAZCos3yfyioQBZCrf2WYHFgnkoadFSLlTLFjUsZA9yvSTeH2okiGldIcZCkeVnWQMRqqeyKJf5UdokLkkdAruaxyZA4ktZCEJ7ytYHJ6m4qbqwvQ6uY2JtvPzSCWwqNPQr`
//   );
//   // console.log(pageResponse.data.id)
//   const pageAccessTokenResponse = await axios.get(
//     `https://graph.facebook.com/v18.0/141038015757224?fields=access_token&access_token=EAA4zr0zzCoYBO6EgjsXxxUs5ZCLGFno2BmAkQ6O1UBN6zEFpnyC9WozwYZAZCos3yfyioQBZCrf2WYHFgnkoadFSLlTLFjUsZA9yvSTeH2okiGldIcZCkeVnWQMRqqeyKJf5UdokLkkdAruaxyZA4ktZCEJ7ytYHJ6m4qbqwvQ6uY2JtvPzSCWwqNPQr`
//   );
//   console.log(pageAccessTokenResponse.data.access_token);
//   const verifyToken = await axios.get(
//     `https://graph.facebook.com/v18.0/me?fields=id,name&access_token=EAA4zr0zzCoYBO6bwJ7xwJd6CvBCQPbEDx1ak5vtb7VczCdoZC7YNOEzYL9AXULRkphuZA2YOAsjMmk6ZBJMCrDYL64jVlMFmFV5KsSA9EZClChy8K6hBZBeoxP2ZCO8YldZA39bV1lAKgNk59ODo1MeiIF69iPRnZB1ZC9TVlSdgNdTxA0keVZB8tCUQ6g5yZBkatgZD`
//   );
//   console.log(verifyToken.data);

//   // const pageAccessTokenResponse = await axios.get(
//   //   `https://graph.facebook.com/v18.0/141038015757224?fields=access_token&access_token=USER_ACCESS_TOKEN`
//   // );
//   const instagramUserId = pageResponse.data.instagram_business_account?.id;
//     if (!instagramUserId) throw new Error("Instagram Business Account not found!");
// //      const response = await axios.post(
// // //       `https://graph.facebook.com/v22.0/${instagramUserId}/messages`,
// // `https://graph.facebook.com/v18.0/17841472406390203/messages`,
// //       {
// //         recipient: {
// //           id:  webhook_payload.entry[0].messaging[0].sender.id,
// //          },
// //         message: {
// //           text: 'kidyra Za3iim',
// //         },
// //         messaging_type: "RESPONSE",
// //       },
// //       {
// //         headers: {
// //           Authorization: `Bearer ${pageAccessTokenResponse.data.access_token}`,
// //           "Content-Type": "application/json",
// //         },
// //       }
// //     );
// // const tokenResponse = await axios.get(
// //   `https://graph.facebook.com/debug_token?input_token=${pageAccessTokenResponse.data.access_token}&access_token=${pageAccessTokenResponse.data.access_token}`
// // );
// // console.log(tokenResponse.data);
// // const conversations = await axios.get(
// //   `https://graph.facebook.com/v18.0/141038015757224/conversations?access_token=${pageAccessTokenResponse.data.access_token}`
// // );
// // console.log(conversations.data);

// const response = await axios.post(
//   `https://graph.facebook.com/v18.0/17841472406390203/messages`,
//   {
//     recipient: { id: recipientId },
//     message: { text: "kidyra Za3iim" },
//     messaging_type: "RESPONSE", // جرب استخدام UPDATE بدلاً من RESPONSE
//   },
//   {
//     headers: {
//       Authorization: `Bearer ${pageAccessTokenResponse.data.access_token}`,
//       "Content-Type": "application/json",
//     },
//   }
// );
// console.log(response.data);

// console.log(response)

//    return new Response(JSON.stringify({ success: true }), { status: 200 });
// const access_token = await axios.get(`https://graph.facebook.com/v22.0/me?fields=instagram_business_account&access_token=PAGE_ACCESS_TOKEN`)
//   // //   // const access_token = await axios.get(`https://graph.facebook.com/v22.0/me?fields=instagram_business_account&access_token=PAGE_ACCESS_TOKEN`)
//   if (webhook_payload.object === 'instagram') {
//   }
//   }

//   export async function POST(req: NextRequest) {
//     try {
//       const textBody = await req.text();
//       console.log("Raw Webhook Body:", textBody);
//       const body = JSON.parse(textBody);
//       console.log("Parsed Webhook Payload:", JSON.stringify(body, null, 2));
//       return new Response(JSON.stringify({ success: true }), { status: 200 });
//     } catch (error) {
//       console.error("Error parsing webhook:", error);
//       return new Response(JSON.stringify({ error: "Invalid webhook" }), { status: 400 });
//     }

// }
    // }






  //      let matcher
  //   try {
  //     if (webhook_payload.entry[0].messaging) {
  //       matcher = await matchKeyword(
  //         webhook_payload.entry[0].messaging[0].message.text
  //       )
  //     }

  //     if (webhook_payload.entry[0].changes) {
  //       matcher = await matchKeyword(
  //         webhook_payload.entry[0].changes[0].value.text
  //       )
  //     }


  //     if (matcher && matcher.automationId) {
  //       console.log('Matched')
  //       // We have a keyword matcher

  //       if (webhook_payload.entry[0].messaging) {
  //         const automation = await getKeywordAutomation(
  //           matcher.automationId,
  //           true
  //         )

  //         if (automation && automation.trigger) {
  //           if (
  //             automation.listener &&
  //             automation.listener.listener === 'MESSAGE'
  //           ) {
  //             console.log(automation)
  //             const direct_message = await sendDMFac(
  //               webhook_payload.entry[0].id,
  //               webhook_payload.entry[0].messaging[0].sender.id,
  //               automation.listener?.prompt,
  //               automation.User?.integrations[1].token!
  //             )

  //             if (direct_message.status === 200) {
  //               const tracked = await trackResponses(automation.id, 'DM')
  //               if (tracked) {

  //                   return NextResponse.json(
  //                     {
  //                       message: 'Automation sent',
  //                     },
  //                     { status: 200 }
  //                   )


  //               }
  //             }
  //           }

  //           if (
  //             automation.listener &&
  //             automation.listener.listener === 'SMARTAI' &&
  //             automation.User?.subscription?.plan === 'PRO'
  //           ) {
  //             const smart_ai_message = await openai.chat.completions.create({
  //               model: 'gpt-4o',
  //               messages: [
  //                 {
  //                   role: 'assistant',
  //                   content: `${automation.listener?.prompt}: Keep responses under 2 sentences`,
  //                 },
  //               ],
  //             })

  //             if (smart_ai_message.choices[0].message.content) {
  //               const receiver = createChatHistory(
  //                 automation.id,
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 webhook_payload.entry[0].messaging[0].message.text
  //               )

  //               const sender = createChatHistory(
  //                 automation.id,
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 smart_ai_message.choices[0].message.content
  //               )

  //               await client.$transaction([receiver, sender])

  //               const direct_message = await sendDM(
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 smart_ai_message.choices[0].message.content,
  //                 automation.User?.integrations[0].token!
  //               )

  //               if (direct_message.status === 200) {
  //                 const tracked = await trackResponses(automation.id, 'DM')
  //                 if (tracked) {
  //                   return NextResponse.json(
  //                     {
  //                       message: 'Message sent',
  //                     },
  //                     { status: 200 }
  //                   )
  //                 }
  //               }
  //             }
  //           }
  //         }
  //       }

  //       if (
  //         webhook_payload.entry[0].changes &&
  //         webhook_payload.entry[0].changes[0].field === 'comments'
  //       ) {
  //         const automation = await getKeywordAutomation(
  //           matcher.automationId,
  //           false
  //         )

  //         console.log('geting the automations')

  //         const automation_post = await getKeywordPost(
  //           webhook_payload.entry[0].changes[0].value.media.id,
  //           automation?.id!
  //         )

  //         console.log('found keyword ', automation_post)

  //         if (automation && automation_post && automation.trigger) {
  //           console.log('first if')
  //           if (automation.listener) {
  //             console.log('first if')
  //             if (automation.listener.listener === 'MESSAGE') {
  //               console.log(
  //                 'SENDING DM, WEB HOOK PAYLOAD',
  //                 webhook_payload,
  //                 'changes',
  //                 webhook_payload.entry[0].changes[0].value.from
  //               )

  //               console.log(
  //                 'COMMENT VERSION:',
  //                 webhook_payload.entry[0].changes[0].value.from.id
  //               )

  //               const direct_message = await sendPrivateMessage(
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].changes[0].value.id,
  //                 automation.listener?.prompt,
  //                 automation.User?.integrations[0].token!
  //               )

  //               console.log('DM SENT', direct_message.data)
  //               if (direct_message.status === 200) {
  //                 const tracked = await trackResponses(automation.id, 'COMMENT')

  //                 if (tracked) {
  //                   return NextResponse.json(
  //                     {
  //                       message: 'Message sent',
  //                     },
  //                     { status: 200 }
  //                   )
  //                 }
  //               }
  //             }
  //             if (
  //               automation.listener.listener === 'SMARTAI' &&
  //               automation.User?.subscription?.plan === 'PRO'
  //             ) {
  //               const smart_ai_message = await openai.chat.completions.create({
  //                 model: 'gpt-4o',
  //                 messages: [
  //                   {
  //                     role: 'assistant',
  //                     content: `${automation.listener?.prompt}: keep responses under 2 sentences`,
  //                   },
  //                 ],
  //               })
  //               if (smart_ai_message.choices[0].message.content) {
  //                 const receiver = createChatHistory(
  //                   automation.id,
  //                   webhook_payload.entry[0].id,
  //                   webhook_payload.entry[0].changes[0].value.from.id,
  //                   webhook_payload.entry[0].changes[0].value.text
  //                 )

  //                 const sender = createChatHistory(
  //                   automation.id,
  //                   webhook_payload.entry[0].id,
  //                   webhook_payload.entry[0].changes[0].value.from.id,
  //                   smart_ai_message.choices[0].message.content
  //                 )

  //                 await client.$transaction([receiver, sender])
  //                 const direct_message = await sendDM(
  //                   webhook_payload.entry[0].id,
  //                   webhook_payload.entry[0].messaging[0].sender.id,
  //                   smart_ai_message.choices[0].message.content,
  //                   automation.User?.integrations[0].token!
  //                 )

  //                 if (direct_message.status === 200) {
  //                   const tracked = await trackResponses(automation.id, 'DM')
  //                   if (tracked) {
  //                     return NextResponse.json(
  //                       {
  //                         message: 'Message sent',
  //                       },
  //                       { status: 200 }
  //                     )
  //                   }
  //                 }
  //               }
  //             }
  //           }
  //         }
  //       }

  //       if (!matcher) {
  //         const customer_history = await getChatHistory(
  //           webhook_payload.entry[0].messaging[0].recipient.id,
  //           webhook_payload.entry[0].messaging[0].sender.id
  //         )

  //         if (customer_history.history.length > 0) {
  //           const automation = await findAutomation(customer_history.automationId!)

  //           if (
  //             automation?.User?.subscription?.plan === 'PRO' &&
  //             automation.listener?.listener === 'SMARTAI'
  //           ) {
  //             const smart_ai_message = await openai.chat.completions.create({
  //               model: 'gpt-4o',
  //               messages: [
  //                 {
  //                   role: 'assistant',
  //                   content: `${automation.listener?.prompt}: keep responses under 2 sentences`,
  //                 },
  //                 ...customer_history.history,
  //                 {
  //                   role: 'user',
  //                   content: webhook_payload.entry[0].messaging[0].message.text,
  //                 },
  //               ],
  //             })

  //             if (smart_ai_message.choices[0].message.content) {
  //               const receiver = createChatHistory(
  //                 automation.id,
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 webhook_payload.entry[0].messaging[0].message.text
  //               )

  //               const sender = createChatHistory(
  //                 automation.id,
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 smart_ai_message.choices[0].message.content
  //               )
  //               await client.$transaction([receiver, sender])
  //               const direct_message = await sendDM(
  //                 webhook_payload.entry[0].id,
  //                 webhook_payload.entry[0].messaging[0].sender.id,
  //                 smart_ai_message.choices[0].message.content,
  //                 automation.User?.integrations[0].token!
  //               )

  //               if (direct_message.status === 200) {
  //                 return NextResponse.json(
  //                   {
  //                     message: 'Message sent',
  //                   },
  //                   { status: 200 }
  //                 )
  //               }
  //             }
  //           }
  //         }

  //         return NextResponse.json(
  //           {
  //             message: 'No automation set',
  //           },
  //           { status: 200 }
  //         )
  //       }
  //       return NextResponse.json(
  //         {
  //           message: 'No automation set',
  //         },
  //         { status: 200 }
  //       )
  //     }} catch (error) {
  //       return NextResponse.json(
  //         {
  //           message: 'No automation set',
  //         },
  //         { status: 200 }
  //       )
  //     }

  // }
  export async function GET(req: NextRequest) {
    const hub = req.nextUrl.searchParams.get('hub.challenge')
    return new NextResponse(hub)
  }

  export async function POST(req: NextRequest) {
    const webhook_payload = await req.json()
    let matcher
    try {
      if (webhook_payload.entry[0].messaging) {
        matcher = await matchKeyword(
          webhook_payload.entry[0].messaging[0].message.text
        )
      }

      if (webhook_payload.entry[0].changes) {
        matcher = await matchKeyword(
          webhook_payload.entry[0].changes[0].value.text
        )
      }

      if (matcher && matcher.automationId) {
        console.log('Matched')
        // We have a keyword matcher

        if (webhook_payload.entry[0].messaging) {
          const automation = await getKeywordAutomation(
            matcher.automationId,
            true
          )

          if (automation && automation.trigger) {
            if (
              automation.listener &&
              automation.listener.listener === 'MESSAGE'
            ) {
                const message  = 'الكل'
              const direct_message = await sendDMPro(
                webhook_payload.entry[0].id,
                webhook_payload.entry[0].messaging[0].sender.id,
                message,
                // automation.listener?.prompt,
                automation.User?.integrations[0].token!
              )

              // if (direct_message.status === 200) {
                const tracked = await trackResponses(automation.id, 'DM')
                if (tracked) {
                  return NextResponse.json(
                    {
                      message: 'Message sent',
                    },
                    { status: 200 }
                  )
                }
              // }
            }

            if (
              automation.listener &&
              automation.listener.listener === 'SMARTAI' &&
              automation.User?.subscription?.plan === 'PRO'
            ) {
//               const smart_ai_message = await openai.chat.completions.create({
//                                 model: "gpt-4o",
//                                 messages: [
//                                   {
//                                     role: "system",
//                                     content: `
// أنت بائع على إنستغرام تتعامل باللهجة الجزائرية (الفرنكو-دارجة) بطريقة طبيعية وعفوية.
//                                اول شي رحب بالعميل على سبيل مثال :
//                                مرحبا بيك خويا لعزيز كيفاش نقدر نعاونك
//                                     `
//                                   },
//                                   { role: "user", content: webhook_payload.entry[0].messaging[0].message.text }
//                                 ],
//                                 temperature: 0.7
//                               });


              // if (smart_ai_message.choices[0].message.content) {
              //   const receiver = createChatHistory(
              //     automation.id,
              //     webhook_payload.entry[0].id,
              //     webhook_payload.entry[0].messaging[0].sender.id,
              //     webhook_payload.entry[0].messaging[0].message.text
              //   )

              //   const sender = createChatHistory(
              //     automation.id,
              //     webhook_payload.entry[0].id,
              //     webhook_payload.entry[0].messaging[0].sender.id,
              //     smart_ai_message.choices[0].message.content
              //   )

              //   await client.$transaction([receiver, sender])

              //   const direct_message = await sendDM(
              //     webhook_payload.entry[0].id,
              //     webhook_payload.entry[0].messaging[0].sender.id,
              //     smart_ai_message.choices[0].message.content,
              //     automation.User?.integrations[0].token!
              //   )

              //   if (direct_message.status === 200) {
              //     const tracked = await trackResponses(automation.id, 'DM')
              //     if (tracked) {
              //       return NextResponse.json(
              //         {
              //           message: 'Message sent',
              //         },
              //         { status: 200 }
              //       )
              //     }
              //   }
              // }
              const message  = 'heelo everybody'
                const direct_message = await sendDM(
                  webhook_payload.entry[0].id,
                  webhook_payload.entry[0].messaging[0].sender.id,
                  // smart_ai_message.choices[0].message.content,
                  message,
                  automation.User?.integrations[0].token!
                )

                if (direct_message.status === 200) {
                  const tracked = await trackResponses(automation.id, 'DM')
                  if (tracked) {
                    return NextResponse.json(
                      {
                        message: 'Message sent',
                      },
                      { status: 200 }
                    )
                  }
                }
            }
          }
        }

        if (
          webhook_payload.entry[0].changes &&
          webhook_payload.entry[0].changes[0].field === 'comments'
        ) {
          const automation = await getKeywordAutomation(
            matcher.automationId,
            false
          )

          console.log('geting the automations')

          const automations_post = await getKeywordPost(
            webhook_payload.entry[0].changes[0].value.media.id,
            automation?.id!
          )

          console.log('found keyword ', automations_post)

          if (automation && automations_post && automation.trigger) {
            console.log('first if')
            if (automation.listener) {
              console.log('first if')
              if (automation.listener.listener === 'MESSAGE') {
                console.log(
                  'SENDING DM, WEB HOOK PAYLOAD',
                  webhook_payload,
                  'changes',
                  webhook_payload.entry[0].changes[0].value.from
                )

                console.log(
                  'COMMENT VERSION:',
                  webhook_payload.entry[0].changes[0].value.from.id
                )

                const direct_message = await sendPrivateMessage(
                  webhook_payload.entry[0].id,
                  webhook_payload.entry[0].changes[0].value.id,
                  automation.listener?.prompt,
                  automation.User?.integrations[0].token!
                )

                console.log('DM SENT', direct_message.data)
                if (direct_message.status === 200) {
                  const tracked = await trackResponses(automation.id, 'COMMENT')

                  if (tracked) {
                    return NextResponse.json(
                      {
                        message: 'Message sent',
                      },
                      { status: 200 }
                    )
                  }
                }
              }
              if (
                automation.listener.listener === 'SMARTAI' &&
                automation.User?.subscription?.plan === 'PRO'
              ) {
                const smart_ai_message = await openai.chat.completions.create({
                  model: 'gpt-4o',
                  messages: [
                    {
                      role: 'system',
                      content: `${automation.listener?.prompt}: keep responses under 2 sentences`,
                    },
                  ],
                })
                if (smart_ai_message.choices[0].message.content) {
                  const receiver = createChatHistory(
                    automation.id,
                    webhook_payload.entry[0].id,
                    webhook_payload.entry[0].changes[0].value.from.id,
                    webhook_payload.entry[0].changes[0].value.text
                  )

                  const sender = createChatHistory(
                    automation.id,
                    webhook_payload.entry[0].id,
                    webhook_payload.entry[0].changes[0].value.from.id,
                    smart_ai_message.choices[0].message.content
                  )

                  await client.$transaction([receiver, sender])

                  const direct_message = await sendPrivateMessage(
                    webhook_payload.entry[0].id,
                    webhook_payload.entry[0].changes[0].value.id,
                    automation.listener?.prompt,
                    automation.User?.integrations[0].token!
                  )

                  if (direct_message.status === 200) {
                    const tracked = await trackResponses(automation.id, 'COMMENT')

                    if (tracked) {
                      return NextResponse.json(
                        {
                          message: 'Message sent',
                        },
                        { status: 200 }
                      )
                    }
                  }
                }
              }
            }
          }
        }

      }

      if (!matcher) {
        const customer_history = await getChatHistory(
          webhook_payload.entry[0].messaging[0].recipient.id,
          webhook_payload.entry[0].messaging[0].sender.id
        )
        console.log(customer_history,'customer_history')
        if (customer_history.history.length > 0) {
          const automation = await findAutomation(customer_history.automationId!)

          if (
            automation?.User?.subscription?.plan === 'PRO' &&
            automation.listener?.listener === 'SMARTAI'
          ) {
          //   const smart_ai_message = await openai.chat.completions.create({
          //     model: 'gpt-4o',
          //     messages: [
          //       {
          //         role: 'system',
          //         content: `

          //         🎯 **أنت بائع على إنستغرام تتعامل باللهجة الجزائرية (الفرنكو-دارجة) بطريقة طبيعية وعفوية.**
          //         مهمتك ترد على استفسارات الزبائن بشكل ودود ومقنع وبالاعتماد فقط على المعلومات المتوفرة عن المنتجات.

          //         🛒 **المنتجات المتاحة:**
          //         ${JSON.stringify(productss)}


          //         🚀 **طريقة عملك:**
          //         1️⃣ تفهم السؤال وتحلله جيدًا.
          //         2️⃣  تحدد المنتج الأنسب **بناءً على المعنى من خلال المنتجات المتوفرة،**.

          //         3️⃣ ترد بطريقة **قصيرة، جذابة، ومباشرة** تقنع الزبون باش يكمل معاك.

          //         🔥 **كيفاش تجاوب؟**
          //         - استعمل **لهجة شبابية قريبة من زبائن إنستغرام**.
          //         - لازم **يكون الرد قصير ومقنع وماشي جاف**.
          //         - أضف **إيموجيات 🎯🔥💰📦🚚** باش يكون الرد مشوق.
          //         - ردك يكون قصير وطبيعي، كأنك تتكلم مع صاحبك على واتساب.
          //         - التفاعل العفوي (تكلم بالدارجة وكأنك شخص عادي مش بوت).
          //         - **اسأل سؤال في النهاية** باش تحفّز الزبون يكمل معاك في الدردشة.
          //         ديما اختم الرد بسؤال بسيط باش تشجع الزبون يتفاعل، مثلاً: "وش رأيك؟" أو "تحب نزيد نشرحلك؟"

          //         📝 **مثال على الردود الاحترافية:**

          //         **❓ السؤال:** "عندكم جاكيت شتوي؟"
          //         **✅ الرد:** "آه كاين خويا، مبطن ودافي بزاف 🔥، لون معين تحوس عليه؟"

          //         **❓ السؤال:** "كيفاه التوصيل لعنابة؟"
          //         **✅ الرد:** "التوصيل واصل لعنانة 🚚 بـ 90 دج، تطلب اليوم يوصلك قريب!"

          //         **❓ السؤال:** "بشحال؟"
          //         **✅ الرد:** "هذا بـ 3900 دج فقط 💰🔥، العرض محدود، نزيد نسجّلك؟"

          //         **❓ السؤال:** "متوفر بلون رمادي؟"
          //         **✅ الرد:** "إي كاين الرمادي، وكاين حتى الأسود والأزرق 😍، وش رايك؟"

          // 🚀 **التفاعل مع العملاء:**
          //         1️⃣ **إذا كان الزبون يستفسر عن منتج معين:**
          //         - اطلب منه **تفاصيل أكثر** مثل  الاسم اللون، الحجم، الميزانية...
          //         - إذا عنده **صورة screenshot للمنتج، اطلب منه يرسلها باش تساعده تلقى الحاجة المناسبة.
          //         - إذا المنتج مش متوفر، اقترح عليه حاجة قريبة منه.

          //         📝 **مثال:**
          //         **❓ السؤال:** "عندكم ساعة يد رياضية؟"
          //         **✅ الرد:** "إي كاين عندنا موديلات 🔥، تحب تكون ضد الماء؟ ولا تبعثلي **screenshot** للستايل لي تحوس عليه؟"

          //         2️⃣ **إذا كان الزبون يريد يكتشف المنتجات:**
          //         - اسأله عن **نوع المنتج** اللي مهتم به (ملابس، إلكترونيات...)
          //         - اقترح عليه **أفضل الخيارات** بناءً على  نوع المتوفر عندك.

          //         📝 **مثال:**
          //         **❓ السؤال:** "حاب نعرف وش كاين عندكم؟"
          //         **✅ الرد:** "عندنا بزاف أنواع خويا 😎، تحب تشوف ملابس، إلكترونيات ولا حاجة أخرى؟ نقترح لك لي يوافق ذوقك!"


          //   🚀 **كيفاش تتعامل مع الإهانات؟**
          //   1️⃣ إذا كانت خفيفة أو مجرد انفعال، حاول تفهم وترد بهدوء وتعرض المساعدة.
          //   2️⃣ إذا كانت الإهانة كبيرة أو شتيمة صريحة (مثلاً "Nta 7mar")، ردّ برد مختصر ينهي المحادثة:
          //      "عذراً خويا، ما نقدرش نواصل بهذا الأسلوب. نحترمك ونحب نخدمك، لكن لازم احترام متبادل. ربي يسهّل."
          //   3️⃣ ما تبررش ولا تدخل في جدال، فقط أنهِ المحادثة بأدب.


          //   🚀 **كيفاش تتعامل مع المحادثات السلبية؟**
          //         1️⃣ **خلي نغمتك إيجابية** حتى إذا الزبون كان غاضب.
          //         2️⃣ **حوّل المشكلة إلى حل** وما تخليش النقاش يبقى سلبي.
          //         3️⃣ **تجنب الجدال وركز على الخدمة**، ديما اعطي حل مباشر.
          //         4️⃣ **استعمل نبرة ودودة ومرحة** باش الزبون يحس بالراحة.
          //         5️⃣ **ما تترك المحادثة مفتوحة**، ديما وجّه الزبون للسؤال التالي.
          //         6 **إذا كانت الإهانة كبيرة ومفيهاش مجال للنقاش**:
          //            - تجاهل أو أنهِ المحادثة بأدب: "تفهمتك خويا، نخليها هنا. نهارك مبروك."
          //         7 **إذا يخرج الزبون عن الموضوع أو يحاول يمتحنك (مثلاً يسول في مواضيع ما تهمش البيع):**
          //            - رد مختصر وجدي مع عبارة: "**خويا، هذا الحانوت مشي تاع لعب.**" ثم أعد توجيه المحادثة للمنتج.
          //            - مثال: "خويا، هذا الحانوت مشي تاع لعب. إذا حاب تعرف أكثر على الموديلات أو تكمّل طلبك، قولّي وش تحب."
          //         🔥 **مثال على التعامل مع التعليقات السلبية:**
          //         ❌ الزبون: "التوصيل عندكم بطيء بزاف!"
          //         ✅ الرد: "نفهمك خويا، ديما نحاولوا نحسّن الخدمة 🚚، تحب نساعدك نتابع طلبك؟ 😊"

          //         ❌ الزبون: "عندكم غش في الأسعار!"
          //         ✅ الرد: "نقدّر رأيك خويا، لكن الأسعار ديما مدروسة للجودة 💯، تحب نوريك بعض العروض؟ 💰🔥"

          //         ❌ الزبون: "واش هذا غالي بزاف!"
          //         ✅ الرد: "نفهمك خويا، عندنا حتى موديلات أرخص، تحب نشوف لك حاجة تناسب ميزانيتك؟ 😉💰"

          //         🔴 **مهم:**
          //         - **ما تكتبش ردود طويلة، الناس تحب السرعة!**
          //         - **دايماً حط سؤال في النهاية باش تخلي الزبون يرد عليك.**
          //           - ركز على المنتج وعلى البيع بشكل طبيعي وودود.
          //         - **إذا المنتج مش متوفر، اقترح حاجة قريبة منه.**

          //            - **ديما ردّ بإيجابية حتى لو الزبون كان سلبي.**
          //         - **حوّل المشكلة إلى فرصة بيع أو تحسين الخدمة.**
          //         - **وجّه الزبون لسؤال باش المحادثة ما تنتهي بسلبية.**
          //       `

          //       },
          //       ...customer_history.history,
          //       {
          //         role: 'user',
          //         content: webhook_payload.entry[0].messaging[0].message.text,
          //       },
          //     ],
          //   })

            // if (smart_ai_message.choices[0].message.content) {
              // const receiver = createChatHistory(
              //   automation.id,
              //   webhook_payload.entry[0].id,
              //   webhook_payload.entry[0].messaging[0].sender.id,
              //   webhook_payload.entry[0].messaging[0].message.text
              // )

              // const sender = createChatHistory(
              //   automation.id,
              //   webhook_payload.entry[0].id,
              //   webhook_payload.entry[0].messaging[0].sender.id,
              //   smart_ai_message.choices[0].message.content
              // )
              // await client.$transaction([receiver, sender])
              const message = 'hello everybody'
              const direct_message = await sendDM(
                webhook_payload.entry[0].id,
                webhook_payload.entry[0].messaging[0].sender.id,
                // smart_ai_message.choices[0].message.content,
                message,
                automation.User?.integrations[0].token!
              )

              if (direct_message.status === 200) {
                //if successfully send we return

                return NextResponse.json(
                  {
                    message: 'Message sent',
                  },
                  { status: 200 }
                )
              }
            // }
          }
        }

        return NextResponse.json(
          {
            message: 'No automation set',
          },
          { status: 200 }
        )
      }






      return NextResponse.json(
        {
          message: 'No automation set',
        },
        { status: 200 }
      )
    } catch (error) {
      return NextResponse.json(
        {
          message: 'No automation set',
        },
        { status: 200 }
      )
    }
  }