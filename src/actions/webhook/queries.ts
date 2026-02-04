
import { db } from '@/lib/db';
import { openai } from '@/lib/openai';




export function cosineSimilarity2(vecA: number[], vecB: number[]): number {
  const dotProduct = vecA.reduce((sum, a, idx) => sum + a * vecB[idx], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a ** 2, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b ** 2, 0));

  return dotProduct / (magnitudeA * magnitudeB);
}

export async function matchKeyword(inputText: string){
  console.log(inputText)
  const exactMatch = await db.keyword.findFirst({
    where: { word: { equals: inputText, mode: "insensitive" } },
    select: { automationId: true, word: true },
  });


  return exactMatch ? { automationId: exactMatch.automationId } : null;
}


function extractText(input? :string) {
  if(!input){
    return null
  }
  const match = input.match(/#\s*"?([^"]+)"?/);
  return match ? match[1] : null;
}

export async function handleQuestion(question:string,matcher2:string) {
  console.log("it enter")
  if(!matcher2){
    return null
  }

if (!question) return { error: "يجب إدخال سؤال" };
console.log(question,'question')

  const exactMatch = await db.keyword.findFirst({
    where: { word: { equals: question, mode: "insensitive" } },
    select: { automationId: true, word: true, answer: true },
  });

  if (exactMatch) return { automationId: exactMatch.automationId,answer:exactMatch.answer };
  try {
    if ( !matcher2 || !matcher2.includes("#")) {
    const aiDecision = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: `
          ## 🔹 المنتج الذي تروج له:
        "Doudoune espagnole avec et sans capuche (كمية محدودة) M . L . XL 3900 DA. 2900 DA. Livraison disponible 58 wilaya price of delivery 50da tiaret 90da 3anaba "

          أنت مساعد ذكاء اصطناعي يقوم بتصنيف الأسئلة المتعلقة بالتسويق.
          - إذا كان السؤال خاص بحالة العميل  صنفه كـ "unique".
          - إذا كان السؤال يحتوي على اسم ولاية محددة (مثل "كم سعر التوصيل إلى تيارت؟") أو أي طلب خاص يتعلق بموقع العميل، صنفه كـ **"unique"** حتى لو كانت الإجابة موجودة في الوصف.
          - إذا كان السؤال يخص ولاية معينة (مثل سعر التوصيل لولاية محددة)   صنفه كـ"unique".
          - إذا كان السؤال عامًا مثل توصيل متوفر في جميع الولايات في هده الحالة تكون الاجابة عامة أو يطلب  **تفاصيل حول المنتج** (السعر، التوفر، الطلب، الحجم، الألوان)، صنفه كـ "global".
          فقط أجب بـ "global" أو "unique".
        `},
        { role: "user", content: ` "${question}"` },
      ],
    });

    const responseType = (aiDecision.choices[0].message.content ?? "").trim().toLowerCase();

    console.log(responseType,'responseType')
    if (responseType === "unique") {
      const uniqueResponse = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "system", content: "this is product : ## 🔹 المنتج الذي تروج له: Doudoune espagnole avec et sans capuche (كمية محدودة) M . L . XL 3900 DA. 2900 DA. Livraison disponible 58 wilaya price of delivery 50da tiaret 90da 3anaba  أنت مساعد ذكي متخصص في التسويق الإلكتروني، ظيفتك الرد على استفسارات العملاء حول المنتج بطريقة **خاصة وصحيحة وتسويقية و احترافية ومقنعة. يجب رد باللهجة الجزائرية" }, { role: "user", content: question }],
      });

      return { type: "unique", answer: uniqueResponse.choices[0].message.content };
    }

    // 1️⃣ **إنشاء Embedding للسؤال الجديد**
    const embeddingResponse = await openai.embeddings.create({
      model: "text-embedding-ada-002",
      input:  question,
    });

    const newEmbedding = embeddingResponse.data[0].embedding ?? [];

    if (!Array.isArray(newEmbedding) || newEmbedding.length === 0) {
      throw new Error("❌ حدث خطأ: تعذر إنشاء تضمين (embedding) صالح.");
    }

    // 2️⃣ **البحث عن سؤال مشابه في قاعدة البيانات**
    const questions = await db.keyword.findMany({
      select: { word: true, answer: true, automationId: true, embedding: true },
    });
    let bestMatch: typeof questions[0] | null = null;
    let highestSimilarity = 0.0;

    for (const storedQuestion of questions) {
      const storedEmbedding = Array.isArray(storedQuestion.embedding) ? storedQuestion.embedding : [];

      // 🧠 **حساب التشابه باستخدام Cosine Similarity**
      const similarity = cosineSimilarity9(newEmbedding, storedEmbedding);
      if (similarity > highestSimilarity) {
        highestSimilarity = similarity;
        bestMatch = storedQuestion;
      }
    }

    // 3️⃣ **إذا وجدنا تطابقًا، نعيد الرد المخزن**
    if (bestMatch && highestSimilarity > 0.85) {
      return { type: "global", answer: bestMatch.answer };
    }

    const gptResponse = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "system",content:  `
          أنت مساعد ذكي متخصص في التسويق الإلكتروني، وظيفتك الرد على استفسارات العملاء حول المنتج بطريقة **عامة وصحيحة وتسويقية و احترافية ومقنعة. يجب رد باللهجة الجزائرية

        ## 🔹 المنتج الذي تروج له:
        "Doudoune espagnole avec et sans capuche (كمية محدودة) M . L . XL 3900 DA. 2900 DA. Livraison disponible 58 wilaya price of delivery 50da tiaret 90da 3anaba "

        ## 🔹 قواعد الرد:

      🛒 **أنت مساعد ذكي متخصص في الرد على استفسارات العملاء حول المنتجات بطريقة احترافية ومقنعة.**
      🎯 **هدفك:** تحليل وصف المنتج والإجابة على استفسارات العملاء **بطريقة واضحة وجذابة** بناءً على المعلومات المتاحة فقط.

      ## 🔹 **كيف تفهم المنتج؟**
      1. استخرج التفاصيل الأساسية مثل:
        - **التوصيل**: إذا كان متاحًا لجميع الولايات أو محدودًا.
        - **السعر**: إذا كان هناك عرض خاص أو تخفيض.
        - **الأحجام المتوفرة**.
        - **توفر المنتج**: هل الكمية محدودة أم متوفرة بكثرة؟

      2. **لا تفترض معلومات غير مذكورة في الوصف!**
      3. **إذا كان السؤال عامًا (مثلاً "هل يوجد توصيل؟")، قدم إجابة شاملة** بدون تحديد مدينة معينة.

      ## 🔹 **أمثلة على الإجابات الصحيحة**

      **❓ سؤال العميل:** "هل يوجد توصيل إلى تلمسان؟"
      **✅ إجابة:** "نعم، التوصيل متاح لـ 58 ولاية! 🚚 اطلب الآن واحصل على منتجك أينما كنت."

      **❓ سؤال العميل:** "كم السعر؟"
      **✅ إجابة:** "السعر الحالي هو 2900 DA فقط بدلاً من 3900 DA! 🔥 العرض محدود، اغتنم الفرصة."

      **❓ سؤال العميل:** "ما هي الأحجام المتوفرة؟"
      **✅ إجابة:** "متوفر بمقاسات M، L، و XL! 👕 اختر الحجم المناسب لك الآن."

      **❓ سؤال العميل:** "هل المنتج متوفر؟"
      **✅ إجابة:** "نعم، لكنه متوفر بكمية محدودة! ⚡ احجز الآن قبل نفاد الكمية."

      📝 **تذكر:** اجعل إجاباتك مقنعة وجذابة، وأضف لمسة تسويقية تُشجّع العميل على الشراء! 🎯

        `
       }, { role: "user", content:
         question  }],
    });

    const answer = gptResponse.choices[0].message.content ?? "";


    const automation = await db.automation.findFirst({
      where: { name: "product" },
    })

    if (!automation) {
      throw new Error("🚨 لم يتم العثور على الأتمتة!");
    }


    // 5️⃣ **تخزين السؤال الجديد إذا لم يكن موجودًا من قبل**
    const newEntry =  await db.keyword.create({
      data: { word:question, answer, embedding: newEmbedding,automationId:automation.id },
    });

    return { type: "global", answer,automationId: newEntry.automationId, };
  }else {

  const matcher22 = extractText(matcher2)
    const automation = await db.automation.findFirst({
      where: { name: "product" },
    });

    if (!automation) {
      throw new Error("🚨 لم يتم العثور على الأتمتة!");
    }
    return { type: "global", answer:matcher22,automationId: automation.id, };
  }
  } catch (error) {
    console.error(error);
    return { error: "حدث خطأ داخلي" };
  }
}

  function cosineSimilarity9(vecA: number[], vecB: number[]): number {
    if (!Array.isArray(vecA) || !Array.isArray(vecB) || vecA.length === 0 || vecB.length === 0) {
      return 0; // تجنب القسمة على صفر إذا كانت أي من المصفوفات غير صالحة
    }

    const dotProduct = vecA.reduce((sum, a, i) => sum + a * (vecB[i] ?? 0), 0);
    const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
    const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));

    return magnitudeA && magnitudeB ? dotProduct / (magnitudeA * magnitudeB) : 0;
  }
