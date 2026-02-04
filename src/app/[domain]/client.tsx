"use client"

import EditorProvider from '@/providers/editor/editor-provider'
import FunnelEditor from '../(dashboard)/home/funnels/[funnelId]/editor/[funnelPageId]/_components/funnel-editor'

const Client = ({ pageData, domainData,userId}: { pageData: any, domainData: any,userId:string}) => {
console.log(userId,'user4')
  return (
    <EditorProvider
      pageDetails={pageData}
      funnelId={domainData.id}
    >
      <FunnelEditor
        funnelPageId={pageData.id}
        liveMode={true}
        userId={userId}
      />
    </EditorProvider>
  )
}

export default Client

