import { onCurrentUser } from '@/actions/user'
import { findUser } from '@/actions/user/queries'
import { NextResponse } from 'next/server';
import axios, { AxiosResponse } from 'axios';
import speech from '@google-cloud/speech';
import WebSocket from "ws";
// import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import { promisify } from "util";
import ffmpeg from 'fluent-ffmpeg';
import { exec } from 'child_process';
import util from 'util';
const execPromise = util.promisify(exec);
// import ffmpegPath from 'ffmpeg-static';
// import { promises as fsPromises } from 'fs';
// import { openai } from './openai';

import { getAudioUrl } from 'google-tts-api'; // Correct import
import { db } from './db';



// تعيين مسار ffmpeg

export const products = [
  {
    name:"المنتج الأول",
    keyword:"المنتج الأول",
    images:["D:/slide-webprodigies-main/public/469049580_122175974978045642_5897705904884074246_n-removebg-preview.png"],
  },
  {
    name:"المنتج الثاني",
    keyword: "المنتج الثاني" ,
     images:["D:/slide-webprodigies-main/public/469458466_122175974222045642_6964886445631191315_n-removebg-preview (1).png","D:/slide-webprodigies-main/public/469329302_122175974252045642_5499533271647298965_n-removebg-preview (1).png"],
  },
  {
    name:"المنتج الثالث",
    images:["D:/slide-webprodigies-main/public/469480014_122175974792045642_7426872608004948707_n-removebg-preview.png","D:/slide-webprodigies-main/public/469382155_122175974954045642_8131335868040064704_n-removebg-preview.png","D:/slide-webprodigies-main/public/469149017_122175974216045642_7866737120685358614_n-removebg-preview.png"],
    keyword:"المنتج الثالث",
  }
];









export type ProductKey = "المنتج الأول" | "المنتج الثاني" | "المنتج الثالث";