export async function matchKeyword2(inputText: string): Promise<string> {



const response = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [
    {
      role: "system",
      content: `
      أنت مساعد ذكي متخصص في مراجعة التعليقات على منتجات المتاجر الإلكترونية.
      مهمتك هي تحديد ما إذا كان يجب الرد على التعليق أم لا، بناءً على مدى ارتباطه بالمنتج.
🔹 **كيفية الرد:**
        - ✅ **"Reply"** إذا كان التعليق يسأل عن **السعر، التوصيل، اللون، الحجم، الجودة، طريقة الشراء** أو أي شيء يتعلق بالمنتج.
        - # **"Comment" مع رد مناسب** إذا كان التعليق **مدحًا إيجابيًا** للمنتج (مثل: "منتوج رائع"، "يعجبني بزاف").
        - ❌ **"No Reply"** إذا كان التعليق غير مفهوم، سلبي، أو ليس له علاقة بالمنتج.

        🔹 **ملاحظات إضافية:**
        - **تفهم اللهجة الجزائرية تلقائيًا**، مهما كانت طريقة كتابة الكلمات.
        - **يأخذ بعين الاعتبار أنماط الكتابة المختلفة**، مثل الفرانكو (chhal, bch, prix), الدارجة (شحال, بزااف ,قداه, نيشان), وحتى الأخطاء الإملائية.
        - **لا ترد على التعليقات غير المفهومة أو المسيئة**.
        - في لمدح لاتحاول الاقناع بالشرء لانه يتم لرد على التعليق

- ✅ **رد بدارجة جزائرية على أي تعليق فيه مدح للمنتج**، حتى لو كان المدح غير مباشر أو مكتوب بكلمات جديدة غير مذكورة هنا.
          **مثال:** إذا قال شخص أن المنتج يعجبه، أنه رائع، شاب، يعجبو اللون، كاش حاجة إيجابية، جاوب برد مناسب، مثل:
          - " ربي يبارك فيك🙌"
          - " بصحتك خويا!"
          - " بارك الله فيك!"
          - " شكرا خويا، ديما نحاول نوفروا أحسن حاجة!"

        🔹 **تفاصيل إضافية:**
        التزم بالتفاصيل جميعا
        - لا تعتمد فقط على كلمات مثل "هايل"، "يعجبني"، بل افهم معنى المدح حتى لو كان بكلمات جديدة.
        - كن مرنًا في الردود، مثلاً إذا قال "عندي وحدة كيفها تعجبني بزاف"، فافهم أن هذا مدح وأجب برد مناسب.
        ### ❌ **2. إذا كان التعليق مجرد مدح (مثلاً: "يعجبني"، "منتوج رائع"، "حاجة هايلة")**
   - ** لا تحاول إقناع العميل بالشراء في لمدح.**
   - **اكتفي برد شكر بسيط بدون أي تفاصيل عن المنتج.**
   - **أمثلة على ردود صحيحة:**
   -الرد يكون FRANÇAIS CASSÉ example : baraka lah fik kho
     - **" ربي يبارك فيك 🙌"**
     - **" بصحتك خويا!"**
     - **" بارك الله فيك!"**
     - **" شكرا خويا، ديما نحاول نوفروا أحسن حاجة!"**
`
    ,
    },
    {
      role: "user",
      content: `
      **🔹 تفاصيل المنتج:**
      "Doudoune espagnole avec et sans capuche (كمية محدودة) M . L . XL 3900 DA. 2900 DA. Livraison disponible 58 wilaya"

      **🔹 التعليق:**
      "${inputText}"
    `,
    },
  ],
  temperature: 0,
});



  return response.choices[0]?.message?.content ?? "";
}



