'use server'

import { db } from "@/lib/db";





export const updateIntegration = async (
  token: string,
  expire: Date,
  id: string,
) => {


  return await db.integrations.update({
    where: { id },
    data: {
      token,
      expiresAt: expire,
    },
  });
};



 export const createIntegration = async (
   userId: string,
   token: string,
   expire: Date,
   externalId: string,
   strategy: 'INSTAGRAM' | 'FACEBOOK'
 ) => {
   return await db.user.update({
     where: { id:userId },
     data: {
       integrations: {
         create: {
           token,
           expiresAt: expire,
           name: strategy,
           instagramId: strategy === 'INSTAGRAM' ? externalId : undefined,
           facebookId: strategy === 'FACEBOOK' ? externalId : undefined,
         },
       },
     },
     select: {
     firstname: true,
     lastname: true,
   },
 });
 };


export const getIntegration = async (userId: string,strategy: 'INSTAGRAM' | 'FACEBOOK') => {
  return await db.user.findUnique({
    where: {
      id:userId,
    },
    select: {
      integrations: {
        where: {
          name: strategy,
        },
      },
    },
  })
}






