
import { onIntegrateFacebook, onIntegrateInstagram } from '@/actions/integrations'
import { redirect } from 'next/navigation'
import React from 'react'

type Props = {
  searchParams: {
    code: string
  }
}

const Page = async ({ searchParams: { code } }: Props) => {
  if (code) {
    console.log(code)
    const user = await onIntegrateInstagram(code.split('#_')[0])
    if (user.status === 200) {
      return redirect(
        `/home/addStoreAi`
      )
    }
  }
  return redirect('/sign-up')
}

export default Page
