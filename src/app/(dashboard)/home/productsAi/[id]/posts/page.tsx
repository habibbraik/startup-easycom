import { getProductAu } from '@/actions/automations'
import PostLink from '@/components/postLink/PostLink'
import { FC } from 'react'

interface PageProps {
  params: {
    id: string
  }
}

const Page: FC<PageProps> = async({ params }) => {
  console.log(params.id, 'automationId')
  const product = await getProductAu(params.id)

  return (
    <div>
      <PostLink id={params.id} product={product} />
    </div>
  )
}

export default Page
