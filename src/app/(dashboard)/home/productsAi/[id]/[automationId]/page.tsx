import AddAutomation from '@/components/addAutomation/AddAutomation'
import { PrefetchUserAutomation } from '@/react-query/prefetch'
import { QueryClient } from '@tanstack/react-query'
import React from 'react'
type Props = {
  params: { id: string,automationId: string }
}

const page = async({params}:Props) => {
    const query = new QueryClient()
  await PrefetchUserAutomation(query, params.id)
  return (
    <div>
      <AddAutomation
      id={params.id} automationId={params.automationId}
      />
    </div>
  )
}

export default page
