import {  onIntegrateFacebook } from '@/actions/integrations'
import { redirect } from 'next/navigation'


type Props = {
  searchParams: {
    code: string
  }
}

const Page = async ({ searchParams: { code } }: Props) => {
  console.log(code,'code')
  if (code) {
    const user = await onIntegrateFacebook(code.split('#_')[0])
    if (user.status === 200) {
      return redirect(
        `/home/addStoreAi`
      )
    }
  }
  return redirect('/sign-up')
}

export default Page