const productDetails: Record<ProductKey, {
  title: string;
  variations: {
    color: string;
    message: string;
    image_url: string;
    stock: number;
    additionalInfo: string;
  }[];
  buttons: { type: string; url?: string; title: string }[];
}> = {
  "المنتج الأول": {
    title: "Doudoune - تفاصيل",
    variations: [
      {
        color: "الرمادي",
        message: `
**Doudoune**
- اللون: رمادي أنيق.
- السعر: 4800 دج.
- التوصيل: متوفر في 58 ولاية.
- المخزون المتبقي: 5 قطع.`,
        image_url:`${process.env.NEXT_PUBLIC_HOST_URL}/469049580_122175974978045642_5897705904884074246_n.jpg`,
        stock: 5,
        additionalInfo: "نوع القماش: نايلون عالي الجودة من الخارج مع بطانة داخلية من الفرو الناعم، مقاومة للماء: نعم، مقاومة للرذاذ والبرد، الوزن: خفيفة جدًا ومثالية للاستخدام اليومي، التدفئة: مزودة ببطانة داخلية من الفرو للحفاظ على الدفء في الشتاء، التصميم: أنيق وعصري، متوفر بغطاء رأس قابل للإزالة، الراحة: ناعمة من الداخل، ولا تسبب التعرق، الجيوب: مزودة بجيوب جانبية بسحاب لحفظ الأغراض الشخصية، العلامة التجارية: HAILANDALE"
      },
    ],
    buttons: [
      {
      type: "web_url",
      url: "",
      title: "🔗 عرض المنتج"
      },
      {
        type: "web_url",
        url: "https://example.com/product-three",
        title: "📩 المزيد من التفاصيل"
      },
    {
      type: "web_url",
      url: "https://example.com/product-three",
      title: "🛒 اطلب الآن"
    }
  ]
  },
    "المنتج الثاني": {
    title: "Doudoune Espagnole - تفاصيل",
    variations: [
{
  color: "الرمادي",
    message: `
**Doudoune espagnole avec et sans capuche**
(كمية محدودة)
المقاسات: M, L, XL
 2900 DA
التوصيل: متوفر في 58 wilaya
رسوم التوصيل: تيارت 50 DA، عنابة 90 DA، باقي الولايات حسب المسافة.
    `,
    image_url:`${process.env.NEXT_PUBLIC_HOST_URL}/469329302_122175974252045642_5499533271647298965_n.jpg`,
      stock: 5,
      additionalInfo: "تصميم أنيق وعصري يناسب جميع الإطلالات، مزودة بسحاب أمامي عالي الجودة، الجوانب مبطنة لمزيد من العزل الحراري، خفيفة الوزن لكنها توفر دفئًا عاليًا، مصنوعة من قماش مقاوم للرياح والرطوبة، مثالية لفصل الشتاء والأنشطة الخارجية."

    },
    {
      color: "اسود",
        message: `
    **Doudoune espagnole avec et sans capuche**
    (كمية محدودة)
    المقاسات: M, L
     2900 DA
    التوصيل: متوفر في 58 wilaya
    رسوم التوصيل: تيارت 50 DA، عنابة 90 DA، باقي الولايات حسب المسافة.
        `,
        image_url:`${process.env.NEXT_PUBLIC_HOST_URL}/469458466_122175974222045642_6964886445631191315_n.jpg`,
          stock: 8,
          additionalInfo:"تصميم أنيق وعصري يناسب جميع الإطلالات، مزودة بسحاب أمامي عالي الجودة، الجوانب مبطنة لمزيد من العزل الحراري، خفيفة الوزن لكنها توفر دفئًا عاليًا، مصنوعة من قماش مقاوم للرياح والرطوبة، مثالية لفصل الشتاء والأنشطة الخارجية."

        },
    ],
    buttons: [
      {
      type: "web_url",
      url: "",
      title: "🔗 عرض المنتج"
      },
      {
        type: "web_url",
        url: "https://example.com/product-three",
        title: "📩 المزيد من التفاصيل"
      },
    {
      type: "web_url",
      url: "https://example.com/product-three",
      title: "🛒 اطلب الآن"
    }
  ]
  },
    "المنتج الثالث": {
        title: "جاكيت شتوي رجالي مبطن - تفاصيل",
        variations: [
          {
            color: "الأزرق",
        message: `
    **جاكيت شتوي رجالي مبطن**
    - الوصف: أنيق ودافئ، مصنوع من خامات عالية الجودة.
    - المواصفات: متوفر بألوان: الأزرق.
    - السعر: 3900 دج.
    - التوصيل: متوفر في 58 ولاية (رسوم حسب المسافة).
    - التوفر: 🔥 اطلبه الآن قبل نفاد الكمية!
        `,
        image_url:`${process.env.NEXT_PUBLIC_HOST_URL}/469480014_122175974792045642_7426872608004948707_n.jpg`,
        stock: 8,
        additionalInfo: "جاكيت شتوي مميز مع غطاء رأس عملي، مصنوع من خامات عالية الجودة للعزل الحراري، يوفر حماية مثالية من البرد والرياح، تصميم عصري مناسب لجميع الإطلالات، مزود بسحاب أمامي قوي وجيوب جانبية مريحة."
},
     {
  color: "الرمادي",
message: `
**جاكيت شتوي رجالي مبطن**
- الوصف: أنيق ودافئ، مصنوع من خامات عالية الجودة.
- المواصفات: متوفر بألوان: الرمادي.
- السعر: 3900 دج.
- التوصيل: متوفر في 58 ولاية (رسوم حسب المسافة).
- التوفر: 🔥 اطلبه الآن قبل نفاد الكمية!
`,
image_url:
`${process.env.NEXT_PUBLIC_HOST_URL}/469382155_122175974954045642_8131335868040064704_n.jpg`,
stock: 7,
additionalInfo: "جاكيت شتوي مميز مع غطاء رأس عملي، مصنوع من خامات عالية الجودة للعزل الحراري، يوفر حماية مثالية من البرد والرياح، تصميم عصري مناسب لجميع الإطلالات، مزود بسحاب أمامي قوي وجيوب جانبية مريحة."
},          {
  color: "الأسود",
message: `
**جاكيت شتوي رجالي مبطن**
- الوصف: أنيق ودافئ، مصنوع من خامات عالية الجودة.
- المواصفات: متوفر بألوان: الأسود.
- السعر: 3900 دج.
- التوصيل: متوفر في 58 ولاية (رسوم حسب المسافة).
- التوفر: 🔥 اطلبه الآن قبل نفاد الكمية!
`,
image_url:
`${process.env.NEXT_PUBLIC_HOST_URL}/469149017_122175974216045642_7866737120685358614_n.jpg`,
stock: 6,
additionalInfo: "جاكيت شتوي مميز مع غطاء رأس عملي، مصنوع من خامات عالية الجودة للعزل الحراري، يوفر حماية مثالية من البرد والرياح، تصميم عصري مناسب لجميع الإطلالات، مزود بسحاب أمامي قوي وجيوب جانبية مريحة."
},
        ],
          buttons: [
            {
            type: "web_url",
            url: "",
            title: "🔗 عرض المنتج"
            },
            {
              type: "web_url",
              url: "https://example.com/product-three",
              title: "📩 المزيد من التفاصيل"
            },
          {
            type: "web_url",
            url: "https://example.com/product-three",
            title: "🛒 اطلب الآن"
          }
        ]
      }
};


  export const sendDMPro = async (
    userId: string,
    receiverId: string,
    keyword: ProductKey | "الكل",
    token: string,
    productKey?: string,
    color?: string,
  ) => {
    console.log(keyword)
    if (productKey && color) {
      // نحول productKey إلى النوع ProductKey
      const pKey = productKey as ProductKey;
      const product = productDetails[pKey];
      if (product) {
        // ابحث عن الـvariation المناسب بناءً على اللون
        const variation = product.variations.find(v => v.color === color);
        if (variation) {
          // إرسال رسالة تحتوي على additionalInfo
          return await axios.post(
            `${process.env.INSTAGRAM_BASE_URL}/v22.0/${userId}/messages`,
            {
              recipient: { id: receiverId },
              message: {
                text: `📝 *تفاصيل إضافية عن ${product.title} (${variation.color}):*\n\n${variation.additionalInfo}`
              }
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
              }
            }
          );
        }
      }}
    if (keyword === "الكل") {
      const combinedElements = Object.entries(productDetails).map(([key, product]) => {
        const variation = product.variations[0]; // خذ أول Variation

        return {
          title: `${product.title} - ${variation.color}`,
          subtitle: variation.message,
          image_url: variation.image_url,
          buttons: product.buttons.map(button => {
            // إذا كان الزر هو "📩 المزيد من التفاصيل" نُحول الـtype إلى postback
            if (button.title === "📩 المزيد من التفاصيل") {
              return {
                type: "postback",
                title: button.title,
                payload: `DETAILS_${key}_${variation.color}`, // نبني Payload مميز
              };
            }

            // خلاف ذلك نُبقي على نوع الزر الأساسي
            return {
              type: button.type,
              url: button.url || variation.image_url,
              title: button.title
            };
          })
        };
      });
        return await axios.post(
          `${process.env.INSTAGRAM_BASE_URL}/v22.0/${userId}/messages`,
          {
            recipient: { id: receiverId },
            message: {
              attachment: {
                type: "template",
                payload: {
                  template_type: "generic",
                  elements: combinedElements
                }
              }
            }
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json"
            }
          }
        );
      }

      if (productDetails[keyword]) {
        const product = productDetails[keyword];
        const elements = product.variations.map(variation => ({
          title: `${product.title} - ${variation.color}`,
          subtitle: variation.message,
          image_url: variation.image_url,
          buttons: product.buttons.map(button => {
            // تحويل زر "📩 المزيد من التفاصيل" إلى postback
            if (button.title === "📩 المزيد من التفاصيل") {
              return {
                type: "postback",
                title: button.title,
                payload: `DETAILS_${keyword}_${variation.color}`,
              };
            }

            // الإبقاء على باقي الأزرار كما هي
            return {
              type: button.type,
              url: button.url || variation.image_url,
              title: button.title
            };
          })
        }));

      return await axios.post(
        `${process.env.INSTAGRAM_BASE_URL}/v22.0/${userId}/messages`,
        {
          recipient: { id: receiverId },
          message: {
            attachment: {
              type: "template",
              payload: {
                template_type: "generic",
                elements
              }
            }
          }
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );
    }
};




