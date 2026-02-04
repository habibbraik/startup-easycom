"use server";


import { db } from "@/lib/db";
import { v4 } from "uuid";

  export const createAutomation = async (productId: string, id?: string) => {
     const product = await db.productAu.findUnique({ where: { id: productId } });
  if (!product) {
    throw new Error(`product with id="${productId}" not found`);
  }
console.log(productId,id)
    return await db.productAu.update({
      where: {
        id:productId,
      },
      data: {
        automations: {
          create: {
            ...(id && { id }),
          },
        },
      },
    });
  };
    export const createAutomation2 = async (userId: string, id?: string) => {
    return await db.user.update({
      where: {
        id:userId,
      },
      data: {
        automations: {
          create: {
            ...(id && { id }),
          },
        },
      },
    });
  };


   export const createProductAu = async (userId: string, id?: string) => {
   const user = await db.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new Error(`User with id="${userId}" not found`);
  }
    return await db.user.update({
      where: {
        id:userId,
      },
      data: {
        productAu: {
          create: {
            ...(id && { id }),
          },
        },
      },
    });
  };

export const getAutomations = async (userId: string) => {
  return await db.user.findUnique({
    where: {
      id:userId,
    },
    select: {
      automations: {
        orderBy: {
          createdAt: "asc",
        },
        include: {
          keywords: true,
          posts:true,
          ads:true,
          reels:true,
          listener: true,
        },
      },
    },
  });
};

export const getProductsAu = async (userId: string) => {
  return await db.user.findUnique({
    where: {
      id:userId,
    },
    select: {
      productAu: {
        orderBy: {
          createdAt: "asc",
        },
        include: {
        automations:true,
        stories:true,
        ads:true,
        posts:true,
        reels:true,
        },
      },
    },
  });
};

export const findproductAu = async (id: string) => {
  return await db.productAu.findUnique({
    where: {
      id,
    },
    include: {
   automations:true,
     stories:true,
        ads:true,
        posts:true,
        reels:true,
    },
  });
};



export const findAutomation = async (id: string) => {
  return await db.automation.findUnique({
    where: {
      id,
    },
    include: {
      keywords: true,
      trigger: true,
      posts: true,
      ads:true,
      stories: true,
      reels:true,
      listener: true,
      User: {
        select: {
          subscription: true,
          integrations: true,
        },
      },
    },
  });
};

export const updateAutomation = async (
  id: string,
  update: {
    name?: string;
    active?: boolean;
  }
) => {
  return await db.automation.update({
    where: { id },
    data: {
      name: update.name,
      active: update.active,
    },
  });
};

export const addListener = async (
  automationId: string,
  listener: "SMARTAI" | "MESSAGE",
  prompt: string,
  reply?: string
) => {
  return await db.automation.update({
    where: {
      id: automationId,
    },
    data: {
      listener: {
        create: {
          listener,
          prompt,
          commentReply: reply,
        },
      },
    },
  });
};

export const addTrigger = async (automationId: string, trigger: string[]) => {
  if (trigger.length === 2) {
    return await db.automation.update({
      where: { id: automationId },
      data: {
        trigger: {
          createMany: {
            data: [{ type: trigger[0] }, { type: trigger[1] }],
          },
        },
      },
    });
  }
  return await db.automation.update({
    where: {
      id: automationId,
    },
    data: {
      trigger: {
        create: {
          type: trigger[0],
        },
      },
    },
  });
};

export const addKeyWord = async (automationId: string, keyword: string) => {
  return db.automation.update({
    where: {
      id: automationId,
    },
    data: {
      keywords: {
        create: [
          {
            word: keyword,
            embedding: {},
          },
        ],
      },
    },
  });
};


export const deleteKeywordQuery = async (id: string) => {
  return db.keyword.delete({
    where: { id },
  });
};

export const addPost = async (
  automationId: string,
  posts: {
    postid: string;
    caption?: string;
    media: string;
    mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  }[]
) => {
  return await db.productAu.update({
    where: {
      id: automationId,
    },
    data: {
      posts: {
        createMany: {
          data: posts,
        },
      },
    },
  });
};

export const addAds = async (
  automationId: string,
  ads: {
    adId: string;
    caption?: string;
    media: string;
    mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  }[]
) => {
  return await db.productAu.update({
    where: {
      id: automationId,
    },
    data: {
      ads: {
        createMany: {
          data: ads,
        },
      },
    },
  });
};


export const addReel = async (
  automationId: string,
  reels: {
    reelid: string;
    media: string;
    mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
    caption?: string;
  }[]
) => {
  return await db.productAu.update({
    where: {
      id: automationId,
    },
    data: {
      reels: {
        createMany: {
          data: reels,
        },
      },
    },
  });
};

export const addStorie = async (
  automationId: string,
  stories: {
    storieid: string;
    media: string;
    mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  }[]
) => {
  return await db.productAu.update({
    where: {
      id: automationId,
    },
    data: {
      stories: {
        createMany: {
          data: stories,
        },
      },
    },
  });
};