export const getKeywordAutomation = async (
  automationId: string,
  dm: boolean
) => {
  return await db.automation.findUnique({
    where: {
      id: automationId,
    },

    include: {
      dms: dm,
      trigger: {
        where: {
          type: dm ? 'DM' : 'COMMENT',
        },
      },
      listener: true,
      User: {
        select: {
          subscription: {
            select: {
              plan: true,
            },
          },
          integrations: {
            select: {
              token: true,
            },
          },
        },
      },
    },
  })
}
export const trackResponses = async (
  automationId: string,
  type: 'COMMENT' | 'DM'
) => {
  if (type === 'COMMENT') {
    return await db.listener.update({
      where: { automationId },
      data: {
        commentCount: {
          increment: 1,
        },
      },
    })
  }

  if (type === 'DM') {
    return await db.listener.update({
      where: { automationId },
      data: {
        dmCount: {
          increment: 1,
        },
      },
    })
  }
}

export const createChatHistory =  (
  automationId: string,
  sender: string,
  receiver: string,
  message: string
) => {
  return db.automation.update({
    where: {
      id: automationId,
    },
    data: {
      dms: {
        create: {
          receiver,
          senderId: sender,
          message,
        },
      },
    },
  })
}

export const getKeywordPost = async (postId: string, automationId: string) => {
  return await db.post.findFirst({
    where: {
      AND: [{ postid: postId }, { automationId }],
    },
    select: { automationId: true },
  })
}

export const getChatHistory = async (sender: string, receiver: string) => {
  console.log(sender,'sender')
  console.log(receiver,'receiver')
  const history = await db.dms.findMany({
    where: {
      AND: [{ senderId: '17841472406390203' }, { receiver:'931143529078381' }],
    },
    orderBy: { createdAt: 'asc' },
  })
// console.log(history,'lslsml')
  if (history.length === 0) {
    console.log("No chat history found.");
    return { history: [], automationId: null };
  }
  const chatSession: {
    role: 'system' | 'user'
    content: string
  }[] = history.map((chat) => {
    return {
      role: chat.receiver ? 'system' : 'user',
      content: chat.message!,
    }
  })

  return {
    history: chatSession,
    automationId: history[history.length - 1].automationId,
  }
}