export async function compareImages(currentImage: string, productImage: string) {
  if (!fs.existsSync(currentImage) || !fs.existsSync(productImage)) {
    console.error('⚠️ صورة غير موجودة:', currentImage, productImage);
    return null;
  }

  try {
    // تحقق من حجم الصورة
    const stats1 = fs.statSync(currentImage);
    const stats2 = fs.statSync(productImage);
    console.log(`✅ حجم الصورة الأولى: ${stats1.size} بايت`);
    console.log(`✅ حجم الصورة الثانية: ${stats2.size} بايت`);

    // إنشاء Stream
    const img1 = fs.createReadStream(currentImage);
    const img2 = fs.createReadStream(productImage);

    console.log('✅ تم إنشاء Stream للصور:', img1.path, img2.path);

    // تجهيز البيانات للإرسال
    const formData = new FormData();
    formData.append('img1', fs.readFileSync(currentImage), path.basename(currentImage));
    formData.append('img2', fs.readFileSync(productImage), path.basename(productImage));


    console.log('✅ تم إرفاق الصور في FormData');

    // إرسال الطلب
    const response = await axios.post('http://localhost:5000/compare-images', formData, {
      headers: {
        ...formData.getHeaders(),
      },
    });

    console.log('🔍 **Similarity Results:**', response.data);
    console.log('📌 قيمة التشابه المسترجعة:', response.data.shape_similarity);

    return response.data
  } catch (error: any) {
    console.error('❌ خطأ:', error);
    return null;
  }
}

export async function findSimilarProduct(currentImage: string)  {
  let bestMatch = null;
  let highestShapeSimilarity = 0;

  for (const product of products) {
    for (const image of product.images) {
      const similarity = await compareImages(currentImage, image);

      if (similarity?.shape_similarity && similarity.shape_similarity > highestShapeSimilarity) {
        highestShapeSimilarity = similarity.shape_similarity;
        bestMatch = product;
      }
    }
  }

  // 🔍 تحقق من القيمة الفعلية قبل الشرط
  console.log(`🔍 أعلى تشابه شكلي: ${highestShapeSimilarity}`);

  if (bestMatch && highestShapeSimilarity >= 80) { // ✅ استخدم >= بدلاً من >
    console.log(`✅ المنتج الأكثر تشابهًا: ${bestMatch.name} بنسبة ${highestShapeSimilarity.toFixed(2)}%`);
    return bestMatch.keyword;
  } else {
    console.log("❌ لا يوجد تطابق كبير.");
    return null;
  }
}
// const res = await axios.post(`https://darijat.com/api/tts/synthesize}`, {

// export async function fetchDarijatData(text: string) {
//   try {
//     const response = await fetch("https://darijat.com/api/tts/synthesize", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ text }),
//     });

//     if (!response.ok) {
//       throw new Error(`Error: ${response.status} - ${response.statusText}`);
//     }

//     const data = await response.json();
//     return data; // The response should contain the audio file URL
// } catch (error) {
//     console.error("Error fetching Darijat data:", error);
//     return { error: "Failed to fetch audio" };
// }
// }




