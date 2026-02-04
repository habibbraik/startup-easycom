import { db } from '@/lib/db'
import { getDomainContent } from '@/actions/funnels'
import { notFound, redirect } from 'next/navigation'
import React from 'react'
import Client from './client'
import { currentUser } from '@/lib/auth'
import { onCurrentUser } from '@/actions/user'

export default async function page({
  params,
}: {
  // Next.js 15: params is now a Promise
  params: Promise<{ domain: string }>
}) {
  const user = onCurrentUser()
  let userId = (await user)?.id!
  if(!user){
    return redirect('/auth/register')
  }
  // const session = await getServerSession(authConfig)

  // console.log("logged in user:", session)

// console.log(user,'user')

  const domainData = await getDomainContent((await params).domain.slice(0, -1))
  if (!domainData) return notFound()

  const pageData = domainData.FunnelPages.find((page) => !page.pathName)

  if (!pageData) return notFound()

  await db.funnelPage.update({
    where: {
      id: pageData.id,
    },
    data: {
      visits: {
        increment: 1,
      },
    },
  })

  return (
        <Client
     pageData={pageData}
      domainData={domainData}
      userId={userId}
    />
  )
}

// export default Page
// function getServerSession(authConfig: unknown) {
//   throw new Error('Function not implemented.')
// }

