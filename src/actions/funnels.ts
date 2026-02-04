"use server";

import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { CreateFunnelFormSchema, CreateMediaType, UpsertFunnelPage } from "@/lib/types";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { v4 } from "uuid";
import { z } from "zod";
import { onCurrentUser } from "./user";

export const getFunnels = async (userId: string) => {
    const funnels = await db.funnel.findMany({
      where: { userId: userId },
      include: { FunnelPages: true },
    })

    return funnels
  }

  export const getFunnel = async (funnelId: string) => {
    const funnel = await db.funnel.findUnique({
      where: { id: funnelId },
      include: {
        FunnelPages: {
          orderBy: {
            order: 'asc',
          },
        },
      },
    })

    return funnel
  }

  export const upsertFunnel = async (
    userId: string,
    funnel: z.infer<typeof CreateFunnelFormSchema> & { liveProducts: string },
    funnelId: string
  ) => {
    const response = await db.funnel.upsert({
      where: { id: funnelId },
      update: funnel,
      create: {
        ...funnel,
        id: funnelId || v4(),
        userId: userId,
      },
    })

    return response
  }


// export const saveActivityLogsNotification = async ({
//     description,
//     // userId,
//   }: {
//     description: string
//     // userId?: string
//   }) => {
//     const authUser = await currentUser()
//     let userData
//     if (!authUser) {
//       return null
//     } else {
//       userData = await db.user.findUnique({
//         where: { email: authUser?.email },
//       })
//     }

//     // if (!userData) {
//     //   console.log('Could not find a user')
//     //   return
//     // }
//     // if (userId) {
//       await db.notification.create({
//         data: {
//           // notification: `${userData.name} | ${description}`,
//           notification: `${description}`,
//           // User: {
//           //   connect: {
//           //     id: userData.id,
//           //   },
//           // },
//         },
//       })
//     //
//     //  else {
//     //   await db.notification.create({
//     //     data: {
//     //       notification: `${userData.name} | ${description}`,
//     //       User: {
//     //         connect: {
//     //           id: userData.id,
//     //         },
//     //       },
//     //     },
//     //   })
//     // }
// }


export const deleteFunnelePage = async (funnelPageId: string) => {
  const response = await db.funnelPage.delete({ where: { id: funnelPageId } })

  return response
}


export const updateFunnelProducts = async (
  products: string,
  funnelId: string
) => {
  const data = await db.funnel.update({
    where: { id: funnelId },
    data: { liveProducts: products },
  })
  return data
}

// export const addProducts = async (
//   products: string,
//   userId: string
// ) => {
//   const data = await db.connect.create({
//     where: { id: userId },
//     data: { liveProducts: products },
//   })
//   return data
// }





export const getFunnelPageDetails = async (funnelPageId: string) => {
  const response = await db.funnelPage.findUnique({
    where: {
      id: funnelPageId,
    },
  })
  return response
}


export const upsertContact = async (
  contact: Prisma.ContactUncheckedCreateInput,userId:string
) => {
  const user= await currentUser()
  let userId2 = user?.id

  const response = await db.contact.upsert({
    where: { id: contact.id || v4() },
    update: {
      name: contact.name,
      lastName: contact.lastName,
      email: contact.email,
      address: contact.address,
      phone: contact.phone,
      liveProducts: contact.liveProducts,
    },
    create: {
      name: contact.name,
      lastName: contact.lastName,
      email: contact.email,
      address: contact.address,
      phone: contact.phone,
      liveProducts: contact.liveProducts,
      userId: userId || userId2,
    },
  });

  return response;
};
// export const getProducts = async () => {
//   const user = await currentUser()
//   if(!user || !user.id) return null
//   const funnels = await db.funnel.findMany({
//     where: { userId: user.id },
//     select: { liveProducts: true },
//   });
//   console.log(funnels)
//   const total = funnels.reduce((sum, { liveProducts }) => {
//     // liveProducts is a JSON‐string, defaulting to "[]"
//     let arr: any[];
//     try {
//       arr = JSON.parse(liveProducts || "[]");
//       if (!Array.isArray(arr)) arr = [];
//     } catch {
//       arr = [];
//     }
//     return sum + arr.length;
//   }, 0);
// console.log(total)
//   return total;
// }
// export const getProducts = async (): Promise<number> => {
//   const user = await currentUser();
//   if (!user?.id) return 0;

//   // 1. Fetch only liveProducts strings
//   const funnels = await db.funnel.findMany({
//     where: { userId: user.id },
//     select: { liveProducts: true },
//   });

//   // 2. Parse & accumulate total products
//   let totalProducts = 0;
//   for (const { liveProducts } of funnels) {
//     let items: unknown;
//     try {
//       items = JSON.parse(liveProducts ?? "[]");
//     } catch {
//       items = [];
//     }
//     if (Array.isArray(items)) {
//       totalProducts += items.length;
//     }
//   }