const writeFile = promisify(fs.writeFile);
const unlinkFile = promisify(fs.unlink);

export async function transcribeAudio(audioUrl: string) {
  try {
    if (!audioUrl) {
      throw new Error("No audio URL provided");
    }

    console.log("✅ تحميل الصوت...");
    const response = await axios.get(audioUrl, { responseType: "arraybuffer" });

    // مسار الملف المؤقت
    const filePath = "audio.mp3";

    console.log("✅ حفظ الصوت كملف مؤقت...");
    await writeFile(filePath, response.data);

    // تجهيز FormData وإرسال الملف كـ Stream
    const formData = new FormData();
    formData.append("file", fs.createReadStream(filePath)); // هنا نرفع الملف
    formData.append("model", "whisper-1");
    formData.append("language", "ar");

    console.log("✅ إرسال الطلب إلى Whisper API...");
    const openaiResponse = await axios.post("https://api.openai.com/v1/audio/transcriptions", formData, {
      headers: {
        ...formData.getHeaders(),
        Authorization: `Bearer ${process.env.OPEN_AI_KEY}`,
      },
    });

    console.log("✅ النص المستخرج:", openaiResponse.data.text);

    // حذف الملف المؤقت
    await unlinkFile(filePath);

    return openaiResponse.data.text;

  } catch (error) {
    console.error("❌ خطأ أثناء تحويل الصوت إلى نص:", error);
    return null;
  }
}





