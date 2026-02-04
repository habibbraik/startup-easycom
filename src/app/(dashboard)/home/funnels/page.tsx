import { getFunnels } from '@/actions/funnels'
import { currentUser } from '@/lib/auth'
import React from 'react'
import { Plus } from 'lucide-react'
import { columns } from './columns'
import FunnelsDataTable from './data-table'
import FunnelForm from '@/components/forms/funnel-form'
import BlurPage from '@/components/global/blur-page'

const page = async () => {
    const user = await currentUser()
    const funnels = await getFunnels(user?.id as string)
    if (!funnels) return null
  return (

    <BlurPage>

    <FunnelsDataTable
      actionButtonText={
        <>
          <Plus size={15} />
          Create Funnel
        </>
      }
      modalChildren={
        <FunnelForm userId={user?.id as string}></FunnelForm>
      }
      filterValue="name"
      columns={columns}
      data={funnels}
    />
  </BlurPage>

  )
}

export default page