//   return totalProducts;
// };
export const getProducts = async (): Promise<number> => {
  const user = await currentUser();
  if (!user?.id) {
    console.log("⚠️  no user, returning 0");
    return 0;
  }

  // 1️⃣ Fetch only the liveProducts column for this user’s funnels
  const funnels = await db.funnel.findMany({
    where: { userId: user.id },
    select: { liveProducts: true },
  });

  // console.log("👉 raw liveProducts strings:", funnels.map(f => f.liveProducts));

  // 2️⃣ Parse each and count
  let total = 0;
  for (let i = 0; i < funnels.length; i++) {
    const raw = funnels[i].liveProducts ?? "[]";

    let arr: unknown;
    try {
      arr = JSON.parse(raw);
    } catch (err) {
      console.error("❌ JSON.parse failed on", raw, err);
      arr = [];
    }

    if (Array.isArray(arr)) {
      // console.log(`   funnel #${i} has`, arr.length, "products ->", arr);
      total += arr.length;
    } else {
      console.warn(`   funnel #${i} parsed to non-array:`, arr);
    }
  }

  // console.log("🎯 total live products =", total);
  return total;
};
export const getContact = async () => {
  const user = await currentUser();
  if (!user?.id) throw new Error("user not found");

  const contacts = await db.contact.findMany({
    where: {
      funnel: { userId: user.id }
    },
    include: { user: true, funnel: true },
  });

  return contacts;
};


export const increase = async (userId: string,orderId:string) => {
  const contact = await db.contact.findUnique({
    where: { id: orderId },
    select: { status: true },
  });
  if (!contact) throw new Error("Contact not found");
  if (contact.status) {
    return { message: `Already processed: ${contact.status}` };
  }
  const [updatedUser, updatedContact] = await db.$transaction([
    db.user.update({
      where: { id: userId },
      data: {
        confirmedOrders: { increment: 1 },
      },
    }),
    db.contact.update({
      where: { id: orderId},
      data: {
        confirmedOrders: { increment: 1 },
        status: "confirmed",
      },
    }),
  ]);

  return { updatedUser, updatedContact };
};

export const decrease = async (userId: string,orderId:string) => {
  const contact = await db.contact.findUnique({
    where: { id: orderId },
    select: { status: true },
  });
  if (!contact) throw new Error("Contact not found");
  if (contact.status) {
    return { message: `Already processed: ${contact.status}` };
  }
  const [updatedUser, updatedContact] = await db.$transaction([
    db.user.update({
      where: { id: userId },
      data: {
        returnedOrders: { increment: 1 },
      },
    }),
    db.contact.update({
      where: { id: orderId},
      data: {
        returnedOrders: { increment: 1 },
        status: "returned",
      },
    }),
  ]);

  return { updatedUser, updatedContact };
};



export const getMedia = async (userId: string) => {
  const mediafiles = await db.user.findUnique({
    where: {
      id: userId,
    },
    include: { Media: true },
  })
  return mediafiles
}
export async function getProductDistributionByAddress(productId: string) {
  // 1. جلب كل الـ Contacts المرتبطين بالمنتج
  const contacts = await db.contact.findMany({
    where: {
      liveProducts: {
        contains: productId, // بشرط أن liveProducts = JSON string يحتوي على الـ id
      },
    },
    select: {
      address: true,
    },
  });

  // 2. حساب عدد العناوين
  const addressCount: Record<string, number> = {};

  for (const contact of contacts) {
    const address = contact.address.trim();
    if (!address) continue;

    addressCount[address] = (addressCount[address] || 0) + 1;
  }

  const total = Object.values(addressCount).reduce((a, b) => a + b, 0);

  // 3. حساب النسب المئوية
  const result = Object.entries(addressCount).map(([address, count]) => ({
    address,
    percentage: Math.round((count / total) * 100),
  }));

  return result;
}
export const getSales = async () => {
  const productIdToCheck = "prod_002";
  let totalSales = 0;

  const contacts = await db.contact.findMany({
    where: {
      confirmedOrders: {
        gt: 0, // فقط جهات الاتصال التي أكدت الطلب
      },
    },
  });

  for (const contact of contacts) {
    if (contact.liveProducts) {
      try {
        const products = JSON.parse(contact.liveProducts) as Array<{ id: string }>;

        // عد مرات ظهور المنتج المطلوب
        const matchingProducts = products.filter(product => product.id === productIdToCheck);
        totalSales += matchingProducts.length;

      } catch (error) {
        console.error(`خطأ في تحليل liveProducts للاتصال ${contact.id}:`, error);
      }
    }
  }

  // console.log(`Product ${productIdToCheck} sold ${totalSales} times.`);


  return totalSales
}

export const upsertFunnelPage = async (
  funnelPage: UpsertFunnelPage,
  funnelId: string
) => {
  if (!funnelId) return

  const response = await db.funnelPage.upsert({
    where: { id: funnelPage.id || '' },
    update: { ...funnelPage },
    create: {
      ...funnelPage,
      name: funnelPage.name || 'About',
      pathName:funnelPage.pathName ||"/about",
      content: funnelPage.content
        ? funnelPage.content
        : JSON.stringify([
            {
              content: [],
              id: '__body',
              name: 'Body',
              styles: { backgroundColor: 'white' },
              type: '__body',
            },
          ]),
      funnelId,
    },
  })

  revalidatePath(`/home/funnels/${funnelId}`, 'page')
  return response
}


export const deleteMedia = async (mediaId: string) => {
  const response = await db.media.delete({
    where: {
      id: mediaId,
    },
  })
  return response
}

export const createMedia = async (
  userId: string,
  mediaFile: CreateMediaType
) => {
  const response = await db.media.create({
    data: {
      link: mediaFile.link,
      name: mediaFile.name,
      userId: userId,
    },
  })

  return response
}


export const getDomainContent = async (subDomainName: string) => {
  const response = await db.funnel.findUnique({
    where: {
      subDomainName,
    },
    include: { FunnelPages: true },
  })
  return response
}