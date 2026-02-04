'use server'

import { currentUser } from '@/lib/auth'

import { redirect } from 'next/navigation'
import { createUser, findUser, getOrders, updateSubscription } from './queries'
import { refreshToken,refreshFacebookToken } from '@/lib/fetch'
import { updateIntegration } from '../integrations/queries'
import { db } from '@/lib/db'
// import { stripe } from '@/lib/stripe'

export const onCurrentUser = async () => {
  const user = await currentUser()
  if (!user) return redirect('/sign-in')

  return user
}

export const onBoardUser = async () => {
  const user = await onCurrentUser()
  // console.log(user)
  try {
    const found = await findUser(user.id)
    if (found) {
      if (found.integrations.length > 0) {
        const today = new Date()
        const time_left =
          found.integrations[0].expiresAt?.getTime()! - today.getTime()

        const days = Math.round(time_left / (1000 * 3600 * 24))
        if (days < 5) {
          console.log('refresh')

          // const refresh = await refreshToken(found.integrations[0].token)

          const refresh =
  found.integrations[0].name === 'FACEBOOK'
    ? await refreshFacebookToken(found.integrations[0].token)
    : await refreshToken(found.integrations[0].token) // Keep Instagram logic



          const today = new Date()
          const expire_date = today.setDate(today.getDate() + 60)

          const update_token = await updateIntegration(
            refresh.access_token,
            new Date(expire_date),
            found.integrations[0].id
          )
          if (!update_token) {
            console.log('Update token failed')
          }
        }
      }

      return {
        status: 200,
        data: {
          firstname: found.firstname,
          lastname: found.lastname,
        },
      }
    }
    const created = await createUser(
      user.id,
      user.firstname!,
      user.lastname!,
      user.email,
    )
    return { status: 201, data: created }
  } catch (error) {
    console.log(error)
    return { status: 500 }
  }
}

export const onUserInfo = async() =>{
  const user = await onCurrentUser()
  try {
    const profile = await findUser(user.id)
    if(profile) return { status:200, data:profile }
    return { status:404 }
  } catch (error) {
    return { status:500 }
  }
}

// export const onSubscribe = async(session_id: string) => {
// const user = await onCurrentUser()
// try {
//   const session = await stripe.checkout.sessions.retrieve(session_id)
//   if(session){
//     const subscribed = await updateSubscription(user.id, {
//       customerId: session.customer as string,
//       plan:"PRO"
//     })

//     if(subscribed) return { status: 200 }
//     return { status: 401 }
//   }
//   return { status: 404 }
// } catch (error) {
//   return {  status: 500 }
// }
// }



export const checkReq = async() =>{
  const User = await onCurrentUser()

const user = await findUser(User.id)
return user
}



export const findAndIncrementReturnedOrders = async ({ name, lastName, email, phone }: {
  name: string;
  lastName: string;
  email: string;
  phone: string;
}) => {
  const existingContact = await db.contact.findFirst({
    where: {
      OR: [
        {
          email: email, // الحالة 1
        },
        {
          AND: [
            { name: name },
            { phone: phone }
          ]
        }, // الحالة 2
        {
          AND: [
            { lastName: lastName },
            { phone: phone }
          ]
        }, // الحالة 3
        {
          AND: [
            { name: name },
            { lastName: lastName },
            { phone: phone }
          ]
        } // الحالة 4
      ]
    }
  });

  if (existingContact) {
    // const updated = await db.contact.update({
    //   where: {
    //     id: existingContact.id,
    //   },
    //   data: {
    //     returnedOrders: {
    //       increment: 1,
    //     }
    //   }
    // });


    //  const updated = await db.user.update({
    //    where: {
    //        id: userId,
    //      },
    //      data: {
    //        returnedOrders: {
    //          increment: 1,
    //        }
    //      }
    //    });

    return {
      userId: existingContact.userId, // لو موجود
    };
  }

 return null
};
