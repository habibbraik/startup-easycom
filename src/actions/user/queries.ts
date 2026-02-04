'use server'

import { db } from "@/lib/db"


export const findUser = async (userId: string) => {
  return await db.user.findUnique({
    where: {
      id:userId,
    },
    include: {
      subscription: true,
      integrations: {
        select: {
          id: true,
          token: true,
          instagramId:true,
          facebookId:true,
          expiresAt: true,
          name: true,
        },
      },
    },
  })
}

export const createUser = async (
  userId: string,
  firstname: string,
  lastname: string,
  email: string
) => {
  return await db.user.create({
    data: {
      id:userId,
      firstname,
      lastname,
      email,
      subscription: {
        create: {},
      },
    },
    select: {
      firstname: true,
      lastname: true,
    },
  })
}

export const updateSubscription = async (
  userId: string,
  props: { customerId?: string; plan?: 'PRO' | 'FREE' }
) => {
  return await db.user.update({
    where: {
      id:userId,
    },
    data: {
      subscription: {
        update: {
          data: {
            ...props,
          },
        },
      },
    },
  })
}


export const getOrders = async (userId:string) =>{
  const orders = await db.contact.findMany({
    where: { userId }
  })
  return orders
}