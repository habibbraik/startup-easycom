import { db } from '@/lib/db'

import { redirect } from 'next/navigation'
import React from 'react'
import FunnelEditorMain from './_components/funnel-editor-main'


type Props = {
  params: {
    funnelId: string
    funnelPageId: string
  }
}
export default async function Page(props: Props) {
  const { funnelId, funnelPageId } = props.params;

  const funnelPageDetails = await db.funnelPage.findFirst({
    where: {
      id: funnelPageId,
    },
  })
  if (!funnelPageDetails) {
    return redirect(
      `/home/funnels/${funnelId}`
    )
  }

  return (
    <div>
      <FunnelEditorMain funnelPageDetails={funnelPageDetails} funnelId={funnelId} funnelPageId={funnelPageId}/>
    </div>

  )
}