export async function textToSpeech(text: string): Promise<string | null> {
  if (!text) return null;

  try {
    // Get the audio URL from google-tts-api
    const audioUrl = getAudioUrl(text, { lang: 'ar-DZ', slow: false });

    // Fetch the audio content from the URL
    const response = await fetch(audioUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch audio: ${response.statusText}`);
    }

    // Use arrayBuffer() and convert it to a Node.js Buffer
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Define the file path to save the audio
    const fileName = 'speach.mp3';
    const filePath = path.join(process.cwd(), 'public', fileName);

    // Save the buffer to a file
    fs.writeFileSync(filePath, buffer);

    // Return the relative path to the saved file
    return `/${fileName}`;
  } catch (error) {
    console.error('Error generating speech:', error);
    return null;
  }
}

// export async function getOpenAIRealtimeResponse(text:string) {
//   const apiKey = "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"
//   const url = 'https://api.openai.com/v1/realtime'
// try {


//   const response = await axios.post(
//     url,
//     { prompt: text },
//     {
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${apiKey}`,
//       },
//       responseType: 'arraybuffer',
//     }
//   );

//   return new NextResponse(response.data, {
//     headers: { 'Content-Type': 'audio/mpeg' },
//   }); // افترض أن الاستجابة تحتوي على بيانات الصوت
// }catch (error: any) {
//   console.error('Error in realtime replay:', error.message);
//   return NextResponse.json(
//     { error: 'Error processing audio request', details: error.message },
//     { status: 500 }
//   );
// }
// }

// export async function getOpenAIRealtimeResponse(text: string) {
//   try {
//   const apiKey = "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"
//   const wsUrl = 'wss://api.openai.com/v1/realtime?model=gpt-4o-realtime-preview-2024-10-01';
// console.log(text)

//     // إرسال طلب POST مع البيانات اللازمة.
//     const response = await axios.post(
//       url,
//       { prompt: text , model: "realtime-s2s-model", },
//       {
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${apiKey}`,
//         },
//         responseType: 'arraybuffer', // ننتظر بيانات صوتية
//       }
//     );

//     // إرجاع الصوت المُستلم باستخدام NextResponse
//     return new NextResponse(response.data, {
//       headers: { 'Content-Type': 'audio/mpeg' },
//     });
//   } catch (error: any) {
//     console.error('Error in realtime replay:', error.message);
//     return NextResponse.json(
//       { error: 'Error processing audio request', details: error.message },
//       { status: 500 }
//     );
//   }
// }



// export async function getOpenAIRealtimeResponse(promptText: string) {
//   // في هذا المثال، نستخدم instagramUrl لتحميل النص أو لتحديد مصدر آخر؛ هنا نفترض أننا نستخدم prompt ثابت
//   // const promptText = "وَاشْ خُويَا لَعْزِيزْ، وَاشْ رَاكْ لَبَاسْ؟ إِنْ شَاءَ ٱللَّهْ تَكُونْ بِخِيرْ، مَرْحَبَا بِيكْ فِي صَفْحَتْنَا";

//   const apiKey = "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";
//   const wsUrl = "wss://api.openai.com/v1/realtime?model=gpt-4o-realtime-preview-2024-10-01";

//   return new Promise<NextResponse>((resolve, reject) => {
//     const ws = new WebSocket(wsUrl, {
//       headers: {
//         "Authorization": `Bearer ${apiKey}`,
//         "OpenAI-Beta": "realtime=v1"
//       }
//     });

//     // عند فتح الاتصال، نقوم بإرسال أحداث لإنشاء رسالة من المستخدم وطلب استجابة صوتية
//     ws.on("open", () => {
//       console.log("Connected to OpenAI Realtime API");

//       // إرسال حدث إنشاء رسالة المستخدم
//       const createMessageEvent = {
//         type: "conversation.item.create",
//         item: {
//           type: "message",
//           role: "user",
//           content: [
//             {
//               type: "input_text",
//               text: promptText
//             }
//           ]
//         }
//       };
//       ws.send(JSON.stringify(createMessageEvent));

//       // إرسال حدث طلب الاستجابة الصوتية
//       const createResponseEvent = {
//         type: "response.create",
//         response: {
//           modalities: ["audio"]
//         }
//       };
//       ws.send(JSON.stringify(createResponseEvent));
//     });

//     ws.on("message", (data) => {
//       try {
//         const message = JSON.parse(data.toString());
//         console.log("Received event:", message);

//         // نفترض أن حدث انتهاء توليد الصوت يكون من النوع "response.audio.done"
//         if (message.type === "response.audio.done") {
//           // يفترض أن يحتوي الحدث على خاصية "audio" التي تحتوي على بيانات الصوت بصيغة base64
//           const audioBase64 = message.audio;
//           console.log(audioBase64)
//           if (audioBase64) {
//             const audioBuffer = Buffer.from(audioBase64, "base64");
//             resolve(new NextResponse(audioBuffer, {
//               headers: { "Content-Type": "audio/mpeg" }
//             }));
//             ws.close();
//           } else {
//             reject(new NextResponse(JSON.stringify({ error: "No audio data received" }), { status: 500 }));
//             ws.close();
//           }
//         }
//       } catch (err) {
//         console.error("Error parsing message:", err);
//         reject(new NextResponse(JSON.stringify({ error: "Error parsing message" }), { status: 500 }));
//         ws.close();
//       }
//     });

//     ws.on("error", (err) => {
//       console.error("WebSocket error:", err);
//       reject(new NextResponse(JSON.stringify({ error: err.message }), { status: 500 }));
//     });

//     // تحديد مهلة زمنية للرد (15 ثانية مثلاً)
//     setTimeout(() => {
//       reject(new NextResponse(JSON.stringify({ error: "Timeout waiting for response" }), { status: 500 }));
//       ws.close();
//     }, 15000);
//   });
// }


export async function speechToText(audioFilePath: string): Promise<string | null> {
  const client = new speech.SpeechClient();

  const audio = {
    content: fs.readFileSync(audioFilePath).toString('base64'),
  };

  const config = {
    encoding: 'MP3', // غيرها حسب نوع الملف (WAV, FLAC, OGG ...)
    sampleRateHertz: 16000,
    languageCode: 'ar-DZ', // يدعم اللهجة الجزائرية
  };

  const request = { audio, config };

  try {
    const [response] = await client.recognize(request);
    const transcription = response.results.map(result => result.alternatives[0].transcript).join('\n');
    return transcription;
  } catch (error) {
    console.error('Error transcribing audio:', error);
    return null;
  }
}


export async function removeBackground(imageUrl: string): Promise<string> {
  if (!imageUrl) {
    throw new Error('رابط الصورة مطلوب');
  }

  try {
    const apiKey = process.env.API_KEY; // استبدله بمفتاح API الخاص بك
    const response: AxiosResponse<ArrayBuffer> = await axios.post(
      'https://api.remove.bg/v1.0/removebg',
      {
        image_url: imageUrl,
        size: 'auto',
      },
      {
        headers: {
          'X-Api-Key': apiKey,
          'Content-Type': 'application/json',
        },
        responseType: 'arraybuffer', // استلام البيانات بصيغة ArrayBuffer
      }
    );

    // تحديد مجلد `public/uploads`
    const uploadsDir = path.join(process.cwd(), 'public','uploads');
    const contentType = response.headers['content-type']; // تحقق من نوع المحتوى
    let mimeType = 'image/png'; // افتراضياً الصورة ستكون PNG

    if (contentType.includes('jpeg')) {
      mimeType = 'image/jpeg'; // إذا كانت الاستجابة بتنسيق JPEG
    }

    // اسم الملف بناءً على الوقت لمنع التكرار
    const fileName = `removed-background-${Date.now()}.${mimeType.split('/')[1]}`;
    const filePath = path.join(uploadsDir, fileName);
 // حفظ الصورة في `public/uploads`
 await fs.promises.writeFile(filePath, Buffer.from(response.data));
    // التأكد من وجود المجلد، وإنشاؤه إذا لم يكن موجودًا
    await fs.promises.mkdir(uploadsDir, { recursive: true });

    // حفظ الصورة في المجلد `public/uploads`
    await fs.promises.writeFile(filePath, Buffer.from(response.data));

    console.log('✅ تم حفظ الصورة بنجاح:', filePath);

    // إرجاع رابط الصورة ليتم استخدامها في الواجهة
    return filePath;
  } catch (error: any) {
    console.error('❌ خطأ في إزالة الخلفية:', error?.response?.data || error.message || error);
    throw new Error('فشل في إزالة الخلفية');
  }
}


export const refreshToken = async (token: string) => {
  const refresh_token = await axios.get(
    `${process.env.INSTAGRAM_BASE_URL}/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`
  )

  return refresh_token.data
}

export const refreshFacebookToken = async (token: string) => {
    const response = await axios.get(
      `https://graph.facebook.com/v22.0/oauth/access_token`,
      {
        params: {
          grant_type: 'fb_exchange_token',
          client_id: process.env.FACEBOOK_CLIENT_ID,
          client_secret: process.env.FACEBOOK_CLIENT_SECRET,
          fb_exchange_token: token,
        },
      }
    )

    return response.data
}

export async function generateSpeech(text: string) {
  try {
    const response = await openai.audio.speech.create({
      model: "tts-1",
      input: text,
      voice: "nova",
    });

    // Convert the response to an array buffer
    const buffer = Buffer.from(await response.arrayBuffer());

    // Save file to public folder
    const filePath = path.join(process.cwd(), "public", "speech.mp3");
    await writeFile(filePath, buffer);

    return "/speech.mp3";
  } catch (error) {
    console.error("Error generating speech:", error);
    return null;
  }
}

// export const sendDM = async (
//   userId: string,
//   receiverId: string,
//   prompt: string,
//   token: string
// ) => {
//   // تأكد من أن prompt ليس فارغًا
//   console.log('dm', prompt);
//   console.log("unique");
//   try {
//     const response = await axios.post(
//       `${process.env.INSTAGRAM_BASE_URL}/v21.0/${userId}/messages`,
//       {
//         recipient: {
//           id: receiverId,
//         },
//         message: {
//           attachment: {
//             type: "audio",
//             payload: {
//               url: prompt,
//             },
//           },
//         },
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       }
//     );
//     return response.data;
//   } catch (error) {
//     console.error("sendDM error:", error);
//     throw error;
//   }
// };


export const sendDM = async (userId: string,receiverId:string,prompt: string,token: string) => {
  console.log('sending message')
  console.log(userId,receiverId,prompt,token)
  return await axios.post(`${process.env.INSTAGRAM_BASE_URL}/v21.0/${userId}/messages`,{
          recipient: {
              id: receiverId,
          },
          message: {
              text: prompt
          },
      },
          {
              headers: {
                  Authorization: `Bearer ${token}`,
                  'Content-Type': 'application/json',
              },
          }
  )
}
// export const sendDM = async (
//   userId: string,
//   receiverId: string,
//   prompt: string,
//   token: string
// ) => {
//   console.log("unique")
//   // console.log(userId,receiverId,token)
// try{
//   const res =  await axios.post(
//     `${process.env.INSTAGRAM_BASE_URL}/v22.0/${userId}/messages`,
//     {
//       recipient: {
//         id: receiverId,
//       },
//       message:{
//           text: prompt,
//       }
//       // message: {
//       //   text: prompt,

//       // message: {
//       //   attachment: {
//       //     type: "audio",
//       //     payload: {
//       //       url: prompt,
//       //     },
//       //   },



//       // message: {
//       //   attachment: {
//       //     type: "image",
//       //     payload: {
//       //       url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //       is_reusable: true,
//       //     },
//       //   },},

//       // message: {
//       // text: "كيف كانت تجربتك معنا؟ 😊",
//       // quick_replies: [
//       //   {
//       //     content_type: "text",
//       //     title: "😍 ممتاز",
//       //     payload: "FEEDBACK_EXCELLENT",
//       //   },
//       //   {
//       //     content_type: "text",
//       //     title: "🙂 جيد",
//       //     payload: "FEEDBACK_GOOD",
//       //   },
//       //   {
//       //     content_type: "text",
//       //     title: "😐 متوسط",
//       //     payload: "FEEDBACK_AVERAGE",
//       //   },
//       //   {
//       //     content_type: "text",
//       //     title: "😢 سيء",
//       //     payload: "FEEDBACK_BAD",
//       //   },
//       // ],
//       // }


//       // message: {
//       //   attachment: {
//       //     type: "template",
//       //     payload: {
//       //       template_type: "generic",
//       //       elements: [
//       //         {
//       //           title: "كيف كانت تجربتك معنا؟ 😊",
//       //           subtitle: "اختر التقييم المناسب",
//       //           image_url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //           buttons: [
//       //             {
//       //               type: "postback",
//       //               title: "😍 ممتاز",
//       //               payload: "FEEDBACK_EXCELLENT",
//       //             },
//       //             {
//       //               type: "postback",
//       //               title: "🙂 جيد",
//       //               payload: "FEEDBACK_GOOD",
//       //             },
//       //             {
//       //               type: "postback",
//       //               title: "😐 متوسط",
//       //               payload: "FEEDBACK_AVERAGE",
//       //             },
//       //           ],
//       //         },
//       //         {
//       //           title: "قيّمنا من 1 إلى 5 ⭐",
//       //           subtitle: "اضغط على عدد النجوم الذي يمثل رأيك",
//       //           image_url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //           buttons: [
//       //             {
//       //               type: "postback",
//       //               title: "⭐☆☆☆☆",
//       //               payload: "RATING_1",
//       //             },
//       //             {
//       //               type: "postback",
//       //               title: "⭐⭐⭐⭐⭐",
//       //               payload: "RATING_5",
//       //             },
//       //           ],
//       //         },
//       //       ],
//       //     },
//       //   },
//       // },
//       // message: {
//       //   attachment: {
//       //     type: "template",
//       //     payload: {
//       //       template_type: "generic",
//       //       elements: [
//       //         {
//       //           title: "المنتج الأول",
//       //           subtitle: "أفضل منتج لدينا بسعر رائع!",
//       //           image_url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //           buttons: [
//       //             {
//       //               type: "web_url",
//       //               url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //               title: "شراء الآن",
//       //             },
//       //             {
//       //               type: "postback",
//       //               title: "المزيد من التفاصيل",
//       //               payload: "PRODUCT1_DETAILS",
//       //             },
//       //           ],
//       //         },
//       //         {
//       //           title: "المنتج الثاني",
//       //           subtitle: "عرض خاص لفترة محدودة!",
//       //           image_url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //           buttons: [
//       //             {
//       //               type: "web_url",
//       //               url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //               title: "شراء الآن",
//       //             },
//       //             {
//       //               type: "postback",
//       //               title: "المزيد من التفاصيل",
//       //               payload: "PRODUCT2_DETAILS",
//       //             },
//       //           ],
//       //         },
//       //       ],
//       //     },
//       //   },
//       // },
//   },
//       // message: {
//       //   attachment: {
//       //     type: "template",
//       //     payload: {
//       //       template_type: "generic",
//       //       elements: [
//       //         {
//       //           title: "Vincent van Gogh",
//       //           subtitle: "March 30, 1853",
//       //           image_url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //           buttons: [
//       //             {
//       //               type: "postback",
//       //               title: "Learn More",
//       //               payload: "VAN_GOGH_DETAILS",
//       //             },
//       //           ],
//       //         },
//       //         {
//       //           title: "Pablo Picasso",
//       //           subtitle: "October 25, 1881",
//       //           image_url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
//       //           buttons: [
//       //             {
//       //               type: "postback",
//       //               title: "Learn More",
//       //               payload: "PICASSO_DETAILS",
//       //             },
//       //           ],
//       //         },
//       //       ],
//       //     },
//       //   },


//     {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       },
//     }
//   )
//   return res
// } catch (error: any) {
//   // هنا نطبع تفاصيل الخطأ من API
//   console.error("API Error Details:", error.response?.data);
//   throw error;
// }
// }

// async function getAudioDuration(filePath: string): Promise<number> {
//   const { stdout } = await execPromise(
//     `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`
//   );
//   return parseFloat(stdout);
// }


export async function handlerr() {
  try {
    const response = await axios.get(`https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyBmnES02Q5mCivHtQaHTbhWqo6EneQ6HSE`);
 return response
  } catch (error) {
    console.error("Error listing models:", error);

  }
}

async function getAudioDuration(filePath: string): Promise<number> {
  const { stdout } = await execPromise(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`);
  return parseFloat(stdout);
}

export async function convertMp3ToMp4(
  mp3Path: string,
  imagePath: string,
  outputPath: string
): Promise<string> {
  const duration = await getAudioDuration(mp3Path);
  return new Promise<string>((resolve, reject) => {
    ffmpeg()
    .input(imagePath) // Static image
    .loop(1) // Loop the image continuously
    .input(mp3Path) // MP3 audio input
    .outputOptions([`-t ${duration}`, '-pix_fmt yuv420p'])  // finish video when audio ends
      .save(outputPath)
      .on("end", () => resolve(outputPath))
      .on("error", (err: Error) => reject(err));

  });
}

export async function downloadFile(url: string, outputPath: string): Promise<void> {
  const writer = fs.createWriteStream(outputPath);
  const response = await axios({
    url,
    method: "GET",
    responseType: "stream",
  });
  response.data.pipe(writer);
  return new Promise<void>((resolve, reject) => {
    writer.on("finish", () => resolve());
    writer.on("error", (err) => reject(err));
  });
}



export function createStaticImageIfNeeded(imagePath: string): void {
  if (!fs.existsSync(imagePath)) {
    console.log("Static image not found. Creating file manually...");
    // استبدل السلسلة التالية بسلسلة Base64 لصورة JPEG بأبعاد 640×480
    const base64Image =
      "/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDAREAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAAECA//EABQBAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhADEAAAAf/EABYRAQEBAAAAAAAAAAAAAAAAAAABEf/aAAgBAQABPwCd/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAgBAwEBPwEf/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAgBAgEBPwEf/9k=";
    const imageBuffer = Buffer.from(base64Image, "base64");

    fs.writeFileSync(imagePath, imageBuffer);
  } else {
    console.log("Static image already exists at", imagePath);
  }
}

export const replyToComment = async (
  commentId: string,
  replyText: string,
  token: string
) => {
  console.log('reply to commment')
  try {
    const response = await axios.post(
      `${process.env.INSTAGRAM_BASE_URL}/v22.0/${commentId}/replies`,
      {
        message: replyText,
        access_token: token,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ تم إرسال الرد بنجاح:", response.data);

    return response.data;
  } catch (error) {
    const err = error as any;
    console.error("❌ حدث خطأ أثناء إرسال الرد:", err.response?.data || err.message);
    throw error;
  }
};


export const sendPrivateMessage = async (
  userId: string,
  receiverId: string,
  prompt: string,
  token: string
) => {
  console.log('sending message')
  try {
  return await axios.post(
    `${process.env.INSTAGRAM_BASE_URL}/${userId}/messages`,
    {
      recipient: {
        comment_id: receiverId,
      },
      message: {
        text: prompt,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  )
} catch (error) {
console.log(error)
}
}




export const sendDMFac = async (
  _userId: string,
  receiverId: string,
  prompt: string,
  token: string
) => {
  console.log('sending message')
  const pageTokenRes = await axios.get(
    `https://graph.facebook.com/v22.0/me/accounts`,
    {
      params: {
        access_token: token, // توكن المستخدم الطويل
      },
    }
  );

  const page = pageTokenRes.data.data[0];
return  await axios.post(
    `https://graph.facebook.com/v22.0/141038015757224/messages`,
    {
      recipient: {
        id: receiverId,
      },
      message: {
        attachment: {
          type: "template",
          payload: {
            template_type: "generic",
            elements: [
              {
                title: "Vincent van Gogh",
                subtitle: "March 30, 1853",
                image_url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
                buttons: [
                  {
                    type: "postback",
                    title: "Learn More",
                    payload: "VAN_GOGH_DETAILS",
                  },
                ],
              },
              {
                title: "Pablo Picasso",
                subtitle: "October 25, 1881",
                image_url: "https://i.pinimg.com/1200x/57/29/d5/5729d583ecd028f31a9591b8ceb4a5ad.jpg",
                buttons: [
                  {
                    type: "postback",
                    title: "Learn More",
                    payload: "PICASSO_DETAILS",
                  },
                ],
              },
            ],
          },
        },
      },
    },
    {
      headers: {
        Authorization: `Bearer ${page.access_token}`,
        'Content-Type': 'application/json',
      },
    }
  )



}


export const sendPrivateMessageFac = async (
  userId: string,
  receiverId: string,
  prompt: string,
  token: string
) => {
  console.log('sending message')
  return await axios.post(
    `https://graph.facebook.com/${userId}/messages`,
    {
      recipient: {
        comment_id: receiverId,
      },
      message: {
        text: prompt,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  )
}



export const generateTokens = async (code: string) => {
  const insta_form = new FormData()
  insta_form.append('client_id', process.env.INSTAGRAM_CLIENT_ID as string)

  insta_form.append(
    'client_secret',
    process.env.INSTAGRAM_CLIENT_SECRET as string
  )
  insta_form.append('grant_type', 'authorization_code')
  insta_form.append(
    'redirect_uri',
    `${process.env.NEXT_PUBLIC_HOST_URL}/home/callback/instagram`
  )
  insta_form.append('code', code)

  const shortTokenRes = await fetch(process.env.INSTAGRAM_TOKEN_URL as string, {
    method: 'POST',
    body: insta_form,
  })

  const token = await shortTokenRes.json()
  if (token.permissions.length > 0) {
    console.log(token, 'got permissions')
    const long_token = await axios.get(
      `${process.env.INSTAGRAM_BASE_URL}/access_token?grant_type=ig_exchange_token&client_secret=${process.env.INSTAGRAM_CLIENT_SECRET}&access_token=${token.access_token}`
    )

    return long_token.data
  }
}
export const generateFacebookTokens = async (code: string) => {
  // const fb_form = new FormData()
  // fb_form.append('client_id', process.env.FACEBOOK_CLIENT_ID as string)
  // fb_form.append('client_secret', process.env.FACEBOOK_CLIENT_SECRET as string)
  // fb_form.append('redirect_uri', process.env.FACEBOOK_REDIRECT_URI as string)
  // fb_form.append('code', code)

  // // Step 1: Get short-lived access token
  // const shortTokenRes = await fetch(process.env.FACEBOOK_TOKEN_URL as string, {
  //   method: 'POST',
  //   body: fb_form,
  // })
  const shortTokenRes = await axios.get(
    'https://graph.facebook.com/v22.0/oauth/access_token',
    {
      params: {
        client_id:     process.env.FACEBOOK_CLIENT_ID,
        redirect_uri:  process.env.FACEBOOK_REDIRECT_URI,
        client_secret: process.env.FACEBOOK_CLIENT_SECRET,
        code,          // the code from the callback
      },
    }
  );

 console.log('shortTokenRes',shortTokenRes)
  if (!shortTokenRes.data.access_token) throw new Error('Failed to get access token')


const token = shortTokenRes.data
  // console.log(token, 'got short-lived token')

  // Step 2: Exchange short-lived token for long-lived token
  const longTokenRes = await axios.get(
    `https://graph.facebook.com/v22.0/oauth/access_token`,
    {
      params: {
        grant_type: 'fb_exchange_token',
        client_id: process.env.FACEBOOK_CLIENT_ID,
        client_secret: process.env.FACEBOOK_CLIENT_SECRET,
        fb_exchange_token: token.access_token,
      },
    }
  )
// return null
  return longTokenRes.data // Long-lived token data

}


